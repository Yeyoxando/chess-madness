/* Chess Crush — Chapter 2: MATE EN 1  (levels 11-25)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 2, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":2,"name":"MATE EN 1","range":[11,25],"color":"#00ccff"},
  [
    {
      "id": 11,
      "ch": 2,
      "title": "Mate de pasillo I",
      "theme": "# MATE DE PASILLO",
      "le": "ES: El rey enemigo atrapado en su fila por sus propios peones. Una Torre da jaque mate.\nEN: The enemy king trapped on its rank by its own pawns. A Rook delivers checkmate.",
      "te": "Los peones negros encierran a su propio rey. Una Torre da mate.",
      "tn": "The black pawns trap their own king. A Rook gives checkmate.",
      "fen": "5rk1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
      "sol": [
        "d1d8"
      ]
    },
    {
      "id": 12,
      "ch": 2,
      "title": "Torre al fondo II",
      "theme": "# MATE CON TORRE",
      "le": "ES: La Torre en columna abierta con el rey en la última fila es jaque mate clásico.\nEN: The Rook on an open file with the king on the back rank is a classic checkmate.",
      "te": "La Torre blanca entra en la última fila y da mate.",
      "tn": "The white Rook enters the back rank and checkmates.",
      "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
      "sol": [
        "a1a8"
      ]
    },
    {
      "id": 13,
      "ch": 2,
      "title": "Dama en columna",
      "theme": "# MATE CON DAMA",
      "le": "ES: La Dama controlando una columna con el rey en ella es mate directo.\nEN: The Queen controlling a file with the king on it is a direct checkmate.",
      "te": "La Dama puede dar mate moviéndose a la misma columna del rey.",
      "tn": "The Queen can checkmate by moving to the same file as the king.",
      "fen": "3k4/8/3K4/8/8/8/8/3Q4 w - - 0 1",
      "sol": [
        "d1d8"
      ]
    },
    {
      "id": 14,
      "ch": 2,
      "title": "Dama en esquina",
      "theme": "# ESQUINA",
      "le": "ES: El rey en la esquina tiene solo 3 casillas de escape. La Dama puede cubrirlas todas.\nEN: The king in the corner has only 3 escape squares. The Queen can cover them all.",
      "te": "Mueve la Dama para dar mate en la esquina h8.",
      "tn": "Move the Queen to checkmate on h8.",
      "fen": "7k/6Q1/7K/8/8/8/8/8 w - - 0 1",
      "sol": [
        "g7h7"
      ]
    },
    {
      "id": 15,
      "ch": 2,
      "title": "Torre y Rey",
      "theme": "# COORDINACIÓN",
      "le": "ES: La Torre y el Rey trabajan juntos: el Rey corta las casillas de escape y la Torre da jaque mate.\nEN: The Rook and King work together: the King cuts off escape squares and the Rook delivers checkmate.",
      "te": "La Torre puede dar mate con el Rey apoyando.",
      "tn": "The Rook can checkmate with the King supporting.",
      "fen": "8/8/8/8/8/8/R7/k1K5 w - - 0 1",
      "sol": [
        "a2a1"
      ]
    },
    {
      "id": 16,
      "ch": 2,
      "title": "Escalera de Torres",
      "theme": "# ESCALERA",
      "le": "ES: Una Torre da jaque arrinconando al rey, la otra cubre la fila de escape.\nEN: One Rook gives check cornering the king, the other covers the escape rank.",
      "te": "Una de las Torres puede dar mate en la primera fila.",
      "tn": "One of the Rooks can checkmate on the first rank.",
      "fen": "8/8/8/8/8/8/k7/KRR5 w - - 0 1",
      "sol": [
        "c1c2"
      ]
    },
    {
      "id": 17,
      "ch": 2,
      "title": "Mate de Epaulette",
      "theme": "# EPAULETTE",
      "le": "ES: El rey rodeado por sus PROPIAS Torres que no pueden moverse sin dejar al rey en jaque.\nEN: The king surrounded by its OWN Rooks which cannot move without leaving the king in check.",
      "te": "Las Torres negras bloquean las escapadas de su propio rey.",
      "tn": "The black Rooks block their own king's escape.",
      "fen": "3rkr2/8/3Q4/8/8/8/8/3K4 w - - 0 1",
      "sol": [
        "d6d8"
      ]
    },
    {
      "id": 18,
      "ch": 2,
      "title": "Mate Árabe",
      "theme": "# TORRE Y CABALLO",
      "le": "ES: Torre y Caballo: el Caballo bloquea las casillas del rey, la Torre da jaque en la columna.\nEN: Rook and Knight: the Knight blocks the king's squares, the Rook gives check on the file.",
      "te": "El Caballo ya bloquea la escapada. La Torre remata.",
      "tn": "The Knight already blocks the escape. The Rook finishes it.",
      "fen": "5rk1/5N1p/8/8/8/8/8/5RK1 w - - 0 1",
      "sol": [
        "f1f8"
      ]
    },
    {
      "id": 19,
      "ch": 2,
      "title": "Borde del tablero",
      "theme": "# BORDE",
      "le": "ES: El rey atrapado en el borde con una Torre que da mate desde la misma fila.\nEN: The king trapped on the edge with a Rook giving mate on the same rank.",
      "te": "La Torre puede dar mate en el borde.",
      "tn": "The Rook can deliver mate on the edge.",
      "fen": "8/R7/8/8/8/8/8/k1K5 w - - 0 1",
      "sol": [
        "a7a1"
      ]
    },
    {
      "id": 20,
      "ch": 2,
      "title": "Mate con Caballo",
      "theme": "# CABALLO",
      "le": "ES: El Caballo puede dar jaque sin ser bloqueado. Especialmente peligroso cuando el rey está atrapado.\nEN: The Knight can give check without being blocked. Especially dangerous when the king is trapped.",
      "te": "El Caballo puede saltar a la casilla de mate.",
      "tn": "The Knight can jump to the checkmate square.",
      "fen": "5k2/4N1pp/5K2/8/8/8/8/8 w - - 0 1",
      "sol": [
        "e7d6"
      ]
    },
    {
      "id": 21,
      "ch": 2,
      "title": "Coronación ganadora",
      "theme": "# PROMOVER",
      "le": "ES: A veces la mejor jugada es coronar un peón. La nueva Dama amenaza mate inmediato.\nEN: Sometimes the best move is to promote a pawn. The new Queen threatens immediate checkmate.",
      "te": "Corona el peón y la nueva Dama da jaque mate.",
      "tn": "Promote the pawn and the new Queen gives checkmate.",
      "fen": "6k1/5P1p/6K1/8/8/8/8/8 w - - 0 1",
      "sol": [
        "f7f8"
      ]
    },
    {
      "id": 22,
      "ch": 2,
      "title": "Evitar ahogado",
      "theme": "! TRAMPA AHOGADO",
      "le": "ES: El AHOGADO: el rival no tiene movimientos pero NO está en jaque. Resultado: TABLAS. ¡Trampa fatal!\nEN: STALEMATE: the opponent has no moves but is NOT in check. Result: DRAW. A fatal trap!",
      "te": "Si mueves la Dama a b3 hay ahogado. Encuentra el mate real.",
      "tn": "If you move the Queen to b3 it's stalemate. Find the real checkmate.",
      "fen": "8/8/8/8/8/1Q6/8/k1K5 w - - 0 1",
      "sol": [
        "b3b2"
      ]
    },
    {
      "id": 23,
      "ch": 2,
      "title": "Mate de Boden",
      "theme": "# DOS ALFILES",
      "le": "ES: El MATE DE BODEN usa dos Alfiles en diagonales cruzadas que convergen en el rey.\nEN: BODEN'S MATE uses two Bishops on crossed diagonals that converge on the king.",
      "te": "Un Alfil blanco puede dar mate en la diagonal a6.",
      "tn": "A white Bishop can give checkmate on the a6 diagonal.",
      "fen": "2kr4/ppp2ppp/8/4B3/8/8/PPP2PPP/2KR4 w - - 0 1",
      "sol": [
        "e5a6"
      ]
    },
    {
      "id": 24,
      "ch": 2,
      "title": "Dos Alfiles",
      "theme": "# BARRERA DIAGONAL",
      "le": "ES: Dos Alfiles juntos crean una barrera diagonal insuperable.\nEN: Two Bishops together create an insurmountable diagonal barrier.",
      "te": "Los dos Alfiles atrapan al rey en la esquina.",
      "tn": "The two Bishops trap the king in the corner.",
      "fen": "7k/8/5BBK/8/8/8/8/8 w - - 0 1",
      "sol": [
        "f6g7"
      ]
    },
    {
      "id": 25,
      "ch": 2,
      "title": "Mate del Pastor",
      "theme": "# EL MÁS FAMOSO",
      "le": "ES: El MATE DEL PASTOR ataca f7, la casilla más débil. El primer patrón de ataque que debes conocer.\nEN: THE SCHOLAR'S MATE attacks f7, the weakest square. The first attack pattern you must know.",
      "te": "La Dama en h5 y el Alfil en c4 amenazan Qxf7 mate.",
      "tn": "The Queen on h5 and Bishop on c4 threaten Qxf7 checkmate.",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
      "sol": [
        "h5f7"
      ]
    }
  ]
);
