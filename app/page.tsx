"use client";

import React, { useState } from "react";

const DOWNLOADS = [
  {
    id: "windows",
    os: "Windows",
    spec: "Windows 10 / 11",
    buttonLabel: "Unduh .exe",
    href: "https://github.com/ggiaa/remote-in/releases/download/v0.1.0/RemoteIn-Setup-0.1.0.exe",
    status: "ready" as const,
    cardBg: "from-rose-50/80 via-white to-white",
    borderActive: "border-rose-600 ring-2 ring-rose-600/15",
    borderIdle: "border-rose-200/80 hover:border-rose-400",
    specStyle: "bg-rose-100/80 text-rose-700",
    btnStyle: "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20",
  },
  {
    id: "macos",
    os: "macOS",
    spec: "Apple Silicon & Intel",
    buttonLabel: "Dalam Tahap Pengembangan",
    href: "#download-macos",
    status: "ongoing" as const,
    cardBg: "from-blue-50/70 via-white to-white",
    borderActive: "border-blue-600 ring-2 ring-blue-600/15",
    borderIdle: "border-blue-200/80 hover:border-blue-400",
    specStyle: "bg-blue-100/80 text-blue-700",
    btnStyle: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20",
  },
  {
    id: "linux",
    os: "Linux",
    spec: "GUI & CLI Daemon",
    buttonLabel: "Dalam Tahap Pengembangan",
    href: "#download-linux",
    status: "ongoing" as const,
    cardBg: "from-amber-50/70 via-white to-white",
    borderActive: "border-amber-600 ring-2 ring-amber-600/15",
    borderIdle: "border-amber-200/80 hover:border-amber-400",
    specStyle: "bg-amber-100/80 text-amber-800",
    btnStyle: "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20",
  },
];

const FEATURES = [
  {
    tag: "Remote Desktop",
    title: "Kontrol layar",
    desc: "Terhubung lewat Partner Public Device ID untuk akses layar, clipboard, dan file.",
    accentBar: "bg-rose-500",
    tagStyle: "bg-rose-50 text-rose-700 border-rose-200",
    cardHover: "hover:border-rose-200 hover:bg-rose-50/20",
  },
  {
    tag: "Remote Terminal",
    title: "Shell SSH langsung dari aplikasi",
    desc: "Masuk ke Linux memakai IP/hostname, username, port dan password dengan verifikasi SHA256 fingerprint.",
    accentBar: "bg-amber-500",
    tagStyle: "bg-amber-50 text-amber-800 border-amber-200",
    cardHover: "hover:border-amber-200 hover:bg-amber-50/20",
  },
  {
    tag: "CLI Daemon",
    title: "Kelola layanan lewat remotein",
    desc: (<>Cek status dan nyalakan daemon dengan <span className="font-mono bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">remotein status</span> serta <span className="font-mono bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">remotein up</span>.</>),
    accentBar: "bg-orange-500",
    tagStyle: "bg-orange-50 text-orange-800 border-orange-200",
    cardHover: "hover:border-orange-200 hover:bg-orange-50/20",
  },
  {
    tag: "Transfer File",
    title: "Drag-and-drop & kirim folder",
    desc: "Pindahkan berkas antar Local Files dan Remote Files lewat drag-and-drop atau tombol Send File / Send Folder.",
    accentBar: "bg-blue-600",
    tagStyle: "bg-blue-50 text-blue-700 border-blue-200",
    cardHover: "hover:border-blue-200 hover:bg-blue-50/20",
  },
  {
    tag: "Konektivitas",
    title: "Device ID, LAN & Tailscale",
    desc: "Salin ID atau IP dalam satu klik, dukung koneksi langsung (LanDirect), dan akses ulang dari Recent sessions.",
    accentBar: "bg-emerald-500",
    tagStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cardHover: "hover:border-emerald-200 hover:bg-emerald-50/20",
  },
  {
    tag: "Keamanan",
    title: "Pairing Request terkendali",
    desc: "Setiap permintaan masuk menampilkan konfirmasi Yes / No di sisi penerima sebelum sesi dibuka.",
    accentBar: "bg-indigo-500",
    tagStyle: "bg-indigo-50 text-indigo-700 border-indigo-200",
    cardHover: "hover:border-indigo-200 hover:bg-indigo-50/20",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Salin ID atau IP",
    desc: "Pastikan status Online — Ready for incoming connections atau daemon aktif, lalu salin Public Device ID atau IP.",
    badgeStyle: "bg-blue-100 text-blue-700",
    borderHover: "hover:border-blue-300",
  },
  {
    num: "02",
    title: "Mulai Koneksi",
    desc: "Klik Connect to Desktop dengan ID tujuan, atau isi kredensial SSH lalu pilih Launch Terminal.",
    badgeStyle: "bg-rose-100 text-rose-700",
    borderHover: "hover:border-rose-300",
  },
  {
    num: "03",
    title: "Setujui Akses",
    desc: "Konfirmasi dialog Pairing Request (Yes / No) atau periksa SHA256 fingerprint host SSH pertama kali.",
    badgeStyle: "bg-amber-100 text-amber-800",
    borderHover: "hover:border-amber-300",
  },
  {
    num: "04",
    title: "Bekerja & Kirim File",
    desc: "Gunakan sesi desktop, buka Start Remote Terminal, atau pindahkan file dengan progress bar hingga selesai.",
    badgeStyle: "bg-emerald-100 text-emerald-700",
    borderHover: "hover:border-emerald-300",
  },
];

const FAQS = [
  {
    q: "Bagaimana cara menyalakan daemon RemoteIn jika tidak berjalan?",
    a: (
      <>
        Jalankan <strong className="font-semibold text-slate-900">remotein status</strong> di terminal.
        Jika tampil{" "}
        <strong className="font-semibold text-slate-900">
          remotein: daemon is not running.
        </strong>
        , ketik <strong className="font-semibold text-slate-900">remotein up</strong> untuk
        menyalakan daemon.
      </>
    ),
  },
  {
    q: "Apakah koneksi masuk bisa ditolak?",
    a: (
      <>
        Ya. Saat ada permintaan masuk, komputer tujuan menampilkan jendela{" "}
        <strong className="font-semibold text-slate-900">
          Pairing Request
        </strong>{" "}
        agar Anda bisa memilih{" "}
        <strong className="font-semibold text-slate-900">Yes</strong> atau{" "}
        <strong className="font-semibold text-slate-900">No</strong>.
      </>
    ),
  },
  {
    q: "Bagaimana cara mengetahui file sudah terkirim?",
    a: (
      <>
        Perhatikan progress bar di bagian bawah tab File Transfer hingga muncul
        status <span className="font-semibold">Uploading complete</span>.
      </>
    ),
  },
];

export default function MinimalRemoteInLanding() {
  const [copied, setCopied] = useState<"id" | "ip" | null>(null);
  const [preview, setPreview] = useState<"desktop" | "terminal" | "files">("desktop");
  const [selectedOs, setSelectedOs] = useState<string>("windows");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copyText = (value: string, type: "id" | "ip") => {
    navigator.clipboard?.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-slate-900 antialiased selection:bg-blue-600 selection:text-white">

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-base font-bold tracking-tight">
            <span className="h-2.5 w-2.5 rounded-full bg-linear-to-tr from-blue-600 to-cyan-400" />
              <span className="text-2xl">Remote<span className="text-blue-600">In</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#fitur" className="transition hover:text-blue-600">Fitur</a>
            <a href="#alur" className="transition hover:text-blue-600">Cara Kerja</a>
            <a href="#unduh" className="transition hover:text-blue-600">Unduh</a>
            <a href="#faq" className="transition hover:text-blue-600">FAQ</a>
          </nav>

          <a href="#unduh" className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700">
            Unduh Aplikasi
          </a>
        </div>
      </header>

      <main>

        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/45 via-indigo-200/35 to-amber-200/35 blur-3xl" />

          <div className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 font-mono text-xs font-medium uppercase tracking-widest text-blue-700">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                Remote Desktop <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> SSH Terminal <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> File Transfer
              </p>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Ruang kerja Anda,{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                  terhubung dari mana saja.
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Hubungkan ke komputer remote secara aman dan kelola pekerjaan dari
                mana saja. Akses remote yang simpel, cepat, dan andal lintas
                platform dengan alur persetujuan yang jelas.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#unduh" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700">
                  Unduh v0.1.0
                </a>
                <a href="#alur" className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700">
                  Pelajari alurnya
                </a>
              </div>
            </div>

            <div className="mt-14 rounded-2xl border border-slate-200/90 bg-white shadow-sm">
              <img
                src="/RemoteInUI.png"
                alt="Tampilan awal aplikasi RemoteIn"
                className="h-auto w-full rounded-xl border border-slate-200 object-cover"
              />
            </div>
          </div>
        </section>

        {/* FITUR */}
        <section id="fitur" className="border-t border-slate-200/80 bg-white py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Fitur Utama
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Dirancang ringkas untuk kebutuhan kerja harian
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className={`relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-5 transition ${f.cardHover}`}
                >
                  <span className={`absolute inset-x-0 top-0 h-1 ${f.accentBar}`} />
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${f.tagStyle}`}
                  >
                    {f.tag}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-slate-950">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CARA KERJA & DETAIL 3 BAGIAN */}
        <section id="alur" className="border-t border-slate-200/80 bg-[#F6F8FC] py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Alur &amp; Keamanan
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Empat langkah koneksi yang jelas
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div
                  key={s.num}
                  className={`rounded-xl border border-slate-200/90 bg-white p-5 transition ${s.borderHover}`}
                >
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${s.badgeStyle}`}
                  >
                    {s.num}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-slate-950">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Fokus 3 Fitur Utama */}
            <div className="mt-12 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      key: "desktop",
                      label: "Fitur Remote & Pairing",
                      active: "bg-rose-600 text-white shadow-xs",
                    },
                    {
                      key: "terminal",
                      label: "Remote Terminal & CLI",
                      active: "bg-amber-600 text-white shadow-xs",
                    },
                    {
                      key: "files",
                      label: "Transfer File",
                      active: "bg-blue-600 text-white shadow-xs",
                    },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() =>
                        setPreview(tab.key as "desktop" | "terminal" | "files")
                      }
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        preview === tab.key
                          ? tab.active
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {preview === "desktop" && (
                <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      Persetujuan Pairing Request sebelum sesi aktif
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Saat koneksi diminta, komputer tujuan menampilkan{" "}
                      <span className="font-semibold text-rose-700">
                        Pairing Request
                      </span>{" "}
                      (Yes / No). Setelah terhubung, sesi menampilkan status{" "}
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-xs text-emerald-700">
                        Connected (LanDirect)
                      </span>.
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-5">
                    <p className="font-mono text-xs font-semibold text-rose-700">
                      Pairing Request
                    </p>
                    <p className="mt-2 text-sm text-slate-800">
                      RemoteIn Desktop wants to pair with this computer. Allow
                      this device to connect?
                    </p>
                    <div className="mt-4 flex gap-2 text-xs font-semibold">
                      <span className="rounded-md bg-rose-600 px-3.5 py-1.5 text-white">
                        Yes
                      </span>
                      <span className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-slate-700">
                        No
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {preview === "terminal" && (
                <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      Kontrol daemon CLI &amp; verifikasi fingerprint SSH
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Gunakan{" "}
                      <code className="rounded bg-amber-50 px-1.5 py-0.5 font-mono text-xs text-amber-800">
                        remotein up
                      </code>{" "}
                      dan{" "}
                      <code className="rounded bg-amber-50 px-1.5 py-0.5 font-mono text-xs text-amber-800">
                        remotein status
                      </code>{" "}
                      untuk memeriksa daemon, PID, ID, IP, P2P Port,
                      dan SSH Port. Pada koneksi SSH pertama, konfirmasi{" "}
                      <span className="font-semibold text-amber-800">
                        SHA256 fingerprint
                      </span>.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-200">
                    <div className="text-amber-400">$ remotein status</div>
                    <div className="text-emerald-400">
                      RemoteIn Daemon — running (PID 7857)
                    </div>
                    <div className="mt-1 text-slate-400">
                      ID: <span className="text-cyan-300">767 458 201</span> · IP:{" "}
                      <span className="text-cyan-300">10.41.20.108</span> · SSH:{" "}
                      <span className="text-amber-300">22</span>
                    </div>
                  </div>
                </div>
              )}

              {preview === "files" && (
                <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      Pindahkan file &amp; folder dengan indikator progres
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Tarik file dari Local Files ke folder Remote Files atau
                      klik Send File / Send Folder. Progress bar akan menampilkan status transfer file
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-5 text-xs">
                    <div className="flex items-center justify-between font-medium text-slate-800">
                      <span className="truncate">
                        Uploading complete: AKREDITASI-UNAS-UNGGUL-2023.pdf
                      </span>
                      <span className="ml-2 shrink-0 font-mono font-semibold text-blue-700">
                        115 KB / 115 KB
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-blue-100">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* UNDUH */}
        <section id="unduh" className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Unduh · v0.1.0
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                Unduh RemoteIn v0.1.0
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Installer Windows sudah tersedia. Dukungan macOS dan Linux masih dalam tahap pengembangan.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {DOWNLOADS.map((item) => {
                const active = selectedOs === item.id;
                const isOngoing = item.status === "ongoing";

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedOs(item.id)}
                    className={`flex cursor-pointer flex-col justify-between rounded-xl border bg-gradient-to-b ${
                      item.cardBg
                    } p-6 transition ${
                      active ? item.borderActive : item.borderIdle
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-slate-950">
                          {item.os}
                        </h3>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${item.specStyle}`}
                        >
                          {item.spec}
                        </span>
                      </div>
                    </div>

                    {isOngoing ? (
                      <button
                        type="button"
                        disabled
                        onClick={(e) => e.stopPropagation()}
                        className="mt-6 block w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 py-2.5 text-center text-xs font-semibold text-slate-500"
                      >
                        {item.buttonLabel}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`mt-6 block rounded-lg py-2.5 text-center text-xs font-semibold shadow-sm transition ${item.btnStyle}`}
                      >
                        {item.buttonLabel}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-slate-200/80 bg-[#F6F8FC] py-20">
          <div className="mx-auto max-w-3xl px-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              Pertanyaan umum
            </h2>

            <div className="mt-8 divide-y divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white px-6">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-slate-950 transition hover:text-blue-600"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs ${
                          isOpen
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/80 bg-white py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-slate-500 sm:flex-row">
          <span>
            © 2026 <strong className="font-semibold text-slate-800">RemoteIn</strong>
          </span>
          <span className="font-mono text-blue-600">
            Secure Remote Access · v0.1.0
          </span>
        </div>
      </footer>
    </div>
  );
}