"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PrototypeLayout, QrIcon } from "../components/PrototypeLayout";

type PinFeedback =
  | {
      type: "error" | "info";
      message: string;
    }
  | null;

export default function Home() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [pinFeedback, setPinFeedback] = useState<PinFeedback>(null);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (pin.length !== 6) {
      setPinFeedback({
        type: "error",
        message: "Masukkan 6 digit angka untuk mencoba simulasi masuk.",
      });
      return;
    }

    setPinFeedback({
      type: "info",
      message:
        "Login ini hanya simulasi dan tidak memverifikasi akun nyata. Gunakan tombol Buka QRIS di atas untuk langsung mencoba pemindai.",
    });
  };

  return (
    <PrototypeLayout>
      <section className="text-center">
        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Selamat Datang Kembali
        </h1>
        <p className="mt-1 text-sm text-gray-700">
          Pilih Buka QRIS untuk membuka pemindai simulasi secara langsung.
        </p>
      </section>

      {/* Akses QRIS utama tanpa login */}
      <section
        aria-labelledby="quick-qris-title"
        className="mt-4 rounded-2xl border-2 border-sky-700 bg-sky-50/70 p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="quick-qris-title" className="text-sm font-bold text-sky-900">
            Akses Cepat QRIS
          </h2>
          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-sky-800">
            Tanpa perlu login
          </span>
        </div>

        <button
          type="button"
          onClick={() => router.push("/qris")}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-sky-700 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-sky-800 active:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          <QrIcon className="h-5 w-5" />
          <span>Buka QRIS</span>
        </button>

        <p className="mt-2 text-center text-xs font-medium text-gray-700">
          Tanpa perlu login atau memasukkan PIN.
        </p>
      </section>

      <div className="my-4 flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-600">
          atau lihat konteks form PIN
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Form PIN sebagai konteks visual */}
      <form
        onSubmit={handleLogin}
        noValidate
        className="mb-4 rounded-2xl border border-gray-200 bg-white p-4"
      >
        <label
          htmlFor="pin-input"
          className="block text-sm font-semibold text-gray-800"
        >
          PIN Simulasi (6 digit)
        </label>
        <p id="pin-help" className="mt-1 text-xs text-gray-600">
          Hanya konteks tampilan. Jangan masukkan PIN perbankan asli.
        </p>

        <input
          id="pin-input"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          value={pin}
          aria-describedby="pin-help"
          onChange={(e) => {
            setPin(e.target.value.replace(/\D/g, ""));
            if (pinFeedback) {
              setPinFeedback(null);
            }
          }}
          placeholder="● ● ● ● ● ●"
          className="mt-3 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-center text-xl tracking-[0.45em] text-gray-900 placeholder:text-gray-500 focus:border-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        />

        <button
          type="submit"
          className="mt-3 min-h-[48px] w-full rounded-xl bg-orange-700 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-800 active:bg-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Masuk (Simulasi)
        </button>

        <div aria-live="polite" className="mt-3">
          {pinFeedback ? (
            <p
              role={pinFeedback.type === "error" ? "alert" : "status"}
              className={
                pinFeedback.type === "error"
                  ? "rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                  : "rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-medium text-sky-900"
              }
            >
              {pinFeedback.message}
            </p>
          ) : null}
        </div>
      </form>
    </PrototypeLayout>
  );
}
