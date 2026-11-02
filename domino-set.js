/**
 * DOMINO_SET — the 22 domino variants from the Figma row, in Figma order
 * (left → right). Colours and pip counts were read off the exported PNG
 * pixel by pixel: flat body colour sampled as the modal fill, pip counts
 * and positions from connected white blobs split at the divider.
 *
 * Nothing here is invented. Edit only to correct a reading.
 */
export const DOMINO_SET = [
  { id:  0, color: '#F35533', top: 1, bottom: 1 },
  { id:  1, color: '#F76A1E', top: 5, bottom: 0 },
  { id:  2, color: '#F98B16', top: 6, bottom: 5 },
  { id:  3, color: '#FAB415', top: 3, bottom: 0 },
  { id:  4, color: '#FAE315', top: 4, bottom: 4 },
  { id:  5, color: '#ECD215', top: 1, bottom: 4 },
  { id:  6, color: '#AFCC16', top: 3, bottom: 4 },
  { id:  7, color: '#7BCB1D', top: 2, bottom: 0 },
  { id:  8, color: '#4FC83D', top: 5, bottom: 5 },
  { id:  9, color: '#22C55E', top: 3, bottom: 1 },
  { id: 10, color: '#27CC8A', top: 0, bottom: 0 },
  { id: 11, color: '#1FC9C7', top: 3, bottom: 5 },
  { id: 12, color: '#12C5DA', top: 4, bottom: 2 },
  { id: 13, color: '#10B6DF', top: 2, bottom: 1 },
  { id: 14, color: '#3198F8', top: 1, bottom: 0 },
  { id: 15, color: '#4F7AF6', top: 1, bottom: 5 },
  { id: 16, color: '#8065F7', top: 3, bottom: 2 },
  { id: 17, color: '#AE54EE', top: 4, bottom: 0 },
  { id: 18, color: '#CD4EC4', top: 2, bottom: 2 },
  { id: 19, color: '#EC4899', top: 4, bottom: 5 },
  { id: 20, color: '#ED4672', top: 1, bottom: 6 },
  { id: 21, color: '#EF444C', top: 3, bottom: 3 },
];

export const DOMINO_SET_LENGTH = DOMINO_SET.length;
