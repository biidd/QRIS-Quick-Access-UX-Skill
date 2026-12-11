"use client";

import { useRouter } from "next/navigation";
import {
  CheckCircleIcon,
  PrototypeLayout,
} from "../../components/PrototypeLayout";
import { SimulationSummaryCard } from "../../components/SimulationSummaryCard";

export default function ResultPage() {
  const router = useRouter();

  return (
    <PrototypeLayout
      backLabel="Pemindai"
      backAriaLabel="Kembali ke halaman pemindai QRIS"
      onBack={() => router.push("/qris")}
    >
      <section className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-800">
          <CheckCircleIcon className="h-9 w-9" />
        </div>

        <h1 className="mt-3 text-xl font-bold text-gray-900 sm:text-2xl">
          Simulasi Berhasil
        </h1>

        <p className="mt-1 text-sm text-gray-700">
          Alur pemindaian QRIS selesai disimulasikan tanpa transaksi nyata.
        </p>
      </section>

      <div className="mt-4 space-y-4 pb-4">
        <SimulationSummaryCard title="Ringkasan Simulasi" showStatus />

        <div
          role="note"
          className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-center text-sm font-medium text-amber-950"
        >
          Ini hanya simulasi. Tidak ada pembayaran, transfer, atau pemindahan
          dana sungguhan.
        </div>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="min-h-[48px] w-full rounded-xl bg-orange-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Kembali ke Halaman Masuk
        </button>
      </div>
    </PrototypeLayout>
  );
}
