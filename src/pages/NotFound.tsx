import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="shell not-found">
      <h1>Page introuvable</h1>
      <Link className="text-link" to="/">Revenir au portfolio</Link>
    </main>
  );
}
