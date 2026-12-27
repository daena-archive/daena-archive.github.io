// These example dates are years in the Common Reckoning. Keep the same
// coordinates, labels and precision in the outline, plot and selected record.
export const chronology = [
  {
    id: 'founding',
    name: 'Founding of Eldermere',
    start: 812,
    end: null,
    kind: 'Event',
    row: 0,
    context: 'Age of Settlement',
    links: ['Eldermere', 'Common Reckoning'],
  },
  {
    id: 'mira',
    name: 'Mira Vale',
    start: 819,
    end: 880,
    kind: 'Lifeline',
    row: 0,
    context: 'Person',
    links: ['House Vale', 'Cartographer'],
  },
  {
    id: 'elian',
    name: 'Elian Rook',
    start: 823,
    end: 878,
    kind: 'Lifeline',
    row: 1,
    context: 'Person',
    links: ['House Rook', 'Captain'],
  },
  {
    id: 'crown',
    name: 'The Crown of Salt changes hands',
    start: 834,
    end: null,
    kind: 'Event',
    row: 1,
    context: 'Age of Settlement',
    links: ['House Vale', 'Marsh Cant'],
  },
  {
    id: 'war',
    name: 'War of Tides',
    start: 843,
    end: 861,
    kind: 'Event',
    row: 0,
    context: 'Age of Strife',
    links: ['House Vale', 'Coastfolk', 'House Rook'],
  },
  {
    id: 'accord',
    name: 'The Lantern Marsh Accord',
    start: 861,
    end: null,
    kind: 'Event',
    row: 2,
    context: 'Age of Strife',
    links: ['Lantern Marsh', 'House Vale'],
  },
] as const;

export function dateLabel(item: (typeof chronology)[number]) {
  return item.end ? item.start + ' – ' + item.end : String(item.start);
}
