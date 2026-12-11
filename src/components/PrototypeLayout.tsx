import type { ReactNode } from "react";

interface PrototypeLayoutProps {
  children: ReactNode;
  backLabel?: string;
  backAriaLabel?: string;
  onBack?: () => void;
}

/**
 * Kerangka tata letak mobile-first yang konsisten untuk seluruh halaman prototipe.
 */
export function PrototypeLayout({
  children,
  backLabel,
  backAriaLabel,
  onBack,
}: PrototypeLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-50 text-gray-900">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-white px-4 py-4 shadow-xs sm:px-6 sm:py-6">
        <header className="flex items-center justify-between gap-2 border-b border-gray-200 pb-3">
          {backLabel && onBack ? (
            <>
              <button
                type="button"
                onClick={onBack}
                aria-label={backAriaLabel ?? backLabel}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <ArrowLeftIcon />
                <span>{backLabel}</span>
              </button>

              <div className="text-right">
                <p className="text-sm font-bold leading-tight text-orange-700">
                  QRIS Quick Access
                </p>
                <p className="text-xs font-medium text-gray-600">
                  Prototipe Studi Kasus UX
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-700 text-white"
                >
                  <QrIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-gray-900">
                    QRIS Quick Access
                  </p>
                  <p className="text-xs font-medium text-gray-600">
                    Prototipe Studi Kasus UX
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-950">
                Mode Simulasi
              </span>
            </>
          )}
        </header>

        <div
          role="note"
          aria-label="Informasi prototipe dan simulasi"
          className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950"
        >
          <strong>Prototipe Studi Kasus UX:</strong> Bukan aplikasi resmi
          SeaBank. Seluruh pemindaian dan transaksi hanya simulasi.
        </div>

        <div className="flex flex-1 flex-col pt-4">{children}</div>

        <footer className="mt-auto border-t border-gray-200 pt-4 text-center text-xs text-gray-600">
          QRIS Quick Access &bull; Prototipe pendidikan (simulasi, bukan
          aplikasi resmi SeaBank)
        </footer>
      </div>
    </main>
  );
}

export function QrIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3z" />
      <path d="M17 17h4v4h-4z" />
      <path d="M14 21h1" />
      <path d="M21 14v1" />
    </svg>
  );
}

export function CheckCircleIcon({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}
