import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>This space could not be found.</h1>
      <Link href="/" prefetch={false} className="button button-dark">Return home</Link>
    </main>
  );
}
