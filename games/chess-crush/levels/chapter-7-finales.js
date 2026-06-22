/* Chess Crush — Chapter 7: FINALES  (levels 86-100)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 7, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":7,"name":"FINALES","range":[86,100],"color":"#cc00ff"},
  [
    {
      "id": 71,
      "ch": 7,
      "title": "Rey y Dama vs Rey",
      "theme": "♕ FINAL BÁSICO DAMA",
      "le": "ES: Con Dama y Rey contra Rey, arrinconar el rey con la Dama y acercar tu rey. ¡Cuidado con el ahogado!\nEN: With Queen and King against King, corner the king with the Queen and bring your king closer. Watch out for stalemate!",
      "te": "Acerca el rey blanco. La Dama arrinconará al rey negro.",
      "tn": "Bring the white king closer. The Queen will corner the black king.",
      "fen": "8/8/8/8/8/3k4/8/3QK3 w - - 0 1",
      "sol": [
        "d1d4"
      ]
    },
    {
      "id": 72,
      "ch": 7,
      "title": "Rey y Torre vs Rey",
      "theme": "♖ FINAL BÁSICO TORRE",
      "le": "ES: Torre y Rey vs Rey: la Torre corta al rey enemigo por filas, el rey blanco se acerca, y la Torre da mate.\nEN: Rook and King vs King: the Rook cuts off the enemy king by ranks, the white king approaches, and the Rook delivers checkmate.",
      "te": "La Torre corta al rey negro por la fila 5.",
      "tn": "The Rook cuts off the black king on rank 5.",
      "fen": "8/8/8/8/8/3k4/8/R3K3 w - - 0 1",
      "sol": [
        "a1a5"
      ]
    },
    {
      "id": 73,
      "ch": 7,
      "title": "Final Torre — Actividad",
      "theme": "♖ TORRE ACTIVA",
      "le": "ES: En los finales de Torres, la ACTIVIDAD lo es todo. Siempre detrás del peón pasado propio.\nEN: In Rook endings, ACTIVITY is everything. Always place the Rook behind your own passed pawn.",
      "te": "Activa la Torre poniéndola detrás del peón pasado.",
      "tn": "Activate the Rook by placing it behind the passed pawn.",
      "fen": "8/5k2/8/1p6/8/1P6/8/1R3K2 w - - 0 1",
      "sol": [
        "b1b2"
      ]
    },
    {
      "id": 74,
      "ch": 7,
      "title": "Posición de Lucena",
      "theme": "♖ LUCENA — GANAR",
      "le": "ES: La POSICIÓN DE LUCENA (siglo XV): la posición ganadora más importante en finales de Torre.\nEN: THE LUCENA POSITION (15th century): the most important winning position in Rook endings.",
      "te": "La Torre en a4 empieza a construir el puente.",
      "tn": "The Rook on a4 begins to build the bridge.",
      "fen": "1K1k4/1P6/8/8/8/8/8/R3r3 w - - 0 1",
      "sol": [
        "a1a4"
      ]
    },
    {
      "id": 75,
      "ch": 7,
      "title": "Posición de Philidor",
      "theme": "♖ PHILIDOR — TABLAS",
      "le": "ES: La POSICIÓN DE PHILIDOR (1777): cómo hacer TABLAS siendo el defensor.\nEN: THE PHILIDOR POSITION (1777): how to achieve a DRAW as the defender.",
      "te": "La Torre en e6 corta al rey blanco y logra tablas.",
      "tn": "The Rook on e6 cuts off the white king and achieves a draw.",
      "fen": "4k3/8/8/4P3/8/4K3/8/r7 b - - 0 1",
      "sol": [
        "a1e1"
      ]
    },
    {
      "id": 76,
      "ch": 7,
      "title": "Peón de Torre",
      "theme": "♙ COLUMNA A/H",
      "le": "ES: El PEÓN DE TORRE (columnas a o h): aunque corones, si el rey defensor llega a la esquina hay AHOGADO.\nEN: The ROOK PAWN (a or h file): even if you promote, if the defending king reaches the corner it's STALEMATE.",
      "te": "El peón de torre puede no ganar. El rey blanco debe estar en f7.",
      "tn": "The rook pawn may not win. The white king must be on f7.",
      "fen": "8/8/7k/8/8/8/7P/7K w - - 0 1",
      "sol": [
        "h1g2"
      ]
    },
    {
      "id": 77,
      "ch": 7,
      "title": "Peón Pasado Avanzado",
      "theme": "♙ SEÑUELO",
      "le": "ES: Un peón en la 7ª fila puede usarse como SEÑUELO: obliga al rival a bloquearlo.\nEN: A pawn on the 7th rank can be used as a DECOY: it forces the opponent to block it.",
      "te": "El peón en d7 bloquea la Torre negra. Usa eso para ganar.",
      "tn": "The pawn on d7 blocks the black Rook. Use that to win.",
      "fen": "r3k3/3P4/8/8/8/8/4K3/3R4 w - - 0 1",
      "sol": [
        "d1d8"
      ]
    },
    {
      "id": 78,
      "ch": 7,
      "title": "Dos Peones vs Rey",
      "theme": "♙♙ PEONES CONECTADOS",
      "le": "ES: Dos peones CONECTADOS y el rey en posición correcta siempre ganan. Avanzan juntos protegiéndose.\nEN: Two CONNECTED pawns and the king in the right position always win. They advance together protecting each other.",
      "te": "Los dos peones avanzan juntos. El rey los protege.",
      "tn": "The two pawns advance together. The king protects them.",
      "fen": "8/8/8/8/8/3k4/3PP4/3K4 w - - 0 1",
      "sol": [
        "e2e4"
      ]
    },
    {
      "id": 79,
      "ch": 7,
      "title": "Final Dama — Ahogado",
      "theme": "♕ EVITAR AHOGADO",
      "le": "ES: Los finales de Damas tienen un peligro: el bando débil puede hacer TABLAS por ahogado.\nEN: Queen endings have a danger: the weaker side can achieve a DRAW through stalemate.",
      "te": "Gana, pero asegúrate de dejarle al menos un movimiento.",
      "tn": "Win, but make sure you leave the opponent at least one move.",
      "fen": "8/8/8/8/8/8/1Q6/k1K5 w - - 0 1",
      "sol": [
        "b2b3"
      ]
    },
    {
      "id": 80,
      "ch": 7,
      "title": "Saavedra — La Revelación",
      "theme": "♖ CORONA EN TORRE",
      "le": "ES: POSICIÓN DE SAAVEDRA (1895): coronar en Torre, no en Dama, es la única forma de ganar.\nEN: SAAVEDRA POSITION (1895): promoting to a Rook, not a Queen, is the only way to win.",
      "te": "Si coronas en Dama hay tablas. Corona en Torre.",
      "tn": "If you promote to Queen it's a draw. Promote to Rook.",
      "fen": "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
      "sol": [
        "c6c7"
      ]
    },
    {
      "id": 81,
      "ch": 7,
      "title": "Oposición en Finales",
      "theme": "👑 OPOSICIÓN DISTANTE",
      "le": "ES: La oposición puede ser DIRECTA o DISTANTE. El rey que la mantiene controla el camino del peón.\nEN: The opposition can be DIRECT or DISTANT. The king that holds it controls the pawn's path.",
      "te": "Toma la oposición directa con el rey negro.",
      "tn": "Take the direct opposition against the black king.",
      "fen": "8/8/3k4/8/3K4/8/3P4/8 w - - 0 1",
      "sol": [
        "d4d5"
      ]
    },
    {
      "id": 82,
      "ch": 7,
      "title": "Final Caballos",
      "theme": "♘ REY ACTIVO",
      "le": "ES: En los finales de Caballos, el REY es la pieza más importante.\nEN: In Knight endings, the KING is the most important piece.",
      "te": "Centraliza el rey para apoyar al Caballo.",
      "tn": "Centralize the king to support the Knight.",
      "fen": "8/8/8/4k3/8/4N3/4K3/8 w - - 0 1",
      "sol": [
        "e2d3"
      ]
    },
    {
      "id": 83,
      "ch": 7,
      "title": "Torre vs Peón",
      "theme": "♖ TORRE PARA AL PEÓN",
      "le": "ES: Una Torre sola puede normalmente detener un peón pasado. La Torre debe atacar al peón por el flanco.\nEN: A single Rook can normally stop a passed pawn. The Rook should attack the pawn from the side.",
      "te": "La Torre debe ponerse en posición para cortar el peón.",
      "tn": "The Rook must get into position to cut off the pawn.",
      "fen": "8/8/8/8/1p6/8/8/R3K1k1 w - - 0 1",
      "sol": [
        "a1b1"
      ]
    },
    {
      "id": 84,
      "ch": 7,
      "title": "Peones Doblados",
      "theme": "♙ DEBILIDAD",
      "le": "ES: Los PEONES DOBLADOS son una debilidad permanente: el de atrás nunca puede ser protegido por el de adelante.\nEN: DOUBLED PAWNS are a permanent weakness: the rear one can never be protected by the front one.",
      "te": "Ataca los peones doblados negros con tu rey.",
      "tn": "Attack the doubled black pawns with your king.",
      "fen": "8/8/3k4/3p4/3p4/8/3K4/8 w - - 0 1",
      "sol": [
        "d2e3"
      ]
    },
    {
      "id": 85,
      "ch": 7,
      "title": "Peón Pasado Exterior",
      "theme": "♙ SEÑUELO EXTERNO",
      "le": "ES: Un PEÓN PASADO EXTERIOR actúa como señuelo: el rey rival va a buscarlo mientras tu rey penetra.\nEN: An OUTSIDE PASSED PAWN acts as a decoy: the enemy king goes after it while your king penetrates.",
      "te": "El peón en a5 atrae al rey negro. Penetra con tu rey.",
      "tn": "The pawn on a5 attracts the black king. Penetrate with your king.",
      "fen": "8/8/5k2/p7/P7/5K2/8/8 w - - 0 1",
      "sol": [
        "f3e4"
      ]
    },
    {
      "id": 86,
      "ch": 7,
      "title": "Karpov — El Duodécimo",
      "theme": "📜 KARPOV",
      "le": "ES: Karpov era una boa constrictor: comprimía la posición del rival centímetro a centímetro.\nEN: Karpov was a boa constrictor: he compressed the opponent's position inch by inch.",
      "te": "Nd5 — control posicional total. El estilo Karpov.",
      "tn": "Nd5 — total positional control. The Karpov style.",
      "fen": "r4rk1/pp3ppp/2npbn2/q1p1p3/2B1P3/1BNP1N2/PPP2PPP/R2QR1K1 w - - 0 1",
      "sol": [
        "c3d5",
        "f6d5"
      ]
    },
    {
      "id": 87,
      "ch": 7,
      "title": "Tal — El Mago Sacrifica",
      "theme": "📜 TAL SACRIFICIO",
      "le": "ES: Tal era el Mago de Riga. Sus sacrificios eran irracionales pero funcionaban.\nEN: Tal was the Wizard of Riga. His sacrifices were irrational but worked.",
      "te": "Nd5 es el golpe central — el caos que sigue es imparable.",
      "tn": "Nd5 is the central blow — the chaos that follows is unstoppable.",
      "fen": "r1bq1rk1/4bppp/p2p1n2/npp1p3/4P3/2NP1NPP/PPP1QPB1/R1B2RK1 w - - 0 1",
      "sol": [
        "c3d5",
        "f6d5"
      ]
    },
    {
      "id": 88,
      "ch": 7,
      "title": "Spassky — El Décimo",
      "theme": "📜 SPASSKY",
      "le": "ES: Boris Spassky combinaba ataque brillante con sólida comprensión posicional.\nEN: Boris Spassky combined brilliant attack with solid positional understanding.",
      "te": "Bxh7+ — el sacrificio griego en su forma más pura.",
      "tn": "Bxh7+ — the Greek Gift in its purest form.",
      "fen": "r2q1rk1/pb3ppp/1pn1pn2/2pp4/3P1B2/2PBPN2/PP3PPP/RN1Q1RK1 w - - 0 1",
      "sol": [
        "f4h7",
        "g8h7"
      ]
    },
    {
      "id": 89,
      "ch": 7,
      "title": "Anand — El Tigre de Madrás",
      "theme": "📜 ANAND",
      "le": "ES: Viswanathan Anand, quinto campeón del mundo indio. Conocido por su velocidad de cálculo.\nEN: Viswanathan Anand, the fifth Indian world champion. Known for his calculation speed.",
      "te": "Bxf6 primero — elimina al defensor clave. Luego Nd5.",
      "tn": "Bxf6 first — removes the key defender. Then Nd5.",
      "fen": "r1bq1rk1/pp2bppp/2n1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 1",
      "sol": [
        "g5f6",
        "e7f6"
      ]
    },
    {
      "id": 90,
      "ch": 7,
      "title": "Carlsen — El Magnus Effect",
      "theme": "📜 CARLSEN",
      "le": "ES: Magnus Carlsen es el mejor jugador de finales de todos los tiempos. Gana posiciones que parecen tablas absolutas.\nEN: Magnus Carlsen is the greatest endgame player of all time. He wins positions that seem like absolute draws.",
      "te": "El rey blanco debe centralizarse inmediatamente.",
      "tn": "The white king must centralize immediately.",
      "fen": "8/5k2/3R4/8/4K3/8/8/8 w - - 0 1",
      "sol": [
        "d3d4",
        "e8e7"
      ]
    },
    {
      "id": 91,
      "ch": 7,
      "title": "Alfil solo no mata",
      "theme": "♗ SOLO EL ALFIL",
      "le": "ES: Rey y ALFIL solos NO pueden dar mate al rey enemigo. Es teóricamente tablas.\nEN: King and BISHOP alone CANNOT checkmate the enemy king. It is theoretically a draw.",
      "te": "Solo el Alfil no puede dar mate. Necesitas más material.",
      "tn": "The Bishop alone cannot checkmate. You need more material.",
      "fen": "8/8/8/8/8/3k4/8/3BK3 w - - 0 1",
      "sol": [
        "d1c2"
      ]
    },
    {
      "id": 92,
      "ch": 7,
      "title": "Peón aislado",
      "theme": "♙ PEÓN AISLADO",
      "le": "ES: Un PEÓN AISLADO sin peones del mismo bando en columnas adyacentes es una debilidad permanente.\nEN: An ISOLATED PAWN without same-side pawns on adjacent files is a permanent weakness.",
      "te": "Bloquea el peón aislado negro y atácalo.",
      "tn": "Block the isolated black pawn and attack it.",
      "fen": "8/8/8/3k4/3p4/8/8/3RK3 w - - 0 1",
      "sol": [
        "e1d2"
      ]
    },
    {
      "id": 93,
      "ch": 7,
      "title": "Botvinnik — El Patriarca",
      "theme": "📜 BOTVINNIK",
      "le": "ES: Mikhail Botvinnik, sexto campeón del mundo. Metódico, científico.\nEN: Mikhail Botvinnik, sixth world champion. Methodical, scientific.",
      "te": "La Dama sacrificada en d5 es el primer golpe decisivo.",
      "tn": "The Queen sacrifice on d5 is the first decisive blow.",
      "fen": "8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 0 1",
      "sol": [
        "e5d5",
        "e7d8"
      ]
    },
    {
      "id": 94,
      "ch": 7,
      "title": "Petrosian — El Tigre",
      "theme": "📜 PETROSIAN",
      "le": "ES: Petrosian era el maestro de la PROFILAXIS: prevenir el ataque del rival antes de que ocurra.\nEN: Petrosian was the master of PROPHYLAXIS: preventing the opponent's attack before it happens.",
      "te": "Nd5 — el golpe central de Petrosian.",
      "tn": "Nd5 — Petrosian's central blow.",
      "fen": "r2r1bk1/pp3ppp/2nb1n2/q1pp4/3PP3/1BN1BN2/PPP2PPP/R2QR1K1 w - - 0 1",
      "sol": [
        "c3d5",
        "f6d5"
      ]
    },
    {
      "id": 95,
      "ch": 7,
      "title": "Triangulación",
      "theme": "△ TRIANGULACIÓN",
      "le": "ES: La TRIANGULACIÓN: tu rey hace un triángulo de 3 movimientos mientras el rey negro solo puede hacer 2.\nEN: TRIANGULATION: your king makes a triangle of 3 moves while the black king can only make 2.",
      "te": "El rey blanco hace el triángulo para ganar la oposición.",
      "tn": "The white king makes the triangle to gain the opposition.",
      "fen": "8/8/8/8/3k4/8/3K4/3Q4 w - - 0 1",
      "sol": [
        "d2e3",
        "d4e5"
      ]
    },
    {
      "id": 96,
      "ch": 7,
      "title": "Smyslov — El Séptimo",
      "theme": "📜 SMYSLOV",
      "le": "ES: Vasily Smyslov, séptimo campeón del mundo. Maestría en los finales.\nEN: Vasily Smyslov, seventh world champion. Mastery of endgames.",
      "te": "El rey blanco debe centralizarse y coordinar con la Torre.",
      "tn": "The white king must centralize and coordinate with the Rook.",
      "fen": "8/5k2/4R3/3K4/8/8/8/8 w - - 0 1",
      "sol": [
        "e6e7",
        "f7e7"
      ]
    },
    {
      "id": 97,
      "ch": 7,
      "title": "Final Técnico II",
      "theme": "♟ CLÁSICO",
      "le": "ES: Combinación clásica de Torre y peón pasado en el final.\nEN: Classic Rook and passed pawn endgame combination.",
      "te": "La Torre entra y el peón corona.",
      "tn": "The Rook enters and the pawn promotes.",
      "fen": "8/3P4/8/8/8/8/5k2/3R2K1 w - - 0 1",
      "sol": [
        "d1d8"
      ]
    },
    {
      "id": 98,
      "ch": 7,
      "title": "Peones Doblados II",
      "theme": "♙ ESTRUCTURA",
      "le": "ES: La estructura de peones es la columna vertebral de la posición. Peones doblados = debilidad crónica.\nEN: Pawn structure is the backbone of the position. Doubled pawns = chronic weakness.",
      "te": "Aprovecha la estructura débil negra para penetrar.",
      "tn": "Exploit the weak black pawn structure to penetrate.",
      "fen": "8/8/8/3k4/3p4/8/8/3RK3 w - - 0 1",
      "sol": [
        "e1d2"
      ]
    },
    {
      "id": 99,
      "ch": 7,
      "title": "Preparación del Mate",
      "theme": "# FINAL COMBINADO",
      "le": "ES: En el final, TODOS los conceptos convergen: oposición, zugzwang, peones pasados, actividad de Torres.\nEN: In the endgame, ALL concepts converge: opposition, zugzwang, passed pawns, Rook activity.",
      "te": "Coordina todas tus piezas para crear la red de mate.",
      "tn": "Coordinate all your pieces to create the mating net.",
      "fen": "6k1/5ppp/8/8/3Q4/8/5PPP/5RK1 w - - 0 1",
      "sol": [
        "d4d8",
        "f8d8"
      ]
    },
    {
      "id": 100,
      "ch": 7,
      "title": "★ NIVEL 100 — MAESTRO ★",
      "theme": "👑 LO HAS CONSEGUIDO",
      "le": "ES: ¡ENHORABUENA! Has completado los 100 niveles. Dominas: movimientos, tácticas, enroque, finales y las partidas de los grandes maestros. ERES UN JUGADOR DE AJEDREZ.\nEN: CONGRATULATIONS! You have completed all 100 levels. You master movements, tactics, castling, endgames and the games of the great masters. YOU ARE A CHESS PLAYER.",
      "te": "Rxd7+ y Rd8# — el mate de Morphy que resume 100 niveles.",
      "tn": "Rxd7+ and Rd8# — Morphy's mate that summarizes 100 levels.",
      "fen": "4kb1r/p2rqppp/5n2/1B2N1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 0 1",
      "sol": [
        "d1d7",
        "e7d7"
      ]
    }
  ]
);
