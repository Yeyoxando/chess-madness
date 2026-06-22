/* ============================================================================
 * CHESS CORE — unified engine for the "Crazy Chess" project
 * ----------------------------------------------------------------------------
 * One config-driven engine shared by both games:
 *   - chess-crush  -> STANDARD variant (single 8x8 plane, full FIDE-ish rules:
 *                     castling, en passant, promotion)
 *   - chess-4d     -> FOURD variant (two stacked planes "a"/"b", dimensional
 *                     jumps, cross-dimension knight captures, the Spectre
 *                     piece, and a negamax bot)
 *
 * BOARD MODEL (the "flexible board"):
 *   board = { a: rows[8][8], b?: rows[8][8] }   // 1 plane = standard, 2 = 4D
 *   piece = 2-char string: color + type, e.g. "wK","bP","wS". null = empty.
 *   color = piece[0]  ('w' | 'b')
 *   type  = piece[1]  ('K','Q','R','B','N','P','S')
 *
 * MOVE OBJECT (superset — carries aliases so both games read it natively):
 *   { fromPlane, fr, fc, toPlane, tr, tc,
 *     capture, cap, capturedPiece,
 *     promo, castle, ep, doublePush, dbl, crossDim, dimJump }
 *
 * The engine is DOM-free and runnable under Node (for tests). It exposes a
 * single global `ChessCore` (and module.exports when available).
 * ==========================================================================*/
(function (global) {
  'use strict';

  /* ---- piece helpers ---------------------------------------------------- */
  function colorOf(p) { return p ? p[0] : null; }        // 'w' | 'b' | null
  function typeOf(p)  { return p ? p[1] : null; }        // 'K'.. | null
  function opp(c)     { return (c && c[0] === 'w') ? 'b' : 'w'; } // accepts 'w'/'white'
  var norm = opp.bind(null); // not used directly; see C0 below
  function C0(c)      { return (c && c[0] === 'w') ? 'w' : 'b'; } // normalise color arg
  function inB(r, c)  { return r >= 0 && r < 8 && c >= 0 && c < 8; }

  /* ---- geometry tables (shared by both variants) ------------------------ */
  var ORTHO  = [[1,0],[-1,0],[0,1],[0,-1]];
  var DIAG   = [[1,1],[1,-1],[-1,1],[-1,-1]];
  var QUEEN  = ORTHO.concat(DIAG);
  var KNIGHT = [[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]];
  var KING   = QUEEN;

  /* ---- variant configurations ------------------------------------------ */
  var STANDARD = {
    name: 'standard',
    planes: ['a'],
    castling: true,
    enPassant: true,
    promoInGen: true,           // promotion choices generated as moves
    crossDimKnight: false,
    dimJump: false,
    spectre: false,
    promo: ['Q', 'R', 'B', 'N']
  };
  var FOURD = {
    name: 'fourd',
    planes: ['a', 'b'],
    castling: false,
    enPassant: false,
    promoInGen: false,          // promotion applied by UI/bot after the move
    crossDimKnight: true,
    dimJump: true,
    spectre: true,
    promo: ['Q', 'R', 'B', 'N']
  };

  /* ---- move construction ------------------------------------------------ */
  function mkMove(fp, fr, fc, tp, tr, tc, captured, extra) {
    var m = {
      fromPlane: fp, fr: fr, fc: fc,
      toPlane: tp, tr: tr, tc: tc,
      capture: !!captured,
      cap: !!captured,                 // alias (chess-crush reads .cap)
      capturedPiece: captured || null,
      promo: null, castle: null, ep: false,
      doublePush: false, dbl: false,
      crossDim: false, dimJump: false
    };
    if (extra) {
      for (var k in extra) if (extra.hasOwnProperty(k)) m[k] = extra[k];
      if (extra.doublePush) m.dbl = true;
    }
    return m;
  }

  /* ---- pseudo-legal move generation ------------------------------------ *
   * `state` = { board, V, cas?, ep? }.  cas/ep only consulted for STANDARD. */
  function pseudo(state, plane, r, c) {
    var board = state.board, V = state.V;
    var p = board[plane][r][c];
    if (!p) return [];
    var me = colorOf(p), en = opp(me), t = typeOf(p);
    var moves = [];
    var other = plane === 'a' ? 'b' : 'a';
    var bd = board[plane];

    function slide(dirs) {
      for (var i = 0; i < dirs.length; i++) {
        var dr = dirs[i][0], dc = dirs[i][1], rr = r + dr, cc = c + dc;
        while (inB(rr, cc)) {
          var tg = bd[rr][cc];
          if (!tg) { moves.push(mkMove(plane, r, c, plane, rr, cc, null)); }
          else { if (colorOf(tg) === en) moves.push(mkMove(plane, r, c, plane, rr, cc, tg)); break; }
          rr += dr; cc += dc;
        }
      }
    }
    function step(dirs) {
      for (var i = 0; i < dirs.length; i++) {
        var rr = r + dirs[i][0], cc = c + dirs[i][1];
        if (!inB(rr, cc)) continue;
        var tg = bd[rr][cc];
        if (!tg || colorOf(tg) === en) moves.push(mkMove(plane, r, c, plane, rr, cc, tg || null));
      }
    }

    switch (t) {
      case 'R': slide(ORTHO); break;
      case 'B': slide(DIAG); break;
      case 'Q': slide(QUEEN); break;
      case 'N':
        step(KNIGHT);
        if (V.crossDimKnight) {
          // a knight may capture an enemy piece on the OTHER plane at a
          // knight-destination square (cross-dimensional capture)
          for (var i = 0; i < KNIGHT.length; i++) {
            var rr = r + KNIGHT[i][0], cc = c + KNIGHT[i][1];
            if (!inB(rr, cc)) continue;
            var ct = board[other][rr][cc];
            if (ct && colorOf(ct) === en)
              moves.push(mkMove(plane, r, c, other, rr, cc, ct, { crossDim: true }));
          }
        }
        break;
      case 'K':
        step(KING);
        if (V.castling) addCastling(state, plane, r, c, me, moves);
        break;
      case 'S':
        // Spectre: slides orthogonally but only within plane "b"
        if (V.spectre && plane === 'b') slide(ORTHO);
        break;
      case 'P':
        pawn(state, plane, r, c, me, en, moves);
        break;
    }
    return moves;
  }

  function pawn(state, plane, r, c, me, en, moves) {
    var V = state.V, bd = state.board[plane];
    var dir = me === 'w' ? -1 : 1;
    var start = me === 'w' ? 6 : 1;
    var promoRank = me === 'w' ? 0 : 7;
    var fwd = r + dir;
    // forward
    if (inB(fwd, c) && !bd[fwd][c]) {
      if (V.promoInGen && fwd === promoRank) {
        for (var i = 0; i < V.promo.length; i++)
          moves.push(mkMove(plane, r, c, plane, fwd, c, null, { promo: V.promo[i] }));
      } else {
        moves.push(mkMove(plane, r, c, plane, fwd, c, null));
        if (r === start && !bd[r + 2 * dir][c])
          moves.push(mkMove(plane, r, c, plane, r + 2 * dir, c, null, { doublePush: true }));
      }
    }
    // captures (+ en passant for STANDARD)
    for (var d = 0; d < 2; d++) {
      var dc = d === 0 ? -1 : 1, tr = r + dir, tc = c + dc;
      if (!inB(tr, tc)) continue;
      var tg = bd[tr][tc];
      if (tg && colorOf(tg) === en) {
        if (V.promoInGen && tr === promoRank) {
          for (var j = 0; j < V.promo.length; j++)
            moves.push(mkMove(plane, r, c, plane, tr, tc, tg, { promo: V.promo[j] }));
        } else {
          moves.push(mkMove(plane, r, c, plane, tr, tc, tg));
        }
      }
      if (V.enPassant && state.ep && tr === state.ep[0] && tc === state.ep[1])
        moves.push(mkMove(plane, r, c, plane, tr, tc, null, { ep: true, capture: true, cap: true }));
    }
  }

  function addCastling(state, plane, r, c, me, moves) {
    var bd = state.board[plane], cas = state.cas || {};
    if (me === 'w' && r === 7 && c === 4) {
      if (cas.wK && !bd[7][5] && !bd[7][6]) moves.push(mkMove('a', 7, 4, 'a', 7, 6, null, { castle: 'K' }));
      if (cas.wQ && !bd[7][3] && !bd[7][2] && !bd[7][1]) moves.push(mkMove('a', 7, 4, 'a', 7, 2, null, { castle: 'Q' }));
    }
    if (me === 'b' && r === 0 && c === 4) {
      if (cas.bK && !bd[0][5] && !bd[0][6]) moves.push(mkMove('a', 0, 4, 'a', 0, 6, null, { castle: 'K' }));
      if (cas.bQ && !bd[0][3] && !bd[0][2] && !bd[0][1]) moves.push(mkMove('a', 0, 4, 'a', 0, 2, null, { castle: 'Q' }));
    }
  }

  // Dimensional jump: same (r,c) on the other plane (4D only)
  function genDJ(state, plane, r, c) {
    var V = state.V, board = state.board;
    var p = board[plane][r][c];
    if (!p || !V.dimJump) return [];
    var me = colorOf(p), other = plane === 'a' ? 'b' : 'a';
    if (typeOf(p) === 'S' && other === 'a') return [];
    var tg = board[other][r][c];
    if (tg && colorOf(tg) === me) return [];
    return [mkMove(plane, r, c, other, r, c, tg || null, { dimJump: true })];
  }

  /* ---- apply a move ----------------------------------------------------- */
  function applyToBoards(board, m, V) {
    var nb = {}, planes = V.planes;
    for (var i = 0; i < planes.length; i++) {
      var pl = planes[i];
      nb[pl] = board[pl].map(function (row) { return row.slice(); });
    }
    // single-plane callers may omit fromPlane/toPlane -> default to first plane
    var fp = m.fromPlane || planes[0], tp = m.toPlane || planes[0];
    var piece = nb[fp][m.fr][m.fc];
    nb[fp][m.fr][m.fc] = null;
    nb[tp][m.tr][m.tc] = m.promo ? (colorOf(piece) + m.promo) : piece;
    if (m.ep) {
      nb[tp][m.tr + (colorOf(piece) === 'w' ? 1 : -1)][m.tc] = null;
    }
    if (m.castle === 'K') { nb[tp][m.tr][m.tc - 1] = nb[tp][m.tr][7]; nb[tp][m.tr][7] = null; }
    if (m.castle === 'Q') { nb[tp][m.tr][m.tc + 1] = nb[tp][m.tr][0]; nb[tp][m.tr][0] = null; }
    return nb;
  }

  // STANDARD: produce a full new state (turn flipped, castling rights + ep updated)
  function applyState(state, m) {
    var V = state.V;
    var piece = state.board[m.fromPlane || V.planes[0]][m.fr][m.fc];
    var nb = applyToBoards(state.board, m, V);
    var ns = { board: nb, V: V, turn: opp(state.turn), cas: cloneCas(state.cas), ep: null };
    if (typeOf(piece) === 'P' && Math.abs(m.tr - m.fr) === 2) ns.ep = [(m.fr + m.tr) / 2, m.fc];
    if (typeOf(piece) === 'K') {
      if (colorOf(piece) === 'w') { ns.cas.wK = false; ns.cas.wQ = false; }
      else { ns.cas.bK = false; ns.cas.bQ = false; }
    }
    if (typeOf(piece) === 'R') {
      if (m.fr === 7 && m.fc === 0) ns.cas.wQ = false;
      if (m.fr === 7 && m.fc === 7) ns.cas.wK = false;
      if (m.fr === 0 && m.fc === 0) ns.cas.bQ = false;
      if (m.fr === 0 && m.fc === 7) ns.cas.bK = false;
    }
    return ns;
  }

  function cloneCas(cas) {
    cas = cas || {};
    return { wK: !!cas.wK, wQ: !!cas.wQ, bK: !!cas.bK, bQ: !!cas.bQ };
  }

  /* ---- check detection -------------------------------------------------- */
  function inCheck(board, color, V) {
    color = C0(color);
    var enemy = opp(color), king = color + 'K', planes = V.planes;
    var kings = [];
    for (var pi = 0; pi < planes.length; pi++) {
      var pl = planes[pi], B = board[pl];
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++)
        if (B[r][c] === king) kings.push({ pl: pl, r: r, c: c });
    }
    if (!kings.length) return false;
    // minimal state for attack generation: castling/ep never threaten a king
    var st = { board: board, V: V, cas: null, ep: null };
    for (var pj = 0; pj < planes.length; pj++) {
      var pl2 = planes[pj], B2 = board[pl2];
      for (var r2 = 0; r2 < 8; r2++) for (var c2 = 0; c2 < 8; c2++) {
        var pc = B2[r2][c2];
        if (!pc || colorOf(pc) !== enemy) continue;
        var ms = pseudo(st, pl2, r2, c2);
        for (var mi = 0; mi < ms.length; mi++) {
          var m = ms[mi];
          for (var ki = 0; ki < kings.length; ki++) {
            var k = kings[ki];
            if (m.toPlane === k.pl && m.tr === k.r && m.tc === k.c) return true;
          }
        }
      }
    }
    return false;
  }

  /* ---- legal moves ------------------------------------------------------ */
  function legal(state, plane, r, c, allowDJ) {
    var p = state.board[plane][r][c];
    if (!p) return [];
    var me = colorOf(p), V = state.V, out = [];
    var cand = pseudo(state, plane, r, c);
    for (var i = 0; i < cand.length; i++) {
      var nb = applyToBoards(state.board, cand[i], V);
      if (!inCheck(nb, me, V)) out.push(cand[i]);
    }
    if (allowDJ && V.dimJump) {
      var dj = genDJ(state, plane, r, c);
      for (var j = 0; j < dj.length; j++) {
        var nb2 = applyToBoards(state.board, dj[j], V);
        if (!inCheck(nb2, me, V)) out.push(dj[j]);
      }
    }
    return out;
  }

  function allMoves(state, color, allowDJ) {
    color = C0(color);
    var V = state.V, planes = V.planes, out = [];
    for (var pi = 0; pi < planes.length; pi++) {
      var pl = planes[pi], B = state.board[pl];
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
        var p = B[r][c];
        if (!p || colorOf(p) !== color) continue;
        var ms = legal(state, pl, r, c, allowDJ);
        for (var k = 0; k < ms.length; k++) out.push(ms[k]);
      }
    }
    return out;
  }

  function kingGone(board, V) {
    V = V || FOURD;
    var res = { white: false, black: false }, planes = V.planes;
    [['w', 'white'], ['b', 'black']].forEach(function (pair) {
      var king = pair[0] + 'K', found = false;
      for (var pi = 0; pi < planes.length; pi++) {
        var B = board[planes[pi]];
        for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) if (B[r][c] === king) found = true;
      }
      if (!found) res[pair[1]] = true;
    });
    return res;
  }

  /* ---- FEN (STANDARD) --------------------------------------------------- */
  function parseFEN(f) {
    var parts = f.split(' ');
    var rows = parts[0].split('/');
    var a = rows.map(function (row) {
      var out = [];
      for (var i = 0; i < row.length; i++) {
        var ch = row[i];
        if (!isNaN(ch)) { for (var k = 0; k < +ch; k++) out.push(null); }
        else { out.push((ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase()); }
      }
      return out;
    });
    var castle = parts[2] || 'KQkq';
    var ep = (parts[3] && parts[3] !== '-')
      ? [8 - (+parts[3][1]), parts[3].charCodeAt(0) - 97] : null;
    return {
      board: { a: a },
      V: STANDARD,
      turn: parts[1] || 'w',
      cas: { wK: castle.indexOf('K') >= 0, wQ: castle.indexOf('Q') >= 0,
             bK: castle.indexOf('k') >= 0, bQ: castle.indexOf('q') >= 0 },
      ep: ep
    };
  }

  /* ---- FOURD initial position ------------------------------------------ */
  function newFourD() {
    var E = function () { var g = []; for (var r = 0; r < 8; r++) { g.push([]); for (var c = 0; c < 8; c++) g[r].push(null); } return g; };
    var a = E(), b = E();
    a[7] = ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR']; a[6] = ['wP','wP','wP','wP','wP','wP','wP','wP'];
    a[0] = ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR']; a[1] = ['bP','bP','bP','bP','bP','bP','bP','bP'];
    a[7][7] = null; a[0][7] = null; b[7][7] = 'wS'; b[0][7] = 'bS';
    return { a: a, b: b };
  }

  /* ---- evaluation + search (FOURD bot) ---------------------------------- */
  var PV = { K: 20000, Q: 900, R: 500, B: 330, N: 320, P: 100, S: 480 };
  var PT_P = [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]];
  var PT_N = [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]];

  function evaluate(board, V) {
    var s = 0, planes = V.planes;
    for (var pi = 0; pi < planes.length; pi++) {
      var pl = planes[pi], bn = pl === 'b' ? 1.1 : 1, B = board[pl];
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
        var p = B[r][c]; if (!p) continue;
        var sign = colorOf(p) === 'w' ? 1 : -1, t = typeOf(p);
        var v = (PV[t] || 0) * bn;
        if (t === 'P') { var pr = colorOf(p) === 'w' ? r : 7 - r; v += (PT_P[pr] && PT_P[pr][c]) || 0; }
        else if (t === 'N') { v += (PT_N[r] && PT_N[r][c]) || 0; }
        s += sign * v;
      }
    }
    return s;
  }

  function autoPromote(board, m) {
    var pp = board[m.toPlane][m.tr][m.tc];
    if (typeOf(pp) === 'P' && ((colorOf(pp) === 'w' && m.tr === 0) || (colorOf(pp) === 'b' && m.tr === 7)))
      board[m.toPlane][m.tr][m.tc] = colorOf(pp) + 'Q';
  }

  function negamax(board, color, depth, alpha, beta, V) {
    if (depth === 0) { var ws = evaluate(board, V); return color === 'w' ? ws : -ws; }
    var st = { board: board, V: V };
    var mvs = allMoves(st, color, true);
    if (!mvs.length) return inCheck(board, color, V) ? -88888 : 0;
    mvs.sort(function (a, b) { return (b.capture ? 1 : 0) - (a.capture ? 1 : 0); });
    for (var i = mvs.length - 1; i > 0; i--) { var j = 0 | Math.random() * (i + 1); var tmp = mvs[i]; mvs[i] = mvs[j]; mvs[j] = tmp; }
    var best = -Infinity;
    for (var k = 0; k < mvs.length; k++) {
      var nb = applyToBoards(board, mvs[k], V);
      autoPromote(nb, mvs[k]);
      var sc = -negamax(nb, opp(color), depth - 1, -beta, -alpha, V);
      if (sc > best) best = sc;
      if (sc > alpha) alpha = sc;
      if (alpha >= beta) break;
    }
    return best;
  }

  function pickMove(board, color, depth, noise, V) {
    color = C0(color);
    if (noise == null) noise = 6;
    var st = { board: board, V: V };
    var mvs = allMoves(st, color, true);
    if (!mvs.length) return null;
    if (depth === 0) return mvs[0 | Math.random() * mvs.length];
    mvs.sort(function (a, b) { return (b.capture ? 1 : 0) - (a.capture ? 1 : 0); });
    for (var i = mvs.length - 1; i > 0; i--) { var j = 0 | Math.random() * (i + 1); var tmp = mvs[i]; mvs[i] = mvs[j]; mvs[j] = tmp; }
    var best = null, bestS = -Infinity;
    for (var k = 0; k < mvs.length; k++) {
      var nb = applyToBoards(board, mvs[k], V);
      autoPromote(nb, mvs[k]);
      var sc = -negamax(nb, opp(color), Math.min(depth, 2), -Infinity, Infinity, V) + (Math.random() - 0.5) * noise;
      if (sc > bestS) { bestS = sc; best = mvs[k]; }
    }
    return best;
  }

  /* ---- public API ------------------------------------------------------- */
  var ChessCore = {
    STANDARD: STANDARD, FOURD: FOURD,
    colorOf: colorOf, typeOf: typeOf, opp: opp, inB: inB,
    pseudo: pseudo, genDJ: genDJ,
    legal: legal, allMoves: allMoves,
    inCheck: inCheck, kingGone: kingGone,
    applyToBoards: applyToBoards, applyState: applyState,
    parseFEN: parseFEN, newFourD: newFourD,
    evaluate: evaluate, negamax: negamax, pickMove: pickMove
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = ChessCore;
  global.ChessCore = ChessCore;
})(typeof window !== 'undefined' ? window : globalThis);
