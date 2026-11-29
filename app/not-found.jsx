import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="shell grid min-h-svh place-content-center justify-items-center gap-5 py-12 text-center">
      <img src="/media/ukucha-logo.svg" width="48" height="48" alt="UKUCHA" />
      <p className="text-sm text-[var(--ice)]">Error 404</p>
      <h1>Página no encontrada.</h1>
      <p className="max-w-md text-[var(--silver)]">El enlace que abriste no apunta a una página de UKUCHA.</p>
      <Link href="/" className="button primary">Volver al inicio</Link>
    </main>
  );
}
