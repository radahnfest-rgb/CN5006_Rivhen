import mongoose from 'mongoose';
import { openDatabase } from '../database.js';
import * as people from './operations.js';
import student from '../student.json' with { type: 'json' };

async function main() {
  const city = process.argv[2] ?? 'London';
  const demo = { demo: true };
  await openDatabase('RivhenMongoose');
  await people.deleteManyPersons(demo);
  console.log(`${student.name} (${student.id})`);
  const first = await people.insertOne({ ...demo, name: 'Dev', age: 38, gender: 'Male', salary: 4150, city: 'London' });
  console.log('Saved first record:', first.name);
  const additional = [
    { name: 'Elena', age: 31, gender: 'Female', salary: 4520, city: 'London' },
    { name: 'Leena', age: 29, gender: 'Female', salary: 4060, city: 'London' },
    { name: 'Sanjay', age: 42, gender: 'Male', salary: 4700, city: 'Leeds' },
    { name: 'Hana', age: 51, gender: 'Female', salary: 3820, city: 'Bristol' }
  ];
  console.log('Batch length:', (await people.insertMany(additional.map(row => ({ ...row, ...demo })))).length);
  console.table(await people.findAll(demo), ['name', 'age', 'salary']);
  console.log('Female records aged 30 or older');
  console.table(await people.findFemalesOver30(demo), ['name', 'age', 'salary']);
  console.log('Count before deletion:', await people.countDocuments(demo));
  console.log('Deleted:', (await people.deleteManyPersons({ ...demo, age: { $gte: 45 } })).deletedCount);
  console.log('Updated:', (await people.updateManyPersons({ ...demo, gender: 'Female' }, { salary: 5555 })).modifiedCount);
  console.log('City filter:', city);
  console.table(await people.findByCity(city), ['name', 'city', 'salary']);
}

try { await main(); }
catch (error) { console.error(error.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
