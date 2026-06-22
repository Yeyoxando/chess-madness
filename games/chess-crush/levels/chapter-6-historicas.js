/* Chess Crush — Chapter 6: HISTÓRICAS  (levels 76-85)
 *
 * To ADD a level: append an object to the array below with a unique `id`,
 * `ch`: 6, a `fen` (start position) and `sol` (e.g. ["e2e4","e7e5"]).
 * Extend this chapter's `range` if the new id falls outside it.
 * Fields: id, ch, title, theme, le (ES/EN legend), te (ES tip), tn (EN tip), fen, sol */
ChessCrushLevels.chapter(
  {"id":6,"name":"HISTÓRICAS","range":[76,85],"color":"#00ccff"},
  [
    {
      "id": 61,
      "ch": 6,
      "title": "Anderssen — La Inmortal",
      "theme": "📜 PARTIDA INMORTAL",
      "le": "ES: Adolf Anderssen vs Lionel Kieseritzky, Londres 1851. La Partida Inmortal.\nEN: Adolf Anderssen vs Lionel Kieseritzky, London 1851. The Immortal Game.",
      "te": "Nd6 es el movimiento de mate final.",
      "tn": "Nd6 is the final checkmate move.",
      "fen": "r1bk3r/p2pBpNp/n4n2/1p6/1P2P1Pq/P7/2NR1P1P/R3K2R w KQ - 1 25",
      "sol": [
        "d2d6"
      ]
    },
    {
      "id": 62,
      "ch": 6,
      "title": "Morphy — La Ópera",
      "theme": "📜 MORPHY 1858",
      "le": "ES: Paul Morphy (21 años) vs El Duque de Brunswick, París 1858. Desarrolló TODAS sus piezas antes de atacar.\nEN: Paul Morphy (age 21) vs The Duke of Brunswick, Paris 1858. Developed ALL his pieces before attacking.",
      "te": "Rxd7+ sacrifica la Torre. La posición resultante es mate inevitable.",
      "tn": "Rxd7+ sacrifices the Rook. The resulting position is inevitable checkmate.",
      "fen": "4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 0 1",
      "sol": [
        "d1d7",
        "h8g8"
      ]
    },
    {
      "id": 63,
      "ch": 6,
      "title": "Fischer — Juego del Siglo",
      "theme": "📜 FISCHER 1956",
      "le": "ES: Bobby Fischer tenía 13 años. Sacrificó la Dama en la jugada 17. El Juego del Siglo.\nEN: Bobby Fischer was 13 years old. He sacrificed the Queen on move 17. The Game of the Century.",
      "te": "El Caballo en e4 inicia la combinación.",
      "tn": "The Knight to e4 initiates the combination.",
      "fen": "1r4k1/3b1p1p/p2p1np1/8/4P3/1BN5/P4PPP/3R2K1 b - - 0 1",
      "sol": [
        "f6e4",
        "d7b5"
      ]
    },
    {
      "id": 64,
      "ch": 6,
      "title": "Lasker — Doble Sacrificio 1889",
      "theme": "📜 LASKER 1889",
      "le": "ES: Emanuel Lasker, Amsterdam 1889. Sacrificó ambos Alfiles en h7 y g7 consecutivamente. El primer doble sacrificio de alfiles documentado.\nEN: Emanuel Lasker, Amsterdam 1889. Sacrificed both Bishops on h7 and g7. The first documented double Bishop sacrifice.",
      "te": "Bxh7+ primero, luego Bxg7. El ataque es imparable.",
      "tn": "Bxh7+ first, then Bxg7. The attack is unstoppable.",
      "fen": "r2b1rk1/ppp2pbp/3pp1p1/8/4P3/2NB1N2/PPP2PPP/R2Q1RK1 w - - 0 1",
      "sol": [
        "d3h7",
        "g8h7"
      ]
    },
    {
      "id": 65,
      "ch": 6,
      "title": "Tal — El Mago de Riga 1959",
      "theme": "📜 TAL 1959",
      "le": "ES: Mijail Tal, el octavo campeón. Famoso por sacrificios que parecían incorrectos pero funcionaban.\nEN: Mikhail Tal, the eighth world champion. Famous for sacrifices that seemed incorrect but worked.",
      "te": "Nd5 rompe el centro. El ataque ganador sigue.",
      "tn": "Nd5 breaks the center. The winning attack follows.",
      "fen": "r1bq1rk1/4bppp/p2p1n2/npp1p3/4P3/2NP1NPP/PPP1QPB1/R1B2RK1 w - - 0 1",
      "sol": [
        "c3d5",
        "f6d5"
      ]
    },
    {
      "id": 66,
      "ch": 6,
      "title": "Botvinnik vs Capablanca 1938",
      "theme": "📜 AVRO 1938",
      "le": "ES: Botvinnik vs Capablanca, Torneo AVRO 1938. Botvinnik sacrificó el Caballo en e6.\nEN: Botvinnik vs Capablanca, AVRO 1938. Botvinnik sacrificed the Knight on e6.",
      "te": "La Dama sacrificada en d5 es el primer golpe.",
      "tn": "The Queen sacrifice on d5 is the first blow.",
      "fen": "8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 0 1",
      "sol": [
        "e5d5",
        "e7d8"
      ]
    },
    {
      "id": 67,
      "ch": 6,
      "title": "Kasparov — Inmortal Moderna 1999",
      "theme": "📜 KASPAROV 1999",
      "le": "ES: Wijk aan Zee 1999. Kasparov sacrificó tres Torres. El ataque más espectacular del siglo XX.\nEN: Wijk aan Zee 1999. Kasparov sacrificed three Rooks. The most spectacular attack of the 20th century.",
      "te": "Rxd4 es el primer sacrificio de Torre.",
      "tn": "Rxd4 is the first Rook sacrifice.",
      "fen": "r4rk1/1p1bppbp/p2p1np1/q7/3NP3/2N1BP2/PPP1Q1PP/2KR3R b - - 0 1",
      "sol": [
        "a5d2",
        "c3d5"
      ]
    },
    {
      "id": 68,
      "ch": 6,
      "title": "Fischer — US Championship 1963",
      "theme": "📜 FISCHER 11/11",
      "le": "ES: En 1963-64, Fischer ganó el Campeonato de EE.UU. con 11/11. Puntuación PERFECTA, nunca igualada.\nEN: In 1963-64, Fischer won the US Championship with 11/11. A PERFECT score, never equaled.",
      "te": "La combinación empieza con Bxh7+ y continúa con Ng5+.",
      "tn": "The combination begins with Bxh7+ and continues with Ng5+.",
      "fen": "r2q1rk1/ppp1bppp/2n5/3pp1B1/1bBPP3/2N2N2/PPP2PPP/R2QK2R w KQ - 0 1",
      "sol": [
        "c4h7",
        "g8h7"
      ]
    },
    {
      "id": 69,
      "ch": 6,
      "title": "Saavedra — El Final Más Famoso",
      "theme": "📜 SAAVEDRA 1895",
      "le": "ES: La POSICIÓN DE SAAVEDRA (1895): el peón blanco corona en TORRE para evitar el jaque perpetuo.\nEN: THE SAAVEDRA POSITION (1895): the white pawn promotes to a ROOK to avoid perpetual check.",
      "te": "Si coronas en Dama hay tablas. Corona en Torre.",
      "tn": "If you promote to Queen it's a draw. Promote to Rook.",
      "fen": "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
      "sol": [
        "c6c7",
        "d5d4"
      ]
    },
    {
      "id": 70,
      "ch": 6,
      "title": "Aljehin — San Remo 1930",
      "theme": "📜 ALJEHIN 1930",
      "le": "ES: Alexander Aljehin vs Aaron Nimzowitsch, San Remo 1930. Ganó el torneo con +13 en 15 partidas.\nEN: Alexander Alekhine vs Aaron Nimzowitsch, San Remo 1930. Won the tournament +13 in 15 games.",
      "te": "Nd5 — el golpe posicional que domina el tablero para siempre.",
      "tn": "Nd5 — the positional blow that dominates the board forever.",
      "fen": "r4rk1/1bq1bppp/p2pp3/1p4B1/3NP3/P1NB4/1PP2PPP/R2QR1K1 w - - 0 1",
      "sol": [
        "c3d5",
        "c7d6"
      ]
    }
  ]
);
