<?php

declare(strict_types=1);
require __DIR__ . '/includes/layout.php';
layout_start();
?>
<section class="text-center">
  <h1 class="text-xl font-bold text-gray-900 sm:text-2xl">Selamat Datang Kembali</h1>
  <p class="mt-1 text-sm text-gray-700">Pilih Buka QRIS untuk membuka pemindai simulasi secara langsung.</p>
</section>
<section aria-labelledby="quick-qris-title" class="mt-4 rounded-2xl border-2 border-sky-700 bg-sky-50/70 p-4">
  <div class="flex items-center justify-between gap-2">
    <h2 id="quick-qris-title" class="text-sm font-bold text-sky-900">Akses Cepat QRIS</h2><span class="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-sky-800">Tanpa perlu login</span>
  </div>
  <a href="qris.php" class="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-sky-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-sky-800 active:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"><?= qr_icon('h-5 w-5') ?><span>Buka QRIS</span></a>
  <p class="mt-2 text-center text-xs font-medium text-gray-700">Tanpa perlu login atau memasukkan PIN.</p>
</section>
<div class="my-4 flex items-center gap-3" aria-hidden="true">
  <div class="h-px flex-1 bg-gray-200"></div><span class="text-xs font-medium text-gray-600">atau lihat konteks form PIN</span>
  <div class="h-px flex-1 bg-gray-200"></div>
</div>
<form id="pin-form" novalidate class="mb-4 rounded-2xl border border-gray-200 bg-white p-4">
  <label for="pin-input" class="block text-sm font-semibold text-gray-800">PIN Simulasi (6 digit)</label>
  <p id="pin-help" class="mt-1 text-xs text-gray-600">Hanya konteks tampilan. Jangan masukkan PIN perbankan asli.</p>
  <input id="pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="6" aria-describedby="pin-help" placeholder="• • • • • •" class="mt-3 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-center text-xl tracking-[0.45em] text-gray-900 placeholder:text-gray-500 focus:border-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
  <button type="submit" class="mt-3 min-h-[48px] w-full rounded-xl bg-orange-700 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Masuk (Simulasi)</button>
  <div id="pin-feedback" aria-live="polite" class="mt-3"></div>
</form>
<?php layout_end(); ?>