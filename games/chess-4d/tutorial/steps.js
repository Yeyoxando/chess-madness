/* Chess 4D — tutorial steps (the "Basics" track).
 * Each step: t (HTML), a (action: next|finish|click_any|click_type|move_any|djbtn|djpick|blkmove),
 * hl[] (squares to highlight), and for interactive steps a 'hint' (shown on a wrong action / Hint button).
 * Add or reorder steps by editing this array. */
Chess4DTutorial.steps(
[
  {
    "t": "<strong>Welcome to Chess 4D!</strong><br><br>\nThis is chess — but played on <strong>two boards simultaneously</strong>.<br><br>\nThe left board is <strong style=\"color:var(--wa)\">Plane α (Terra)</strong> — your standard chess battlefield.<br>\nThe right board is <strong style=\"color:var(--ba)\">Plane β (Ether)</strong> — a shadow dimension.<br><br>\nBoth planes are <em>live at all times</em>. Click <strong>NEXT</strong> to begin.",
    "a": "next",
    "hl": []
  },
  {
    "t": "Meet the <strong style=\"color:var(--portal)\">Spectre ♜</strong> — the purple glowing piece on Plane β.<br><br>\nEach side has one Spectre starting on <strong>h1</strong> (White) and <strong>h8</strong> (Black) of the Ether.<br><br>\nIt moves <strong>exactly like a Rook</strong> — horizontally and vertically — but is <em>trapped in Plane β forever</em>. It can never go to α, and it cannot dim jump away.<br><br>\nThe Spectre is your shadow-board rook. Develop it early!",
    "a": "next",
    "hl": [
      {
        "pl": "b",
        "r": 7,
        "c": 7
      },
      {
        "pl": "b",
        "r": 0,
        "c": 7
      }
    ]
  },
  {
    "t": "See the <strong style=\"color:var(--portal)\">glowing circles on e4 and e5</strong>? Those are <strong>Portals</strong>.<br><br>\nThey appear on <em>both planes</em> at the same squares.<br><br>\nRule: if any of your pieces <strong>lands on a portal during a normal move</strong>, it earns a <strong>free bonus Dimensional Jump</strong> that same turn — on top of the regular move.<br><br>\nControl the portals → control the tempo of the 4th dimension.",
    "a": "next",
    "hl": [
      {
        "pl": "a",
        "r": 3,
        "c": 4
      },
      {
        "pl": "a",
        "r": 4,
        "c": 4
      },
      {
        "pl": "b",
        "r": 3,
        "c": 4
      },
      {
        "pl": "b",
        "r": 4,
        "c": 4
      }
    ]
  },
  {
    "t": "Let's play. <strong>Click any White pawn</strong> on Plane α to select it and see its legal moves highlighted in green.<br><br>\nAll standard chess movement rules apply within each plane — pieces slide, block, and capture exactly as in normal chess.",
    "a": "click_any",
    "who": "white",
    "type": "P",
    "pl": "a",
    "hl": [],
    "hint": "Click a White pawn (♙) on the LEFT board (Plane α)."
  },
  {
    "t": "Green dots = legal destinations. <strong>Click a highlighted square</strong> to move your pawn forward.<br><br>\nPawns move forward one square (or two from their starting rank). They capture diagonally. They promote to Queen/Rook/Bishop/Knight when reaching the 8th rank.",
    "a": "move_any",
    "who": "white",
    "pl": "a",
    "hl": [],
    "hint": "Click one of the green-dot squares to move there."
  },
  {
    "t": "Now the key move of Chess 4D: the <strong style=\"color:var(--portal)\">Dimensional Jump</strong>.<br><br>\nOnce per turn, instead of a normal move, you can <strong>teleport any piece to the exact same square on the other plane</strong> — as long as that square is empty or has an enemy piece to capture.<br><br>\nPress the <strong>⟨D⟩ button</strong> in the top bar (or key <strong>D</strong>) to activate Dim Jump mode. The button will glow purple.",
    "a": "djbtn",
    "hl": [],
    "hint": "Press the glowing ⟨D⟩ button in the top-right (or the D key)."
  },
  {
    "t": "Dim Jump mode is active! ✦<br><br>\n<strong>Click any of your pieces</strong> to teleport it to the same square on the other plane.<br><br>\n<em>Example:</em> clicking your Queen on d1-α will move it to d1-β instantly. This is how you establish presence on Plane β without wasting moves developing separately.",
    "a": "djpick",
    "hl": [],
    "hint": "Click one of YOUR pieces to teleport it to the same square on the other plane."
  },
  {
    "t": "<strong style=\"color:var(--ba)\">Dimensional Jump complete!</strong><br><br>\nKey rules for Dim Jumps:<br>\n• You can only use <strong>one Dim Jump per turn</strong><br>\n• The destination must be <strong>empty or enemy-occupied</strong><br>\n• The <strong>Spectre cannot jump to α</strong> — it's locked to β<br>\n• If landing on a <strong>portal</strong> after a normal move, you get a <strong>free bonus jump</strong> that turn<br><br>\nThe portal bonus essentially lets you move AND jump in one turn!",
    "a": "next",
    "hl": []
  },
  {
    "t": "<strong>Knights ♘ are the most dangerous 4D pieces.</strong><br><br>\nThey are the <em>only piece that attacks across planes without dim jumping</em>.<br><br>\nA knight on Plane α threatens squares at the same L-shape position on Plane β — and can capture enemy pieces there directly.<br><br>\nThis means a centrally placed knight simultaneously threatens <strong>16 squares across both boards</strong>. Develop knights early and defend against them constantly.",
    "a": "next",
    "hl": [
      {
        "pl": "a",
        "r": 7,
        "c": 1
      },
      {
        "pl": "a",
        "r": 7,
        "c": 6
      },
      {
        "pl": "a",
        "r": 0,
        "c": 1
      },
      {
        "pl": "a",
        "r": 0,
        "c": 6
      }
    ]
  },
  {
    "t": "<strong>You have two kings to protect — and two to hunt.</strong><br><br>\nYour king starts on Plane α. If you dim jump your king to β, it lives there — and must be defended on β.<br><br>\nYou win by <strong>checkmating either enemy king</strong> on any plane.<br>\nYou lose if either of <strong>your kings</strong> is checkmated.<br><br>\nA king can also be <strong>directly captured</strong> by a cross-dimensional knight or a dim jump — this is also an instant win.<br><br>\n<strong style=\"color:var(--red)\">Never let either king become undefended!</strong>",
    "a": "next",
    "hl": [
      {
        "pl": "a",
        "r": 7,
        "c": 4
      },
      {
        "pl": "a",
        "r": 0,
        "c": 4
      }
    ]
  },
  {
    "t": "<strong>Check works across both planes.</strong><br><br>\nYour king can be in check from a piece on the <em>other plane</em> via a cross-dimensional knight attack.<br><br>\nWhen in check you must resolve it — move the king, block the attack, or capture the attacker — even if the attacker is on a different plane.<br><br>\nThe <strong style=\"color:var(--red)\">CHECK! pill</strong> in the top bar will flash when you are in check. Always check both planes for threats before ending your turn.",
    "a": "next",
    "hl": [
      {
        "pl": "a",
        "r": 7,
        "c": 4
      }
    ]
  },
  {
    "t": "<strong>Opening principles for Chess 4D:</strong><br><br>\n<span style=\"color:var(--wa)\">1. Develop knights early</span> — they threaten both planes immediately.<br><br>\n<span style=\"color:var(--ba)\">2. Activate your Spectre</span> — it starts on β but the board is empty. Get other pieces to β via dim jumps to support it.<br><br>\n<span style=\"color:var(--portal)\">3. Contest the portals</span> — e4 and e5 on both planes grant free jumps. Control them and you control tempo.<br><br>\n<span style=\"color:var(--gold)\">4. Don't ignore β</span> — leaving Plane β empty lets your opponent dominate the Ether for free.",
    "a": "next",
    "hl": [
      {
        "pl": "a",
        "r": 3,
        "c": 4
      },
      {
        "pl": "a",
        "r": 4,
        "c": 4
      }
    ]
  },
  {
    "t": "<strong>Practice: develop a knight.</strong><br><br>\n<strong>Click a White knight ♘</strong> on Plane α — either on b1 or g1.<br><br>\nWatch how many squares it covers. After moving it, that knight will already threaten positions on Plane β without any extra moves.",
    "a": "click_type",
    "who": "white",
    "type": "N",
    "pl": "a",
    "hl": [
      {
        "pl": "a",
        "r": 7,
        "c": 1
      },
      {
        "pl": "a",
        "r": 7,
        "c": 6
      }
    ],
    "hint": "Click a White knight (♘) — they start on b1 and g1 of Plane α."
  },
  {
    "t": "<strong>Move the knight to a central square.</strong><br><br>\nf3 and c3 are classic options — they control the center and maximise cross-dimensional threat coverage.<br><br>\nGreen dots show legal moves. Click one to execute.",
    "a": "move_any",
    "who": "white",
    "pl": "a",
    "hl": [],
    "hint": "Click one of the green-dot squares to move there."
  },
  {
    "t": "Now it's <strong style=\"color:var(--ba)\">Black's turn</strong>.<br><br>\nMake any move for Black on either plane. This demonstrates that <em>turns alternate between White and Black</em> regardless of which plane they're playing on.<br><br>\nYou can move on α, move on β (if pieces are there), or use a Dim Jump — one action per turn.",
    "a": "blkmove",
    "hl": [],
    "hint": "Click a BLACK piece first, then click a green-dot square."
  },
  {
    "t": "<strong style=\"color:var(--gold)\">🏆 Tutorial Complete!</strong><br><br>\nYou know the core rules of Chess 4D:<br>\n<span style=\"color:var(--wa)\">✓</span> Two boards — α Terra & β Ether<br>\n<span style=\"color:var(--ba)\">✓</span> Dimensional Jumps once per turn<br>\n<span style=\"color:var(--portal)\">✓</span> Portal bonus jumps on e4/e5<br>\n<span style=\"color:var(--portal)\">✓</span> The Spectre — β-locked rook<br>\n<span style=\"color:var(--wa)\">✓</span> Knights attack across dimensions<br>\n<span style=\"color:var(--red)\">✓</span> Defend both kings at once<br><br>\nReady to play? Choose a mode below!",
    "a": "finish",
    "hl": []
  }
]
);
