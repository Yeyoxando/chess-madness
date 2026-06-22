/* Chess Crush — Chapter 4: MATE EN 2  (levels 41-60)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 4, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":4,"name":"MATE EN 2","range":[41,60],"color":"#ff6b00"},
  [
    {
      "id": 41,
      "ch": 4,
      "title": "Mate en 2 — Base",
      "theme": "## MATE EN 2",
      "le": "ES: En el mate en 2, tu primer movimiento crea una AMENAZA INEVITABLE.\nEN: In mate in 2, your first move creates an UNAVOIDABLE THREAT.",
      "te": "El primer movimiento crea la amenaza. El segundo la ejecuta.",
      "tn": "The first move creates the threat. The second executes it.",
      "fen": "5rk1/5ppp/8/8/1Q6/8/5PPP/5RK1 w - - 0 1",
      "sol": [
        "b4b8",
        "f8b8"
      ]
    },
    {
      "id": 42,
      "ch": 4,
      "title": "Mate de Legal 1750",
      "theme": "## MATE DE LEGAL",
      "le": "ES: Sacrificas la Dama voluntariamente y das mate con tres piezas menores. ¡Desde 1750!\nEN: You voluntarily sacrifice the Queen and deliver checkmate with three minor pieces. Since 1750!",
      "te": "Captura con el Caballo. El rival toma la Dama. Las tres piezas dan mate.",
      "tn": "Capture with the Knight. The opponent takes the Queen. Three pieces give checkmate.",
      "fen": "r1b1kb1r/ppppqppp/2n5/4N3/2B1P3/8/PPPP1PPP/R1BQK2R w KQkq - 0 1",
      "sol": [
        "e5f7",
        "e7d1"
      ]
    },
    {
      "id": 43,
      "ch": 4,
      "title": "Sacrificio y mate",
      "theme": "## SACRIFICIO",
      "le": "ES: La primera jugada del mate en 2 parece una locura: sacrificas algo. Pero la posición resultante no tiene defensa.\nEN: The first move of a mate in 2 seems crazy: you sacrifice something. But the resulting position has no defense.",
      "te": "Sacrifica para crear la red de mate inevitable.",
      "tn": "Sacrifice to create an inevitable mating net.",
      "fen": "r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
      "sol": [
        "e8e7",
        "f7e6"
      ]
    },
    {
      "id": 44,
      "ch": 4,
      "title": "Mate en 2 — Torres",
      "theme": "## DOS TORRES",
      "le": "ES: Dos Torres coordinadas atacando la última fila son casi siempre mate.\nEN: Two coordinated Rooks attacking the back rank are almost always checkmate.",
      "te": "La Torre entra en la 8ª fila y la segunda cierra el escape.",
      "tn": "The Rook enters the 8th rank and the second cuts off escape.",
      "fen": "6k1/5ppp/8/8/3Q4/8/5PPP/5RK1 w - - 0 1",
      "sol": [
        "d4d8",
        "f8d8"
      ]
    },
    {
      "id": 45,
      "ch": 4,
      "title": "Mate descubierto",
      "theme": "## DESCUBIERTA M2",
      "le": "ES: Jaque descubierto en mate en 2: la pieza que se mueve captura algo, la pieza de atrás da jaque.\nEN: Discovered check in mate in 2: the moving piece captures something, the piece behind gives check.",
      "te": "Mueve el Alfil para capturar y revelar el jaque de la Torre.",
      "tn": "Move the Bishop to capture and reveal the Rook's check.",
      "fen": "3rk3/3R4/3B4/8/8/8/8/3K4 w - - 0 1",
      "sol": [
        "d6f8",
        "d8f8"
      ]
    },
    {
      "id": 46,
      "ch": 4,
      "title": "Crear el pasillo",
      "theme": "## PASILLO M2",
      "le": "ES: A veces hay que CREAR el pasillo antes del mate: forzar que el rey quede sin escapada lateral.\nEN: Sometimes you must CREATE the corridor: force the king to have no lateral escape.",
      "te": "El primer movimiento elimina la escapada. El segundo da mate.",
      "tn": "The first move eliminates the escape. The second gives checkmate.",
      "fen": "r4rk1/ppQ2ppp/8/8/8/8/5PPP/5RK1 w - - 0 1",
      "sol": [
        "c7g7",
        "g8g7"
      ]
    },
    {
      "id": 47,
      "ch": 4,
      "title": "Morphy — La Ópera 1858",
      "theme": "## PARTIDA HISTÓRICA",
      "le": "ES: Paul Morphy (21 años), París 1858. Desarrolló TODAS sus piezas antes de atacar. La partida más hermosa de la historia.\nEN: Paul Morphy (age 21), Paris 1858. Developed ALL his pieces before attacking. The most beautiful game in history.",
      "te": "Rxd7+ es el primer golpe de la combinación de Morphy.",
      "tn": "Rxd7+ is the first blow of Morphy's combination.",
      "fen": "4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 0 1",
      "sol": [
        "d1d7",
        "e7d7"
      ]
    },
    {
      "id": 48,
      "ch": 4,
      "title": "Dos Alfiles — Mate 2",
      "theme": "## DOS ALFILES M2",
      "le": "ES: Dar mate con dos Alfiles y el Rey es posible. Se complementan: uno en blancas, otro en negras.\nEN: Delivering checkmate with two Bishops and the King is possible. They complement each other perfectly.",
      "te": "Los dos Alfiles acorralan al rey negro. Mate en 2.",
      "tn": "The two Bishops corner the black king. Mate in 2.",
      "fen": "7k/8/5BBK/8/8/8/8/8 w - - 0 1",
      "sol": [
        "f6g7",
        "h8g8"
      ]
    },
    {
      "id": 49,
      "ch": 4,
      "title": "Anderssen — La Inmortal 1851",
      "theme": "## PARTIDA INMORTAL",
      "le": "ES: Adolf Anderssen, Londres 1851. Sacrificó ambas Torres, un Alfil y la Dama. Dio mate con tres piezas menores. La Partida Inmortal.\nEN: Adolf Anderssen, London 1851. Sacrificed both Rooks, a Bishop and the Queen. The Immortal Game.",
      "te": "Nd6 es el movimiento de mate final.",
      "tn": "Nd6 is the final checkmate move.",
      "fen": "r1bk3r/p2pBpNp/n4n2/1p6/1P2P1Pq/P7/2NR1P1P/R3K2R w KQ - 1 25",
      "sol": [
        "d2d6"
      ]
    },
    {
      "id": 50,
      "ch": 4,
      "title": "★ NIVEL 50 ★",
      "theme": "## MITAD DEL CAMINO",
      "le": "ES: ¡50 niveles completados! Esta posición resume todo lo aprendido: sacrificio, descubierta, mate en 2.\nEN: 50 levels completed! This position summarizes everything: sacrifice, discovered check, mate in 2.",
      "te": "Rxd7+ y luego Rd8# — la combinación que resume 50 niveles.",
      "tn": "Rxd7+ and then Rd8# — the combination that summarizes 50 levels.",
      "fen": "2b1kb1r/p2rqppp/5n2/1B2N1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 0 1",
      "sol": [
        "d1d7",
        "e7d7"
      ]
    }
  ]
);
