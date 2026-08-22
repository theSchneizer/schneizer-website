import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24">
      <h1 className="display text-7xl">404</h1>
      <p className="mt-4 text-sm text-chalk/70">That page skipped the session.</p>
      <Link href="/" className="mt-6 inline-block bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink">
        Back to HQ
      </Link>
    </div>
  );
}
