/* Chess Crush — Chapter 5: ENROQUE  (levels 61-75)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 5, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":5,"name":"ENROQUE","range":[61,75],"color":"#00ff41"},
  [
    {
      "id": 51,
      "ch": 5,
      "title": "Enroque Corto",
      "theme": "♜ ENROQUE DE REY",
      "le": "ES: El ENROQUE: el Rey se mueve 2 casillas hacia la Torre, y la Torre salta al otro lado. Seguridad + desarrollo.\nEN: CASTLING: the King moves 2 squares toward the Rook, and the Rook jumps to the other side.",
      "te": "Enroca al flanco de rey para poner al rey a salvo.",
      "tn": "Castle kingside to put the king to safety.",
      "fen": "rnbqk2r/pppp1ppp/2n2b2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
      "sol": [
        "e1g1"
      ]
    },
    {
      "id": 52,
      "ch": 5,
      "title": "Enroque Largo",
      "theme": "♜ ENROQUE DE DAMA",
      "le": "ES: El ENROQUE LARGO lleva al Rey a c1 y la Torre a d1. La Torre queda en posición central activa.\nEN: QUEENSIDE CASTLING moves the King to c1 and the Rook to d1.",
      "te": "Ejecuta el enroque largo.",
      "tn": "Execute queenside castling.",
      "fen": "r3kbnr/pppqpppp/2np4/8/3PP3/2NB1N2/PPP2PPP/R2QK2R w KQkq - 0 1",
      "sol": [
        "e1c1"
      ]
    },
    {
      "id": 53,
      "ch": 5,
      "title": "En Passant",
      "theme": "♙ CAPTURA FANTASMA",
      "le": "ES: El EN PASSANT: cuando un peón avanza 2 casillas y queda al lado de un peón enemigo, este puede capturarlo. ¡Solo en el turno inmediato!\nEN: EN PASSANT: when a pawn advances 2 squares landing next to an enemy pawn, that pawn can capture it. Only on the immediate next turn!",
      "te": "El peón negro avanzó 2 casillas. Captúralo en passant ahora o nunca.",
      "tn": "The black pawn advanced 2 squares. Capture it en passant now or never.",
      "fen": "8/8/8/3pP3/8/8/8/4K1k1 w - d6 0 1",
      "sol": [
        "e5d6"
      ]
    },
    {
      "id": 54,
      "ch": 5,
      "title": "Underpromote",
      "theme": "♖ CORONA EN TORRE",
      "le": "ES: Coronar siempre en Dama no es siempre lo mejor. A veces promover a TORRE evita el ahogado.\nEN: Promoting to Queen is not always best. Sometimes promoting to a ROOK avoids stalemate.",
      "te": "Si coronas en Dama hay ahogado y tablas. Elige la pieza correcta.",
      "tn": "If you promote to Queen it's stalemate and a draw. Choose the right piece.",
      "fen": "8/6P1/6K1/8/8/8/8/7k w - - 0 1",
      "sol": [
        "g7g8"
      ]
    },
    {
      "id": 55,
      "ch": 5,
      "title": "El Greek Gift",
      "theme": "⚔ SACRIFICIO EN H7",
      "le": "ES: El SACRIFICIO GRIEGO Bxh7+: sacrificas el Alfil para atraer al rey negro. Si acepta, el ataque es imparable.\nEN: THE GREEK GIFT Bxh7+: you sacrifice the Bishop to draw out the black king.",
      "te": "Bxh7+ atrae al rey negro. Después el ataque decisivo.",
      "tn": "Bxh7+ draws out the black king. Then the decisive attack follows.",
      "fen": "r2q1rk1/ppp1bppp/2npbn2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQ - 0 1",
      "sol": [
        "c4h7",
        "g8h7"
      ]
    },
    {
      "id": 56,
      "ch": 5,
      "title": "Batería de Torres",
      "theme": "♜♜ DOBLAR TORRES",
      "le": "ES: DOBLAR TORRES en una columna abierta crea una batería devastadora.\nEN: DOUBLING ROOKS on an open file creates a devastating battery.",
      "te": "Dobla las Torres en la columna d para crear presión máxima.",
      "tn": "Double the Rooks on the d-file for maximum pressure.",
      "fen": "r1bq1rk1/pp1n1ppp/2pb4/3p4/3P4/2NB1N2/PPP2PPP/R1BQR1K1 w - - 0 1",
      "sol": [
        "e1d1"
      ]
    },
    {
      "id": 57,
      "ch": 5,
      "title": "Torre a la 7ª",
      "theme": "♜ 7ª FILA",
      "le": "ES: Una Torre en la 7ª fila es devastadora: ataca todos los peones sin defensa y atrapa al rey.\nEN: A Rook on the 7th rank is devastating: it attacks undefended pawns and traps the king on the back rank.",
      "te": "Lleva la Torre a la séptima fila.",
      "tn": "Move the Rook to the seventh rank.",
      "fen": "6k1/pppp1ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
      "sol": [
        "d1d7"
      ]
    },
    {
      "id": 58,
      "ch": 5,
      "title": "Enroques Opuestos",
      "theme": "⚔ CARRERA",
      "le": "ES: Cuando ambos bandos enrocan a lados OPUESTOS, la partida es una carrera: cada uno ataca el rey del otro.\nEN: When both sides castle on OPPOSITE sides, the game becomes a race.",
      "te": "Lanza el peón a hacia el enroque largo negro. Sin dudar.",
      "tn": "Launch the a-pawn toward the black queenside castle. Without hesitation.",
      "fen": "2kr3r/pppqbppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1",
      "sol": [
        "a2a4"
      ]
    },
    {
      "id": 59,
      "ch": 5,
      "title": "Mate post-Enroque",
      "theme": "# PASILLO ENROQUE",
      "le": "ES: Dama en h7 + Torre en 8ª fila = mate de pasillo clásico contra el enroque de rey.\nEN: Queen on h7 + Rook on 8th rank = classic back rank mate against the kingside castle.",
      "te": "La Dama va a h7 y crea el pasillo de mate.",
      "tn": "The Queen goes to h7 and creates the mating corridor.",
      "fen": "5rk1/6pp/8/8/8/8/5PPP/3R1QK1 w - - 0 1",
      "sol": [
        "f1f7",
        "f8f7"
      ]
    },
    {
      "id": 60,
      "ch": 5,
      "title": "Prohibición de Enroque",
      "theme": "♜ DERECHOS ENROQUE",
      "le": "ES: Pierdes el derecho al enroque si: el Rey se movió, la Torre se movió, hay piezas entre ellos, o el Rey pasa por casillas atacadas.\nEN: You lose the right to castle if: the King moved, the Rook moved, there are pieces between them, or the King passes through attacked squares.",
      "te": "No puedes enrocar. El Rey ya se movió. Encuentra otra forma.",
      "tn": "You cannot castle. The King already moved. Find another way.",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w kq - 2 3",
      "sol": [
        "f1d3"
      ]
    }
  ]
);
