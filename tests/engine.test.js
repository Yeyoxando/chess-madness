/* Node test harness for the unified engine.
 * 1) Standard perft from startpos (legal-move counts: 20/400/8902/197281)
 * 2) Differential vs ORIGINAL chess-crush engine (extracted from the HTML)
 * 3) Differential vs ORIGINAL chess4d engine (extracted from the HTML)
 * 4) 4D bot-vs-bot self-play runs to completion with only legal states
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ChessCore = require(path.join(ROOT, 'engine', 'chess-core.js'));

let PASS = 0, FAIL = 0;
function ok(name, cond, extra) {
  if (cond) { PASS++; console.log('  PASS ' + name); }
  else { FAIL++; console.log('  FAIL ' + name + (extra ? '  ' + extra : '')); }
}
function lines(file, a, b) {
  const txt = fs.readFileSync(path.join(ROOT, file), 'utf8').split('\n');
  return txt.slice(a - 1, b).join('\n');
}

/* ---------- helpers ---------- */
function keyStdMove(m) {
  return [m.fr, m.fc, m.tr, m.tc, m.promo || '', m.castle || '', m.ep ? 1 : 0].join(',');
}
function key4dMove(m) {
  return [m.fromPlane, m.fr, m.fc, m.toPlane, m.tr, m.tc, m.dimJump ? 1 : 0, m.crossDim ? 1 : 0, m.doublePush ? 1 : 0].join(',');
}
function setEq(aArr, bArr) {
  const A = new Set(aArr), B = new Set(bArr);
  if (A.size !== B.size) return false;
  for (const x of A) if (!B.has(x)) return false;
  return true;
}

/* =====================================================================
 * 1) STANDARD PERFT
 * ===================================================================*/
function perft(state, depth) {
  if (depth === 0) return 1;
  let n = 0;
  const planes = state.V.planes;
  for (const pl of planes) {
    const B = state.board[pl];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const p = B[r][c];
      if (!p || ChessCore.colorOf(p) !== ChessCore.opp(ChessCore.opp(state.turn))) continue;
      if (ChessCore.colorOf(p) !== (state.turn[0] === 'w' ? 'w' : 'b')) continue;
      const ms = ChessCore.legal(state, pl, r, c, false);
      for (const m of ms) {
        const ns = ChessCore.applyState(state, m);
        n += perft(ns, depth - 1);
      }
    }
  }
  return n;
}
console.log('\n[1] Standard perft (startpos)');
{
  const start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const expect = { 1: 20, 2: 400, 3: 8902, 4: 197281 };
  for (const d of [1, 2, 3, 4]) {
    const got = perft(ChessCore.parseFEN(start), d);
    ok('perft(' + d + ') = ' + expect[d], got === expect[d], 'got ' + got);
  }
}

/* =====================================================================
 * 2) DIFFERENTIAL vs original chess-crush engine
 * ===================================================================*/
console.log('\n[2] Differential vs original chess-crush engine');
let crushOld = null;
try {
  const src = lines('chess-crush.html', 277, 336); // const W,B .. legalM
  const factory = new Function(src + '\nreturn {W,B,parseFEN,cloneS,inB,pseudoM,isChk,applyM,legalM};');
  crushOld = factory();
  ok('extracted original chess-crush engine', !!crushOld.legalM);
} catch (e) { ok('extracted original chess-crush engine', false, e.message); }

// convert old {t,c}-board state -> core string state
function crushOldToCore(s) {
  const a = s.board.map(row => row.map(p => p ? (p.c + p.t) : null));
  return { board: { a }, V: ChessCore.STANDARD, turn: s.turn, cas: { ...s.cas }, ep: s.ep ? [...s.ep] : null };
}
function allLegalOld(s) {
  const out = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = s.board[r][c];
    if (!p || p.c !== s.turn) continue;
    for (const m of crushOld.legalM(s, r, c)) out.push(m);
  }
  return out;
}
function allLegalCore(state) {
  const out = [];
  const B = state.board.a;
  const turn = state.turn[0] === 'w' ? 'w' : 'b';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = B[r][c];
    if (!p || ChessCore.colorOf(p) !== turn) continue;
    for (const m of ChessCore.legal(state, 'a', r, c, false)) out.push(m);
  }
  return out;
}
if (crushOld) {
  // a battery of positions: all 100 puzzle FENs + random playouts
  const puzzleFens = [];
  {
    const html = fs.readFileSync(path.join(ROOT, 'chess-crush.html'), 'utf8');
    const re = /fen:'([^']+)'/g; let mm;
    while ((mm = re.exec(html)) !== null) puzzleFens.push(mm[1]);
  }
  ok('found puzzle FENs (>=100)', puzzleFens.length >= 100, 'got ' + puzzleFens.length);

  let mism = 0, checked = 0;
  // deterministic RNG for reproducible playouts
  let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

  function compareAt(oldState) {
    const coreState = crushOldToCore(oldState);
    const a = allLegalOld(oldState).map(keyStdMove).sort();
    const b = allLegalCore(coreState).map(keyStdMove).sort();
    checked++;
    if (!setEq(a, b)) {
      mism++;
      if (mism <= 3) console.log('    MISMATCH\n      old:', a.join(' | '), '\n      new:', b.join(' | '));
      return false;
    }
    return true;
  }

  for (const fen of puzzleFens) {
    let s = crushOld.parseFEN(fen);
    // play up to 6 random plies, comparing legal sets at each
    for (let ply = 0; ply < 6; ply++) {
      if (!compareAt(s)) break;
      const moves = allLegalOld(s);
      if (!moves.length) break;
      const mv = moves[Math.floor(rnd() * moves.length)];
      s = crushOld.applyM(s, mv.promo ? { ...mv, promo: 'Q' } : mv);
    }
  }
  ok('chess-crush legal-move sets match (' + checked + ' positions)', mism === 0, mism + ' mismatches');

  // also verify applyM produces identical resulting boards on random moves
  let applyMism = 0, applyChecked = 0;
  seed = 999;
  for (const fen of puzzleFens.slice(0, 40)) {
    let s = crushOld.parseFEN(fen);
    for (let ply = 0; ply < 5; ply++) {
      const moves = allLegalOld(s); if (!moves.length) break;
      const mv = moves[Math.floor(rnd() * moves.length)];
      const oldNext = crushOld.applyM(s, mv);
      const coreNext = ChessCore.applyState(crushOldToCore(s), mv);
      const oldStr = oldNext.board.map(row => row.map(p => p ? p.c + p.t : null));
      applyChecked++;
      if (JSON.stringify(oldStr) !== JSON.stringify(coreNext.board.a) ||
          oldNext.turn !== coreNext.turn ||
          JSON.stringify(oldNext.cas) !== JSON.stringify(coreNext.cas) ||
          JSON.stringify(oldNext.ep) !== JSON.stringify(coreNext.ep)) {
        applyMism++;
        if (applyMism <= 3) console.log('    APPLY MISMATCH at', fen, keyStdMove(mv));
      }
      s = oldNext;
    }
  }
  ok('chess-crush applyM matches (' + applyChecked + ' applications)', applyMism === 0, applyMism + ' mismatches');
}

/* =====================================================================
 * 3) DIFFERENTIAL vs original chess4d engine
 * ===================================================================*/
console.log('\n[3] Differential vs original chess4d engine');
let fourdOld = null;
try {
  const src = lines('chess4d-complete.html', 537, 651); // PMAP .. botPick
  const factory = new Function(src +
    '\nreturn {PMAP,FILES,RANKS,isPortal,pcol,ptyp,popp,initBoards,genMoves,genDJ,applyM,inCheck,legalMoves,allMoves,kingGone,evalWhite,botPick};');
  fourdOld = factory();
  ok('extracted original chess4d engine', !!fourdOld.legalMoves);
} catch (e) { ok('extracted original chess4d engine', false, e.message); }

function allLegal4dOld(boards, turn) {
  const out = [];
  for (const pl of ['a', 'b']) for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = boards[pl][r][c];
    if (!p || fourdOld.pcol(p) !== turn) continue;
    for (const m of fourdOld.legalMoves(boards, pl, r, c, true)) out.push(m);
  }
  return out;
}
function allLegal4dCore(boards, turn) {
  const out = [];
  const state = { board: boards, V: ChessCore.FOURD };
  const tc = turn[0] === 'w' ? 'w' : 'b';
  for (const pl of ['a', 'b']) for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = boards[pl][r][c];
    if (!p || ChessCore.colorOf(p) !== tc) continue;
    for (const m of ChessCore.legal(state, pl, r, c, true)) out.push(m);
  }
  return out;
}
if (fourdOld) {
  let mism = 0, checked = 0, applyMism = 0, evalMism = 0, checkMism = 0;
  let seed = 24680; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const TURNS = ['white', 'black'];

  // 30 independent random self-play games, comparing at every ply
  for (let g = 0; g < 30; g++) {
    let boards = fourdOld.initBoards();
    let turn = 'white';
    for (let ply = 0; ply < 24; ply++) {
      // legal sets
      const a = allLegal4dOld(boards, turn).map(key4dMove).sort();
      const b = allLegal4dCore(boards, turn).map(key4dMove).sort();
      checked++;
      if (!setEq(a, b)) { mism++; if (mism <= 3) console.log('    4D MISMATCH g' + g + ' ply' + ply + '\n      old:', a.length, '\n      new:', b.length); break; }
      // inCheck parity
      if (fourdOld.inCheck(boards, turn) !== ChessCore.inCheck(boards, turn, ChessCore.FOURD)) checkMism++;
      // eval parity
      if (Math.abs(fourdOld.evalWhite(boards) - ChessCore.evaluate(boards, ChessCore.FOURD)) > 1e-9) evalMism++;
      const moves = allLegal4dOld(boards, turn);
      if (!moves.length) break;
      const mv = moves[Math.floor(rnd() * moves.length)];
      // applyM parity
      const ob = fourdOld.applyM(boards, mv);
      const cb = ChessCore.applyToBoards(boards, mv, ChessCore.FOURD);
      applyChecked: { applyMism += (JSON.stringify(ob) === JSON.stringify(cb)) ? 0 : 1; }
      boards = ob;
      turn = fourdOld.popp(turn);
    }
  }
  ok('chess4d legal-move sets match (' + checked + ' positions)', mism === 0, mism + ' mismatches');
  ok('chess4d inCheck matches', checkMism === 0, checkMism + ' mismatches');
  ok('chess4d evaluate matches', evalMism === 0, evalMism + ' mismatches');
  ok('chess4d applyM matches', applyMism === 0, applyMism + ' mismatches');
}

/* =====================================================================
 * 4) 4D bot self-play terminates with legal moves only
 * ===================================================================*/
console.log('\n[4] 4D bot self-play sanity');
{
  let boards = ChessCore.newFourD();
  let turn = 'white', moves = 0, illegal = 0, ended = false;
  for (let i = 0; i < 40; i++) {
    const state = { board: boards, V: ChessCore.FOURD };
    const legalAll = ChessCore.allMoves(state, turn, true);
    if (!legalAll.length) { ended = true; break; }
    const m = ChessCore.pickMove(boards, turn, 1, 12, ChessCore.FOURD);
    if (!m) { ended = true; break; }
    // is the picked move actually in the legal set?
    const k = key4dMove(m);
    if (!legalAll.map(key4dMove).includes(k)) illegal++;
    boards = ChessCore.applyToBoards(boards, m, ChessCore.FOURD);
    // auto-promote like the game does
    const pp = boards[m.toPlane][m.tr][m.tc];
    if (ChessCore.typeOf(pp) === 'P' && ((ChessCore.colorOf(pp) === 'w' && m.tr === 0) || (ChessCore.colorOf(pp) === 'b' && m.tr === 7)))
      boards[m.toPlane][m.tr][m.tc] = ChessCore.colorOf(pp) + 'Q';
    const kg = ChessCore.kingGone(boards, ChessCore.FOURD);
    moves++;
    if (kg.white || kg.black) { ended = true; break; }
    turn = turn === 'white' ? 'black' : 'white';
  }
  ok('bot picked only legal moves', illegal === 0, illegal + ' illegal');
  ok('bot game progressed', moves > 0, 'moves=' + moves);
}

/* ---------- summary ---------- */
console.log('\n==== ' + PASS + ' passed, ' + FAIL + ' failed ====');
process.exi