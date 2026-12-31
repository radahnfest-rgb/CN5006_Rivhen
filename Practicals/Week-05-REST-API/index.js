import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { service, fail, finish, listen } from '../http.js';
import { openDatabase } from '../database.js';
import * as operations from './Week4lab.js';

await openDatabase('RivhenRestLab');
const app = service();

const dataFile = new URL('./Students.json', import.meta.url);
const loadStudents = async () => JSON.parse(await readFile(dataFile, 'utf8'));
const sendPage = filename => (req, res) => res.sendFile(fileURLToPath(new URL(filename, import.meta.url)));
const names = ['name', 'age', 'gender', 'salary', 'city'];

function pick(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) fail(400, 'Provide an object.');
  return Object.fromEntries(names.filter(field => Object.hasOwn(record, field)).map(field => [field, record[field]]));
}

function requireFilter(body) {
  const selected = pick(body);
  if (!Object.keys(selected).length) fail(400, 'Specify a filter field.');
  for (const value of Object.values(selected)) {
    if (!['number', 'string'].includes(typeof value) || !String(value).trim()) fail(400, 'Use a number or nonempty string in each filter field.');
  }
  return selected;
}

app.get('/', (req, res) => res.send('Hello World from the CN5006 REST lab.'));
app.get('/about', (req, res) => res.json({ module: 'CN5006', service: 'Student and person records' }));
app.get('/users/:userId/books/:bookId', (req, res) => res.json(req.params));
app.get('/GetStudents', async (req, res) => res.json({ students: await loadStudents() }));
app.get('/GetStudent/:id', async (req, res) => {
  const student = (await loadStudents())['Student' + req.params.id];
  if (!student) fail(404, 'Student not found.');
  res.json(student);
});
app.get('/studentinfo', sendPage('StudentInfo.html'));
app.get('/Showform', sendPage('Personform.html'));
app.post('/submit-data', (req, res) => {
  const { firstName, lastName, email, myAge, gender, Qual } = req.body;
  if (![firstName, lastName].every(part => typeof part === 'string' && part.trim())) fail(400, 'First and last names are required.');
  res.json({ name: firstName.trim() + ' ' + lastName.trim(), email, age: Number(myAge), gender, qualifications: [Qual ?? []].flat() });
});
app.post('/insertOne', async (req, res) => res.status(201).json(await operations.insertOne(pick(req.body))));
app.post('/insertMany', async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length === 0) fail(400, 'Supply an array with at least one person.');
  const records = await operations.insertMany(req.body.map(pick));
  res.status(201).json({ inserted: records.length, records });
});
app.get('/persons', async (req, res) => res.json(await operations.findAll()));
app.get('/findFemalesOver30', async (req, res) => res.json(await operations.findFemalesOver30()));
app.get('/countDocuments', async (req, res) => res.json({ total: await operations.countDocuments() }));
app.put('/updateManyPersons', async (req, res) => {
  const patch = pick(req.body?.update);
  if (!Object.keys(patch).length) fail(400, 'Specify a field to update.');
  const { matchedCount, modifiedCount } = await operations.updateManyPersons(requireFilter(req.body?.filter), patch);
  res.json({ matchedCount, modifiedCount });
});
app.delete('/deleteManyPersons', async (req, res) => {
  const { deletedCount } = await operations.deleteManyPersons(requireFilter(req.body?.filter));
  res.json({ deletedCount });
});
finish(app);
listen(app, Number(process.env.REST_PORT || 5405));
