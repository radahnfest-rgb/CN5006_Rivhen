import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, min: 0, max: 130, required: true, validate: Number.isInteger },
  gender: { type: String, enum: ['Female', 'Male', 'Other'], required: true },
  salary: { type: Number, min: 0, required: true },
  city: { type: String, trim: true },
  demo: { type: Boolean, default: false }
});
export const Person = mongoose.model('Person', schema, 'people');
