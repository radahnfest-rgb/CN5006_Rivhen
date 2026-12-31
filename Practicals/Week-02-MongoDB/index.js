import { readFile } from 'node:fs/promises';
import { MongoClient } from 'mongodb';
import { parse } from 'csv-parse/sync';
import { pipelines } from './pipelines.js';

const client = new MongoClient(process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27028', { serverSelectionTimeoutMS: 5000 });

try {
  await client.connect();
  const collection = client.db('PeopleDB').collection('people');
  const csv = await readFile(new URL('./people.csv', import.meta.url));
  const rows = parse(csv, { columns: true, bom: true, skip_empty_lines: true });
  const importRows = rows.map((record, i) => ({
    replaceOne: {
      filter: { _id: 'source-' + (i + 1) },
      replacement: { ...record, age: Number(record.age), salary: Number(record.salary) },
      upsert: true
    }
  }));
  await collection.bulkWrite(importRows);
  console.log('CSV documents:', await collection.countDocuments({ _id: /^source-/ }));

  const id = 'rivhen-crud-demo';
  await collection.replaceOne({ _id: id }, {
    firstName: 'Lina', lastName: 'Gurung', gender: 'Female', age: 24, email: 'lina@example.com',
    education: 'Master', salary: 4600, maritalstatus: 'Single'
  }, { upsert: true });
  console.log('Create:', await collection.findOne({ _id: id }));
  await collection.updateOne({ _id: id }, { $inc: { salary: 350 } });
  console.log('Update:', await collection.findOne({ _id: id }));
  console.log('Delete:', (await collection.deleteOne({ _id: id })).deletedCount);
  for (const [title, pipeline] of pipelines) {
    console.log('\n' + title);
    console.table(await collection.aggregate(pipeline).toArray());
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
