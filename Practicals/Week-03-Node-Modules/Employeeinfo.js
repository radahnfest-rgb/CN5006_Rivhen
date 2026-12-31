import student from '../student.json' with { type: 'json' };

export function getName() { return student.name; }
export function Location() { return 'University of East London'; }
export const dob = '2001-02-04';

export const Studentgrade = score => {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new RangeError('Enter a mark between 0 and 100.');
  const thresholds = [[70, 'A'], [50, 'B'], [40, 'C'], [0, 'Fail']];
  return thresholds.find(([minimum]) => score >= minimum)[1];
};
