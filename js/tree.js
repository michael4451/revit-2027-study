/* Lesson tree. id: [row, column, [direct prerequisites]].
   List only direct prerequisites: if C2 needs C1 and C1 needs B2, C2 does not list B2.
   LANE lists links drawn down the left edge, because other lessons are in the way.
   tools/check.js checks the order, repeated links and lines that would cross a lesson. */
window.TREE = {
  A1: [0, 2, []],
  A2: [1, 1, ['A1']], A3: [1, 3, ['A1']],
  A4: [2, 2, ['A2', 'A3']], A5: [2, 0, ['A2']],
  B1: [3, 2, ['A4']], B2: [4, 2, ['B1']], B3: [5, 2, ['B2']],
  C1: [5, 3, ['B2']], C2: [6, 2, ['B3', 'C1']], C3: [7, 3, ['C2']], C4: [9, 1, ['C3']], C5: [9, 4, ['C3']],
  D1: [9, 2, ['C3']], D2: [10, 2, ['D1']], D3: [11, 2, ['D2']], D4: [12, 2, ['D3']], D5: [12, 1, ['A5', 'D3']],
  E1: [7, 2, ['C2']], E2: [8, 2, ['E1']],
  F1: [9, 3, ['C3']], F2: [10, 3, ['F1']], F3: [11, 3, ['F2']], F4: [12, 3, ['F3']], F5: [12, 4, ['F3']],
  G1: [7, 1, ['C2']], G2: [7, 0, ['A5', 'C2']], G3: [8, 0, ['G2']],
  H1: [5, 5, ['B2']], H2: [10, 4, ['C5']], H3: [10, 0, ['A5', 'C4']], H4: [10, 5, ['C5', 'H1']], H5: [8, 1, ['G2']]
};
window.LANE = ['A5>H3', 'A5>D5'];
