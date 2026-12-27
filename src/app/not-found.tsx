import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 | HiFeed',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-[100dvh] items-center justify-center bg-[#F4F7F5] px-4 text-[#0F1F1A] antialiased">
        <div className="max-w-md rounded-2xl border border-[#D8E3DD] bg-white p-8 text-center shadow-sm">
          <p className="font-mono text-sm font-semibold text-[#007A5A]">404</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Page Not Found</h1>
          <p className="mt-2 text-sm text-[#374C45]">
            The page you requested does not exist or has moved.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/id"
              className="rounded-full bg-[#007A5A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#006348]"
            >
              Beranda Indonesia
            </Link>
            <Link
              href="/en"
              className="rounded-full border border-[#007A5A] px-5 py-2.5 text-sm font-semibold text-[#007A5A] transition hover:bg-[#E3EFEA]"
            >
              English Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
