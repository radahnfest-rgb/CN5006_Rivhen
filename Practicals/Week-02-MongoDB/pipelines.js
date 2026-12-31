function measures(field) {
  return {
    mean: { $avg: field }, low: { $min: field }, high: { $max: field }
  };
}

const salaryStats = measures('$salary');
const byAge = gender => [
  { $match: { gender } },
  { $group: { _id: '$age', ...salaryStats } },
  { $sort: { _id: 1 } }
];

function summarize(records, attribute) {
  return [
    { $match: records },
    {
      $group: {
        _id: attribute,
        averageAge: { $avg: '$age' }, minAge: { $min: '$age' }, maxAge: { $max: '$age' },
        averageSalary: { $avg: '$salary' }, minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' }
      }
    },
    { $sort: { _id: 1 } }
  ];
}

export const pipelines = [
  ['Bachelor records by gender', summarize({ education: 'Bachelor', age: { $gte: 21 } }, '$gender')],
  ['Master records by marital status', summarize({ education: 'Master' }, '$maritalstatus')],
  ['Female salary by age', byAge('Female')],
  ['Male salary by age', byAge('Male')],
  ['Married and unmarried records by gender', [
    { $group: { _id: { gender: '$gender', married: { $eq: ['$maritalstatus', 'Married'] } }, count: { $sum: 1 } } },
    { $sort: { '_id.gender': 1, '_id.married': -1 } },
    { $project: { _id: 0, gender: '$_id.gender', status: { $cond: ['$_id.married', 'Married', 'Unmarried'] }, count: 1 } }
  ]]
];
