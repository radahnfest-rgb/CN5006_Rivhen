import student from '../student.json' with { type: 'json' };
import { dob, getName, Location, Studentgrade } from './Employeeinfo.js';
import Person from './Person.js';

function describePay(employee, salary) {
  return `${employee} receives a monthly salary of ${salary}.`;
}
const describeSkills = (language, id, group) => ({ language, studentId: id, group });

const labGroup = process.argv[2] ?? 'Group number not entered';
console.log(`${student.name} (${student.id})`);
console.log('Run time:', new Date().toLocaleString('en-GB'));
console.log(describePay('Ishan', 47000));
console.log(describePay('Leena', 51800));
console.log('Arrow function:', describeSkills('JavaScript', student.id, labGroup));
console.log('Module exports:', { name: getName(), campus: Location(), exampleDob: dob, gradeFor72: Studentgrade(72) });
console.log('Person class:', new Person('Milan', 23, 'milan@example.com').getPersonInfo());
