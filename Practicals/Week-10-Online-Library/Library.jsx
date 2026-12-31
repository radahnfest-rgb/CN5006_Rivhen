import { useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { catalogue, readCatalogue } from './catalogue.js';
import { useRequest } from '../app/queries.js';
import RequestStatus from '../app/RequestStatus.jsx';

function CatalogueList() {
  const result = useRequest(readCatalogue, '/allbooks');
  return <section className="sheet"><h2>Catalogue</h2><RequestStatus result={result} />
    {result.data?.length === 0 && <p>The catalogue is empty. <Link to="/shelf/new">Add a title</Link>.</p>}
    {result.data?.length > 0 && <div className="table"><table>
      <thead><tr><th>Title</th><th>Author</th><th>Year</th><th>Category</th><th>Format</th><th>Manage</th></tr></thead>
      <tbody>{result.data.map(row => <tr key={row._id}>
        <td>{row.title}</td><td>{row.author}</td><td>{row.year}</td><td>{row.category}</td><td>{row.format}</td>
        <td className="row"><Link to={'/shelf/edit/' + row._id} aria-label={'Edit ' + row.title}>Edit</Link>
          <Link to={'/shelf/remove/' + row._id} aria-label={'Remove ' + row.title}>Remove</Link></td>
      </tr>)}</tbody>
    </table></div>}
  </section>;
}

function BookForm({ book }) {
  const [status, setStatus] = useState({});
  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ busy: true });
    try {
      const response = await catalogue.post(book ? '/updatebook/' + book._id : '/addbooks', data);
      setStatus({ message: (book ? 'Changes saved for ' : 'Added ') + response.data.title + '.' });
      if (!book) form.reset();
    } catch (error) { setStatus({ error: error.message }); }
  }
  return <form onSubmit={save}>
    <label>Title<input name="title" defaultValue={book?.title} required /></label>
    <label>Author<input name="author" defaultValue={book?.author} required /></label>
    <label>Publication year<input name="year" type="number" min="1" max={new Date().getFullYear()} defaultValue={book?.year} required /></label>
    <label>Category<input name="category" defaultValue={book?.category} required /></label>
    <label>Format<select name="format" defaultValue={book?.format || 'Print'}><option>Print</option><option>Digital</option></select></label>
    <button disabled={status.busy}>{book ? 'Save edition' : 'Add to catalogue'}</button>
    {status.message && <p className="output" role="status">{status.message}</p>}
    {status.error && <p className="problem" role="alert">{status.error}</p>}
  </form>;
}

function BookDetail({ removing = false }) {
  const { id } = useParams();
  const result = useRequest(readCatalogue, '/getbook/' + id);
  const navigate = useNavigate();
  const [operation, setOperation] = useState({});
  async function remove() {
    setOperation({ busy: true });
    try {
      await catalogue.post('/deleteBook/' + id);
      navigate('/shelf', { replace: true });
    } catch (error) { setOperation({ error: error.message }); }
  }
  return <section className="sheet readable"><h2>{removing ? 'Confirm removal' : 'Edit edition'}</h2>
    <RequestStatus result={result} />
    {result.data && (removing
      ? <><p>Remove {result.data.title} from the catalogue?</p><div className="row">
        <button className="negative" onClick={remove} disabled={operation.busy}>Remove book</button><Link to="/shelf">Cancel</Link>
      </div>{operation.error && <p className="problem" role="alert">{operation.error}</p>}</>
      : <BookForm key={id} book={result.data} />)}
  </section>;
}

export default function Library() {
  return <><h1>Library shelf</h1>
    <nav className="subnav" aria-label="Library tools"><NavLink to="/shelf" end>Browse catalogue</NavLink><NavLink to="/shelf/new">Add title</NavLink></nav>
    <Routes>
      <Route index element={<CatalogueList />} />
      <Route path="new" element={<section className="sheet readable"><h2>Add a title</h2><BookForm /></section>} />
      <Route path="edit/:id" element={<BookDetail />} />
      <Route path="remove/:id" element={<BookDetail removing />} />
    </Routes>
  </>;
}

