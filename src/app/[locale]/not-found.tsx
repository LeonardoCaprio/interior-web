import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-7xl flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl font-extrabold tracking-tight">404</p>
      <p className="mt-3 text-muted">Halaman tidak ditemukan.</p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
      >
        Kembali ke beranda
      </Link>
    </div>
  );
}
