"use client";

export default function GlobalError() {
  return (
    <html lang="id">
      <body>
        <div className="flex min-h-screen items-center justify-center bg-paper px-4 text-center">
          <div>
            <p className="font-display text-3xl font-extrabold">Ada yang salah.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
            >
              Muat ulang
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
