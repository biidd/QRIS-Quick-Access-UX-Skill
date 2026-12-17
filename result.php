<?php

declare(strict_types=1);
require __DIR__ . '/includes/layout.php';
layout_start('Pemindai', 'qris.php', 'Kembali ke halaman pemindai QRIS');
?>
<section class="text-center">
  <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-800"><?= check_icon('h-9 w-9') ?></div>
  <h1 class="mt-3 text-xl font-bold text-gray-900 sm:text-2xl">Simulasi Berhasil</h1>
  <p class="mt-1 text-sm text-gray-700">Alur pemindaian QRIS selesai disimulasikan tanpa transaksi nyata.</p>
</section>
<div class="mt-4 space-y-4 pb-4">
  <?php summary_card('Ringkasan Simulasi', true); ?>
  <div role="note" class="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-center text-sm font-medium text-amber-950">Ini hanya simulasi. Tidak ada pembayaran, transfer, atau pemindahan dana sungguhan.</div>
  <a href="index.php" class="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-orange-700 px-4 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Kembali ke Halaman Masuk</a>
</div>
<?php layout_end(); ?>