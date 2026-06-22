/* Chess Crush — Chapter 1: MOVIMIENTOS  (levels 1-10)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 1, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":1,"name":"MOVIMIENTOS","range":[1,10],"color":"#00ff41"},
  [
    {
      "id": 1,
      "ch": 1,
      "title": "La Torre avanza",
      "theme": "♖ TORRE",
      "le": "ES: La Torre se mueve en línea recta: arriba, abajo, izquierda, derecha.\nEN: The Rook moves in straight lines: up, down, left, right.",
      "te": "Mueve la Torre blanca para capturar la Torre negra.",
      "tn": "Move the white Rook to capture the black Rook.",
      "fen": "8/8/8/8/3r4/8/3R4/8 w - - 0 1",
      "sol": [
        "d2d4"
      ]
    },
    {
      "id": 2,
      "ch": 1,
      "title": "Torre al fondo",
      "theme": "♖ COLUMNA ABIERTA",
      "le": "ES: Una Torre en columna abierta controla toda esa columna y puede dar mate.\nEN: A Rook on an open file controls the entire column and can deliver checkmate.",
      "te": "Lleva la Torre a la última fila donde está el rey.",
      "tn": "Move the Rook to the back rank where the king sits.",
      "fen": "3k4/8/8/8/8/8/8/3R4 w - - 0 1",
      "sol": [
        "d1d8"
      ]
    },
    {
      "id": 3,
      "ch": 1,
      "title": "El Alfil diagonal",
      "theme": "♗ ALFIL",
      "le": "ES: El Alfil se mueve SOLO en diagonal. Siempre permanece en el mismo color.\nEN: The Bishop moves ONLY diagonally. It always stays on the same color.",
      "te": "El Alfil en c1 puede capturar al Caballo negro en diagonal.",
      "tn": "The Bishop on c1 can capture the Knight diagonally.",
      "fen": "8/8/8/8/5n2/8/8/2B5 w - - 0 1",
      "sol": [
        "c1f4"
      ]
    },
    {
      "id": 4,
      "ch": 1,
      "title": "Alfil largo",
      "theme": "♗ DIAGONAL LARGA",
      "le": "ES: El Alfil en c4 apunta a f7, la casilla más débil al inicio, defendida solo por el rey.\nEN: The Bishop on c4 points to f7, the weakest square, defended only by the king.",
      "te": "Usa el Alfil para dar jaque en f7.",
      "tn": "Use the Bishop to give check on f7.",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 1",
      "sol": [
        "c4f7"
      ]
    },
    {
      "id": 5,
      "ch": 1,
      "title": "El Caballo salta",
      "theme": "♘ MOVIMIENTO EN L",
      "le": "ES: El Caballo se mueve en L: 2 casillas en una dirección y 1 en perpendicular. Es la ÚNICA pieza que puede saltar sobre otras.\nEN: The Knight moves in an L-shape. It is the ONLY piece that can jump over others.",
      "te": "El Caballo puede llegar al centro de un salto.",
      "tn": "The Knight can reach the center in one jump.",
      "fen": "4k3/8/8/8/8/8/8/4KN2 w - - 0 1",
      "sol": [
        "f1e3"
      ]
    },
    {
      "id": 6,
      "ch": 1,
      "title": "Horquilla de Caballo",
      "theme": "♘ HORQUILLA",
      "le": "ES: La HORQUILLA: el Caballo ataca DOS piezas a la vez. El rival solo puede salvar una.\nEN: The FORK: the Knight attacks TWO pieces simultaneously. The opponent can only save one.",
      "te": "El Caballo en e3 atacará al rey Y a la Torre negra.",
      "tn": "The Knight on e3 will attack the king AND the black Rook.",
      "fen": "4k3/8/8/8/7r/8/8/4KN2 w - - 0 1",
      "sol": [
        "f1e3"
      ]
    },
    {
      "id": 7,
      "ch": 1,
      "title": "La Dama todopoderosa",
      "theme": "♕ DAMA",
      "le": "ES: La Dama combina Torre y Alfil: recta O diagonal, cualquier número de casillas.\nEN: The Queen combines Rook and Bishop: straight OR diagonal, any number of squares.",
      "te": "La Dama puede dar jaque mate al rey negro desde aquí.",
      "tn": "The Queen can checkmate the black king from here.",
      "fen": "6k1/8/8/8/8/8/8/Q5K1 w - - 0 1",
      "sol": [
        "a1a8"
      ]
    },
    {
      "id": 8,
      "ch": 1,
      "title": "El Peón avanza",
      "theme": "♙ PEÓN",
      "le": "ES: El Peón avanza hacia adelante (1 o 2 desde el inicio). Captura en diagonal. Al llegar al otro extremo, ¡se convierte en cualquier pieza!\nEN: The Pawn moves forward (1 or 2 from start). Captures diagonally. When it reaches the other end, it becomes any piece!",
      "te": "Avanza el peón hasta la última fila para coronar.",
      "tn": "Advance the pawn to the last rank to promote.",
      "fen": "4k3/3P4/8/8/8/8/8/4K3 w - - 0 1",
      "sol": [
        "d7d8"
      ]
    },
    {
      "id": 9,
      "ch": 1,
      "title": "Coronación",
      "theme": "♙ CORONACIÓN",
      "le": "ES: Cuando un peón llega al otro extremo se CORONA: puede convertirse en Dama, Torre, Alfil o Caballo.\nEN: When a pawn reaches the other end it PROMOTES: it can become a Queen, Rook, Bishop or Knight.",
      "te": "Avanza el peón y conviértelo en Dama.",
      "tn": "Advance the pawn and promote it to Queen.",
      "fen": "8/P7/8/8/8/8/8/4K1k1 w - - 0 1",
      "sol": [
        "a7a8"
      ]
    },
    {
      "id": 10,
      "ch": 1,
      "title": "El Rey guerrero",
      "theme": "♔ REY EN FINAL",
      "le": "ES: El Rey se mueve 1 casilla en cualquier dirección. En el final de la partida el Rey es un guerrero activo.\nEN: The King moves 1 square in any direction. In the endgame the King is an active warrior.",
      "te": "Mueve el Rey blanco para apoyar al peón.",
      "tn": "Move the white King to support the pawn.",
      "fen": "8/8/8/8/8/k7/p7/K7 b - - 0 1",
      "sol": [
        "a2a1"
      ]
    }
  ]
);
