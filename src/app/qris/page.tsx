"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckCircleIcon,
  PrototypeLayout,
  QrIcon,
} from "../../components/PrototypeLayout";
import { SimulationSummaryCard } from "../../components/SimulationSummaryCard";

export default function QRISPage() {
  const router = useRouter();
  const [scanned, setScanned] = useState(false);

  return (
    <PrototypeLayout
      backLabel="Kembali"
      backAriaLabel="Kembali ke halaman masuk"
      onBack={() => router.push("/")}
    >
      <section className="text-center">
        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Simulasi Pemindai QRIS
        </h1>
        <p className="mt-1 text-sm text-gray-700">
          Antarmuka ini hanya simulasi dan tidak menggunakan kamera perangkat.
        </p>
      </section>

      <section className="mt-4 flex flex-col items-center">
        <div className="relative flex aspect-square w-full max-w-[220px] items-center justify-center rounded-3xl border-2 border-dashed border-sky-700 bg-slate-50 p-4 sm:max-w-[240px]">
          <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-orange-700 bg-white p-3 text-center">
            {scanned ? (
              <>
                <CheckCircleIcon className="h-12 w-12 text-green-700" />
                <p className="mt-2 text-sm font-bold text-green-800">
                  QRIS Simulasi Ditemukan
                </p>
                <p className="mt-1 text-xs text-gray-700">
                  Data contoh siap dilanjutkan
                </p>
              </>
            ) : (
              <>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
                  Kamera Nonaktif
                </span>
                <QrIcon className="mt-3 h-12 w-12 text-sky-700" />
                <p className="mt-2 text-xs font-medium text-gray-700">
                  Area pratinjau simulasi QRIS
                </p>
              </>
            )}
          </div>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-center text-sm text-gray-700"
        >
          {scanned
            ? "Pemindaian simulasi berhasil. Periksa data contoh di bawah, lalu lanjutkan ke ringkasan simulasi."
            : "Tekan tombol \"Simulasikan Pemindaian\" di bawah untuk menampilkan contoh merchant dan nominal."}
        </p>
      </section>

      <div className="mt-4 mb-4 space-y-3">
        {!scanned ? (
          <button
            type="button"
            onClick={() => setScanned(true)}
            className="min-h-[48px] w-full rounded-xl bg-orange-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
          >
            Simulasikan Pemindaian
          </button>
        ) : (
          <>
            <SimulationSummaryCard title="Informasi QRIS" />

            <button
              type="button"
              onClick={() => router.push("/result")}
              className="min-h-[48px] w-full rounded-xl bg-sky-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-sky-800 active:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Lanjutkan ke Ringkasan Simulasi
            </button>

            <button
              type="button"
              onClick={() => setScanned(false)}
              className="min-h-[44px] w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-50 active:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Simulasikan Ulang
            </button>
          </>
        )}
      </div>
    </PrototypeLayout>
  );
}
