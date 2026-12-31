import mongoose from 'mongoose';
import { openDatabase } from '../database.js';
import { service, fail, finish, listen } from '../http.js';

await openDatabase('RivhenEmployees');
const { Schema } = mongoose;
const employee = mongoose.model('Employee', new Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0, max: 130, validate: Number.isInteger },
  gender: { type: String, required: true, enum: ['Female', 'Male', 'Other'] },
  salary: { type: Number, required: true, min: 0 }
}, { timestamps: true }));
const app = service();

app.get('/api/persons/count', async (req, res) => res.json({ count: await employee.countDocuments() }));
app.get('/api/persons', async (req, res) => res.json(await employee.find().sort('-createdAt').lean()));
app.post('/api/persons', async (req, res) => {
  const { name, age, gender, salary } = req.body ?? {};
  const row = await employee.create({ name, age, gender, salary });
  res.status(201).json(row);
});
app.put('/api/persons/update-salary', async (req, res) => {
  const { gender, salary } = req.body ?? {};
  if (!['Female', 'Male', 'Other'].includes(gender)) fail(400, 'Choose a gender.');
  if (!['number','string'].includes(typeof salary) || String(salary).trim() === '' || !Number.isFinite(Number(salary)) || Number(salary) < 0) {
    fail(400, 'Salary must be a non-negative number.');
  }
  const result = await employee.updateMany({ gender }, { $set: { salary: Number(salary) } }, { runValidators: true });
  res.json({ matched: result.matchedCount, updated: result.modifiedCount });
});
finish(app);
listen(app, Number(process.env.EMPLOYEE_PORT || 5409));
