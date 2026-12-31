import makePrompt from 'prompt-sync';
import student from '../student.json' with { type: 'json' };

const ask = makePrompt();
const [nameArg, idArg, groupArg, languageArg] = process.argv.slice(2);
const name = nameArg || ask('Full name: ') || student.name;
const id = idArg || ask('Student ID: ') || student.id;
const group = groupArg || ask('Lab group: ');
const language = languageArg || ask('Favourite language: ') || 'JavaScript';
const lastFour = id.trim().match(/\d{4}$/)?.[0];

if (!lastFour || !group.trim()) {
  console.error('Provide a student ID ending in four digits and a lab group.');
  process.exitCode = 1;
} else {
  let verification = 0;
  for (const digit of lastFour) verification += Number(digit);
  const displayLanguage = value => `Favourite programming language: ${value}`;
  console.log(`Student name: ${name}\nStudent ID: ${id}\nLab group: ${group}`);
  console.log('Current date and time:', new Date().toLocaleString('en-GB'));
  console.log(displayLanguage(language));
  console.log('Verification number:', verification);
}
