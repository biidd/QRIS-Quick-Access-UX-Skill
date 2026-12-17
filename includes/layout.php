<?php
declare(strict_types=1);

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function qr_icon(string $class = 'h-6 w-6'): string
{
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' . e($class) . '"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4v4h-4z"/><path d="M14 21h1"/><path d="M21 14v1"/></svg>';
}

function check_icon(string $class = 'h-10 w-10'): string
{
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="' . e($class) . '"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>';
}

function layout_start(?string $backLabel = null, ?string $backHref = null, ?string $backAriaLabel = null): void
{
    ?>
    <!doctype html>
    <html lang="id" class="h-full antialiased">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="Prototipe web pendidikan untuk mengeksplorasi akses langsung pemindai QRIS dari halaman masuk tanpa login. Seluruh transaksi hanya simulasi.">
        <title>QRIS Quick Access - Prototipe Studi Kasus UX</title>
        <link rel="stylesheet" href="assets/styles.css">
        <script src="assets/app.js" defer></script>
    </head>
    <body class="flex min-h-full flex-col bg-white text-gray-900">
    <main class="min-h-screen bg-slate-50 text-gray-900">
      <div class="mx-auto flex min-h-screen w-full max-w-md flex-col bg-white px-4 py-4 shadow-xs sm:px-6 sm:py-6">
        <header class="flex items-center justify-between gap-2 border-b border-gray-200 pb-3">
          <?php if ($backLabel !== null && $backHref !== null): ?>
            <a href="<?= e($backHref) ?>" aria-label="<?= e($backAriaLabel ?? $backLabel) ?>" class="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0"><path d="m15 18-6-6 6-6"/></svg><span><?= e($backLabel) ?></span>
            </a>
            <div class="text-right"><p class="text-sm font-bold leading-tight text-orange-700">QRIS Quick Access</p><p class="text-xs font-medium text-gray-600">Prototipe Studi Kasus UX</p></div>
          <?php else: ?>
            <div class="flex items-center gap-2.5"><div aria-hidden="true" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-700 text-white"><?= qr_icon('h-5 w-5') ?></div><div><p class="text-sm font-bold leading-tight text-gray-900">QRIS Quick Access</p><p class="text-xs font-medium text-gray-600">Prototipe Studi Kasus UX</p></div></div>
            <span class="inline-flex shrink-0 items-center rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-950">Mode Simulasi</span>
          <?php endif; ?>
        </header>
        <div role="note" aria-label="Informasi prototipe dan simulasi" class="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950"><strong>Prototipe Studi Kasus UX:</strong> Bukan aplikasi resmi SeaBank. Seluruh pemindaian dan transaksi hanya simulasi.</div>
        <div class="flex flex-1 flex-col pt-4">
    <?php
}

function summary_card(string $title, bool $showStatus = false): void
{
    ?>
    <section aria-labelledby="summary-card-title" class="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2"><h2 id="summary-card-title" class="text-base font-bold text-gray-900"><?= e($title) ?></h2><span class="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">Data Contoh (Simulasi)</span></div>
      <div class="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-center"><p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Nominal Pembayaran (Simulasi)</p><p class="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">Rp25.000</p></div>
      <dl class="mt-4 space-y-3 text-sm">
        <div class="flex items-start justify-between gap-4"><dt class="shrink-0 text-gray-600">Merchant</dt><dd class="min-w-0 break-words text-right font-semibold text-gray-900">Contoh Merchant</dd></div>
        <div class="flex items-start justify-between gap-4"><dt class="shrink-0 text-gray-600">Metode</dt><dd class="text-right font-medium text-gray-900">QRIS (Simulasi)</dd></div>
        <?php if ($showStatus): ?><div class="flex items-center justify-between gap-4 border-t border-gray-200 pt-3"><dt class="shrink-0 text-gray-600">Status</dt><dd><span class="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">Berhasil (Simulasi)</span></dd></div><?php endif; ?>
      </dl>
    </section>
    <?php
}

function layout_end(): void
{
    ?>
        </div>
        <footer class="mt-auto border-t border-gray-200 pt-4 text-center text-xs text-gray-600">QRIS Quick Access &bull; Prototipe pendidikan (simulasi, bukan aplikasi resmi SeaBank)</footer>
      </div>
    </main>
    </body>
    </html>
    <?php
}
