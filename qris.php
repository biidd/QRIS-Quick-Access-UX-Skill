<?php

declare(strict_types=1);
require __DIR__ . '/includes/layout.php';
$scanned = $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'scan';
layout_start('Kembali', 'index.php', 'Kembali ke halaman masuk');
?>
<section class="text-center">
  <h1 class="text-xl font-bold text-gray-900 sm:text-2xl">Simulasi Pemindai QRIS</h1>
  <p class="mt-1 text-sm text-gray-700">Antarmuka ini hanya simulasi dan tidak menggunakan kamera perangkat.</p>
</section>
<section class="mt-4 flex flex-col items-center">
  <div class="relative flex aspect-square w-full max-w-[220px] items-center justify-center rounded-3xl border-2 border-dashed border-sky-700 bg-slate-50 p-4 sm:max-w-[240px]">
    <div class="flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-orange-700 bg-white p-3 text-center">
      <?php if ($scanned): ?><?= check_icon('h-12 w-12 text-green-700') ?><p class="mt-2 text-sm font-bold text-green-800">QRIS Simulasi Ditemukan</p>
      <p class="mt-1 text-xs text-gray-700">Data contoh siap dilanjutkan</p>
    <?php else: ?><span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">Kamera Nonaktif</span><?= qr_icon('mt-3 h-12 w-12 text-sky-700') ?><p class="mt-2 text-xs font-medium text-gray-700">Area pratinjau simulasi QRIS</p><?php endif; ?>
    </div>
  </div>
  <p role="status" aria-live="polite" class="mt-3 text-center text-sm text-gray-700"><?= $scanned ? 'Pemindaian simulasi berhasil. Periksa data contoh di bawah, lalu lanjutkan ke ringkasan simulasi.' : 'Tekan tombol "Simulasikan Pemindaian" di bawah untuk menampilkan contoh merchant dan nominal.' ?></p>
</section>
<div class="mt-4 mb-4 space-y-3">
  <?php if (!$scanned): ?><form method="post"><input type="hidden" name="action" value="scan"><button type="submit" class="min-h-[48px] w-full rounded-xl bg-orange-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Simulasikan Pemindaian</button></form>
    <?php else: ?><?php summary_card('Informasi QRIS'); ?><a href="result.php" class="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-sky-700 px-4 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-sky-800 active:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Lanjutkan ke Ringkasan Simulasi</a><a href="qris.php" class="flex min-h-[44px] w-full items-center justify-center rounded-xl border-2 border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-50 active:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Simulasikan Ulang</a><?php endif; ?>
</div>
<?php layout_end(); ?>