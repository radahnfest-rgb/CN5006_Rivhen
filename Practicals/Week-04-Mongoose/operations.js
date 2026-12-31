import { Person } from './Person.js';

export const insertOne = person => new Person(person).save();
export const insertMany = people => Person.insertMany(people);
export const findAll = (filter = {}) => Person.find(filter).sort('salary name').lean();
export const findFemalesOver30 = (filter = {}) => findAll({ ...filter, gender: 'Female', age: { $gte: 30 } });
export const countDocuments = (filter = {}) => Person.countDocuments(filter);
export const updateManyPersons = (filter, update) => Person.updateMany(filter, { $set: update }, { runValidators: true });
export const deleteManyPersons = filter => Person.deleteMany(filter);
export const findByCity = city => findAll({ city });
