import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET() {
  const target = process.env.API_TARGET?.trim();

  try {
    const url = new URL(target);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('Invalid demo URL');
    }

    return NextResponse.redirect(url, { status: 307, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return new NextResponse('La demo no está disponible por el momento. Inténtalo más tarde.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}
