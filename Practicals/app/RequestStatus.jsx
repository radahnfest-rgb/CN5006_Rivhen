export default function RequestStatus({ result }) {
  if (result.pending) return <p role="status">Loading records…</p>;
  if (result.error) return <p className="problem" role="alert">{result.error}</p>;
  return null;
}
