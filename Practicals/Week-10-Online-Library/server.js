import mongoose from 'mongoose';
import { openDatabase } from '../database.js';
import { service, fail, finish, listen } from '../http.js';

await openDatabase('RivhenLibrary');
const catalogue = mongoose.model('CatalogueBook', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 1, max: new Date().getFullYear(), validate: Number.isInteger },
  category: { type: String, required: true, trim: true },
  format: { type: String, required: true, enum: ['Print', 'Digital'] }
}, { timestamps: true }));
const app = service();

function fields(input) {
  const { title, booktitle, author, year, PubYear, category, Topic, format, formate } = input ?? {};
  return {
    title: title ?? booktitle, author, year: year ?? PubYear, category: category ?? Topic,
    format: format ?? ({ 'Hard Copy': 'Print', 'Electronic Copy': 'Digital' }[formate] ?? formate)
  };
}

async function requireBook(id) {
  if (!mongoose.isObjectIdOrHexString(id)) fail(404, 'Book not found.');
  const book = await catalogue.findById(id);
  if (!book) fail(404, 'Book not found.');
  return book;
}

app.get('/about', (req, res) => res.json({ catalogue: 'Online Library', module: 'CN5006' }));
app.get('/allbooks', async (req, res) => res.json(await catalogue.find().sort('title').lean()));
app.get('/getbook/:id', async (req, res) => res.json(await requireBook(req.params.id)));
app.post('/addbooks', async (req, res) => res.status(201).json(await catalogue.create(fields(req.body))));
app.post('/updatebook/:id', async (req, res) => {
  const book = await requireBook(req.params.id);
  book.set(fields(req.body));
  res.json(await book.save());
});
app.post('/deleteBook/:id', async (req, res) => {
  const book = await requireBook(req.params.id);
  await book.deleteOne();
  res.json({ removed: book.title });
});
finish(app);
listen(app, Number(process.env.LIBRARY_PORT || 5410));
