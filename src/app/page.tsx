
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [pin, setPin] = useState("");

  const handleLogin = () => {
    if (pin.length !== 6) {
      alert("Masukkan PIN 6 digit.");
      return;
    }

    alert("Login ini masih berupa simulasi.");
  };

  return (
    <main className="relative flex min-h-screen flex-col bg-white px-6 text-gray-900">

      {/* Bantuan */}
      <div className="flex justify-end pt-12">
        <button className="flex items-center gap-2 text-lg text-sky-600">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-sky-600 font-bold">
            ?
          </span>
          Bantuan
        </button>
      </div>

      {/* Logo SeaBank */}
      <div className="mt-14 flex justify-center">
        <div className="flex items-center gap-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-orange-600 text-5xl font-bold text-orange-600">
            S
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-orange-600">
            SeaBank
          </h1>
        </div>
      </div>

      {/* Sambutan */}
      <div className="mt-24 text-center">
        <h2 className="text-2xl font-semibold">
          Selamat Datang Kembali
        </h2>
      </div>

      {/* Input PIN */}
      <div className="mt-36 flex flex-col items-center">
        <p className="mb-5 text-xl text-gray-500">
          Masukkan PIN kamu
        </p>

        <input
          type="password"
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={(e) =>
            setPin(e.target.value.replace(/\D/g, ""))
          }
          placeholder="● ● ● ● ● ●"
          className="w-full max-w-xs border-b-2 border-gray-200 bg-transparent py-3 text-center text-2xl tracking-[0.5em] outline-none focus:border-sky-500"
        />

        <button
          onClick={handleLogin}
          className="mt-8 w-full max-w-xs rounded-xl bg-orange-600 py-3 font-semibold text-white"
        >
          Masuk
        </button>

        {/* Akses QRIS tanpa login */}
        <button
          onClick={() => router.push("/qris")}
          className="mt-8 flex w-full max-w-xs items-center justify-center gap-3 rounded-xl border-2 border-sky-600 py-4 font-semibold text-sky-600 hover:bg-sky-50"
        >
          <span className="text-2xl">▦</span>
          Buka QRIS
        </button>

        <p className="mt-3 text-center text-xs text-gray-400">
          Akses scanner QRIS tanpa perlu login.
        </p>
      </div>

      {/* Menu bawah */}
      <div className="mt-auto flex items-center justify-center gap-12 pb-12 pt-16">
        <button className="text-lg text-sky-600">
          Ganti Akun
        </button>

        <div className="h-8 w-px bg-gray-200" />

        <button className="text-lg text-sky-600">
          Lupa PIN?
        </button>
      </div>

    </main>
  );
}
