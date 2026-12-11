
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function QRISPage() {
  const router = useRouter();
  const [scanned, setScanned] = useState(false);

  return (
    <main className="min-h-screen bg-white px-6 py-8 text-gray-900">
      <div className="mx-auto flex min-h-[90vh] w-full max-w-md flex-col">

        <header className="flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-lg text-sky-600"
          >
            ← Kembali
          </button>

          <span className="text-xl font-bold text-orange-600">
            SeaBank
          </span>
        </header>

        <section className="mt-12 text-center">
          <h1 className="text-2xl font-bold">
            Scan QRIS
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Pindai kode QR untuk melakukan pembayaran
          </p>
        </section>

        <section className="mt-12 flex flex-col items-center">
          <div className="relative flex aspect-square w-full max-w-[290px] items-center justify-center rounded-3xl border-2 border-dashed border-sky-500 bg-slate-50 p-6">

            <div className="flex h-full w-full items-center justify-center rounded-2xl border-4 border-orange-500 bg-white">
              {scanned ? (
                <div className="text-center">
                  <div className="text-6xl text-green-600">✓</div>
                  <p className="mt-3 font-semibold text-green-600">
                    QRIS ditemukan
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-6xl text-sky-600">▦</div>
                  <p className="mt-3 text-sm text-gray-500">
                    Area pemindaian QRIS
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            {scanned
              ? "Kode QR berhasil disimulasikan."
              : "Posisikan kode QR pada area pemindaian."}
          </p>
        </section>

        {!scanned ? (
          <button
            onClick={() => setScanned(true)}
            className="mt-8 w-full rounded-xl bg-orange-600 py-4 font-semibold text-white hover:bg-orange-700"
          >
            Simulasikan Pemindaian
          </button>
        ) : (
          <section className="mt-8 rounded-2xl border border-gray-200 p-5">
            <h2 className="font-semibold text-gray-800">
              Informasi QRIS
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Merchant</span>
                <span className="font-medium">Contoh Merchant</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Nominal</span>
                <span className="font-semibold">Rp25.000</span>
              </div>
            </div>

            <button
              onClick={() => router.push("/result")}
              className="mt-6 w-full rounded-xl bg-sky-600 py-3 font-semibold text-white hover:bg-sky-700"
            >
              Lanjutkan
            </button>
          </section>
        )}

        <p className="mt-auto pt-10 text-center text-xs text-gray-400">
          Prototipe QRIS Quick Access. Pemindaian hanya berupa simulasi.
        </p>
      </div>
    </main>
  );
}
