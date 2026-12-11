interface SimulationSummaryCardProps {
  title: string;
  showStatus?: boolean;
}

/**
 * Menampilkan contoh informasi merchant dan nominal simulasi secara konsisten
 * pada halaman pemindai QRIS dan halaman ringkasan hasil.
 */
export function SimulationSummaryCard({
  title,
  showStatus = false,
}: SimulationSummaryCardProps) {
  return (
    <section
      aria-labelledby="summary-card-title"
      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="summary-card-title"
          className="text-base font-bold text-gray-900"
        >
          {title}
        </h2>
        <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
          Data Contoh (Simulasi)
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
          Nominal Pembayaran (Simulasi)
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
          Rp25.000
        </p>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <dt className="shrink-0 text-gray-600">Merchant</dt>
          <dd className="min-w-0 break-words text-right font-semibold text-gray-900">
            Contoh Merchant
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="shrink-0 text-gray-600">Metode</dt>
          <dd className="text-right font-medium text-gray-900">
            QRIS (Simulasi)
          </dd>
        </div>

        {showStatus ? (
          <div className="flex items-center justify-between gap-4 border-t border-gray-200 pt-3">
            <dt className="shrink-0 text-gray-600">Status</dt>
            <dd>
              <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">
                Berhasil (Simulasi)
              </span>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}
