
"use client";

import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white px-6 py-8 text-gray-900">
      <div className="mx-auto flex min-h-[90vh] w-full max-w-md flex-col">

        <header className="flex items-center justify-between">
          <button
            onClick={() => router.push("/qris")}
            className="text-lg text-sky-600"
          >
            ← Kembali
          </button>

          <span className="text-xl font-bold text-orange-600">
            SeaBank
          </span>
        </header>

        <section className="mt-20 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-6xl text-green-600">
            ✓
          </div>

          <h1 className="mt-7 text-2xl font-bold">
            Simulasi Berhasil
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Pemindaian QRIS berhasil disimulasikan.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-gray-200 p-6">
          <h2 className="mb-6 text-center font-semibold">
            Detail Transaksi
          </h2>

          <div className="space-y-5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Merchant</span>
              <span className="font-medium">Contoh Merchant</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Metode</span>
              <span className="font-medium">QRIS</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Nominal</span>
              <span className="font-semibold">Rp25.000</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className="font-semibold text-green-600">
                Berhasil (Simulasi)
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-orange-50 p-4 text-center">
            <p className="text-sm text-orange-700">
              Ini hanya prototipe. Tidak ada pembayaran atau
              pemindahan dana sungguhan.
            </p>
          </div>
        </section>

        <button
          onClick={() => router.push("/")}
          className="mt-8 w-full rounded-xl bg-orange-600 py-4 font-semibold text-white hover:bg-orange-700"
        >
          Kembali ke Halaman Login
        </button>

        <p className="mt-auto pt-8 text-center text-xs text-gray-400">
          QRIS Quick Access Prototype
        </p>
      </div>
    </main>
  );
}
