/* Chess Crush — Chapter 3: TÁCTICAS  (levels 26-40)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 3, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":3,"name":"TÁCTICAS","range":[26,40],"color":"#cc00ff"},
  [
    {
      "id": 26,
      "ch": 3,
      "title": "La Clavada",
      "theme": "⚓ CLAVADA",
      "le": "ES: La CLAVADA: una pieza no puede moverse porque dejaría a otra pieza más valiosa expuesta.\nEN: The PIN: a piece cannot move because it would expose a more valuable piece behind it.",
      "te": "El Alfil puede clavar el Caballo negro contra su rey.",
      "tn": "The Bishop can pin the black Knight against its king.",
      "fen": "4k3/4n3/8/8/8/8/4B3/4K3 w - - 0 1",
      "sol": [
        "e2b5"
      ]
    },
    {
      "id": 27,
      "ch": 3,
      "title": "Horquilla con Dama",
      "theme": "⚡ DOBLE ATAQUE",
      "le": "ES: No solo los Caballos hacen horquillas. La Dama puede atacar dos piezas simultáneamente.\nEN: Not only Knights fork. The Queen can attack two pieces simultaneously.",
      "te": "La Dama puede atacar al rey y a la Torre negra a la vez.",
      "tn": "The Queen can attack the king and black Rook at the same time.",
      "fen": "4k3/3r4/8/8/8/8/8/3QK3 w - - 0 1",
      "sol": [
        "d1d7"
      ]
    },
    {
      "id": 28,
      "ch": 3,
      "title": "Jaque Descubierto",
      "theme": "👻 DESCUBIERTA",
      "le": "ES: El JAQUE DESCUBIERTO: mover una pieza revela el jaque de OTRA pieza detrás. La pieza que se mueve puede capturar libremente.\nEN: DISCOVERED CHECK: moving one piece reveals a check from ANOTHER piece behind.",
      "te": "Mueve el Caballo para revelar el jaque del Alfil detrás.",
      "tn": "Move the Knight to reveal the Bishop's check behind it.",
      "fen": "4k3/8/8/8/8/4N3/8/4KB2 w - - 0 1",
      "sol": [
        "e3d5"
      ]
    },
    {
      "id": 29,
      "ch": 3,
      "title": "Doble Jaque",
      "theme": "💥 DOBLE JAQUE",
      "le": "ES: El DOBLE JAQUE: dos piezas atacan al rey al mismo tiempo. Imposible de bloquear. El rey DEBE moverse.\nEN: DOUBLE CHECK: two pieces attack the king simultaneously. Impossible to block.",
      "te": "Mueve el Caballo para que tanto él como la Torre den jaque.",
      "tn": "Move the Knight so both it and the Rook give check simultaneously.",
      "fen": "4k3/4R3/8/8/8/8/8/4KN2 w - - 0 1",
      "sol": [
        "f1d2"
      ]
    },
    {
      "id": 30,
      "ch": 3,
      "title": "La Ensartada",
      "theme": "🗡 ENSARTADA",
      "le": "ES: La ENSARTADA: atacas la pieza más valiosa. Al moverse, expone la pieza menos valiosa detrás.\nEN: The SKEWER: you attack the most valuable piece. When it moves, it exposes the less valuable piece behind.",
      "te": "Da jaque al rey con el Alfil para que al escapar exponga la Torre.",
      "tn": "Give check so when the king escapes it exposes the Rook.",
      "fen": "4k3/8/8/8/8/8/4r3/2B1K3 w - - 0 1",
      "sol": [
        "c1a3"
      ]
    },
    {
      "id": 31,
      "ch": 3,
      "title": "Zugzwang",
      "theme": "⏳ ZUGZWANG",
      "le": "ES: El ZUGZWANG: cualquier movimiento que hagas empeora tu posición. Quien mueve pierde.\nEN: ZUGZWANG: any move you make worsens your position. The one who moves loses.",
      "te": "Mueve tu rey para poner al rey negro en zugzwang.",
      "tn": "Move your king to put the black king in zugzwang.",
      "fen": "8/8/8/3k4/3P4/3K4/8/8 w - - 0 1",
      "sol": [
        "d3e4"
      ]
    },
    {
      "id": 32,
      "ch": 3,
      "title": "La Oposición",
      "theme": "👑 OPOSICIÓN",
      "le": "ES: La OPOSICIÓN: dos reyes separados por una casilla. El que cede la oposición pierde terreno.\nEN: The OPPOSITION: two kings separated by one square. The one who concedes loses ground.",
      "te": "Coloca tu rey en oposición directa con el rey negro.",
      "tn": "Place your king in direct opposition to the black king.",
      "fen": "8/8/8/8/8/3k4/8/3K4 w - - 0 1",
      "sol": [
        "d1d2"
      ]
    },
    {
      "id": 33,
      "ch": 3,
      "title": "Deflexión",
      "theme": "↗ DEFLEXIÓN",
      "le": "ES: La DEFLEXIÓN fuerza a una pieza defensiva a moverse para que abandone su función protectora.\nEN: DEFLECTION forces a defensive piece to move so it abandons its protective role.",
      "te": "Sacrifica la Torre para apartar la Dama negra que defiende al rey.",
      "tn": "Sacrifice the Rook to deflect the black Queen that defends the king.",
      "fen": "3qk3/8/8/8/3R4/8/8/3QK3 w - - 0 1",
      "sol": [
        "d4d8"
      ]
    },
    {
      "id": 34,
      "ch": 3,
      "title": "Peón Pasado",
      "theme": "♙ IMPARABLE",
      "le": "ES: Un PEÓN PASADO sin peones enemigos en su camino es una bomba de relojería.\nEN: A PASSED PAWN without enemy pawns in its path is a time bomb. If not stopped, it promotes.",
      "te": "El rey negro no llega a tiempo. El peón pasa.",
      "tn": "The black king cannot reach it in time. The pawn passes.",
      "fen": "8/8/8/8/6k1/8/6P1/6K1 w - - 0 1",
      "sol": [
        "g2g4"
      ]
    },
    {
      "id": 35,
      "ch": 3,
      "title": "Eliminar el defensor",
      "theme": "🎯 ELIMINA GUARDIÁN",
      "le": "ES: Antes de atacar al rey, identifica qué pieza lo defiende. Elimínala — el ataque será imparable.\nEN: Before attacking the king, identify which piece defends it. Remove it — the attack will be unstoppable.",
      "te": "Captura al Caballo que defiende al rey negro.",
      "tn": "Capture the Knight that defends the black king.",
      "fen": "5k2/5n1p/5K2/3Q4/8/8/8/8 w - - 0 1",
      "sol": [
        "d5f7"
      ]
    },
    {
      "id": 36,
      "ch": 3,
      "title": "Peón horquilla",
      "theme": "⚡ HORQUILLA PEÓN",
      "le": "ES: Los peones también hacen horquillas. Un peón avanzado puede atacar dos piezas enemigas en diagonal.\nEN: Pawns also fork. An advanced pawn can attack two enemy pieces diagonally.",
      "te": "El peón blanco puede atacar al Caballo y al Alfil negros.",
      "tn": "The white pawn can attack both the black Knight and Bishop.",
      "fen": "8/8/3nb3/8/4P3/8/8/4K1k1 w - - 0 1",
      "sol": [
        "e4e5"
      ]
    },
    {
      "id": 37,
      "ch": 3,
      "title": "Clavada absoluta",
      "theme": "⚓ CLAVADA ABSOLUTA",
      "le": "ES: Una clavada ABSOLUTA: la pieza clavada no puede moverse legalmente porque dejaría al rey en jaque.\nEN: An ABSOLUTE PIN: the pinned piece cannot legally move because it would leave the king in check.",
      "te": "Clava la Torre negra contra su rey con la Torre blanca.",
      "tn": "Pin the black Rook against its king with the white Rook.",
      "fen": "4k3/4r3/8/8/8/8/8/4RK2 w - - 0 1",
      "sol": [
        "e1e8"
      ]
    },
    {
      "id": 38,
      "ch": 3,
      "title": "Atracción",
      "theme": "↙ ATRACCIÓN",
      "le": "ES: La ATRACCIÓN fuerza al rey a ir a una casilla donde queda expuesto. Sacrificas para que pique.\nEN: ATTRACTION forces the king to go to a square where it is exposed. You sacrifice so it takes the bait.",
      "te": "Sacrifica la Dama para atraer al rey negro a d8 donde el Caballo da mate.",
      "tn": "Sacrifice the Queen to attract the black king to d8 where the Knight delivers checkmate.",
      "fen": "3k4/3Q4/2N5/8/8/8/8/3K4 w - - 0 1",
      "sol": [
        "d7d8"
      ]
    },
    {
      "id": 39,
      "ch": 3,
      "title": "Regla del Cuadrado",
      "theme": "♙ CUADRADO",
      "le": "ES: Si el rey puede entrar en el cuadrado imaginario del peón, llega a tiempo para detenerlo.\nEN: If the king can enter the imaginary square of the pawn, it arrives in time to stop it.",
      "te": "¿Puede el rey negro entrar en el cuadrado del peón blanco?",
      "tn": "Can the black king enter the square of the white pawn?",
      "fen": "8/8/8/8/6P1/8/8/k3K3 w - - 0 1",
      "sol": [
        "g4g5"
      ]
    },
    {
      "id": 40,
      "ch": 3,
      "title": "Smothered Mate",
      "theme": "## MATE AHOGADO",
      "le": "ES: El Caballo da jaque mate a un rey rodeado por sus PROPIAS piezas. El más espectacular del ajedrez.\nEN: The Knight gives checkmate to a king surrounded by its OWN pieces. The most spectacular in chess!",
      "te": "El Caballo salta y el rey, rodeado por los suyos, no puede escapar.",
      "tn": "The Knight jumps and the king, surrounded by its own pieces, cannot escape.",
      "fen": "6rk/6pp/8/5N2/8/8/8/6K1 w - - 0 1",
      "sol": [
        "f5h6",
        "h8h7"
      ]
    }
  ]
);
