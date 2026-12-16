"use client";
import { useState } from "react";

const DOWNLOAD_LINKS = {
  macos: "#download-macos",
  windows: "#download-windows",
  linux: "#download-linux",
};

const FAQS = [
  {
    q: "Bagaimana cara menyalakan daemon RemoteIn di Linux bila statusnya mati?",
    a: "Buka terminal lalu jalankan perintah `remotein status` untuk mengecek. Jika muncul pesan `remotein: daemon is not running.`, ketik `remotein up` untuk menyalakan daemon dan cek kembali ID, IP, P2P Port (24800), serta SSH Port (22).",
  },
  {
    q: "Apakah koneksi masuk bisa ditolak jika saya tidak mengenalnya?",
    a: "Bisa. Saat perangkat lain mengirim permintaan koneksi, komputer tujuan akan memunculkan dialog Pairing Request (`Allow this device to connect?`) dengan tombol Yes dan No. Anda juga dianjurkan mengatur password perangkat.",
  },
  {
    q: "Mengapa muncul dialog SHA256 fingerprint saat pertama kali membuka Remote Terminal?",
    a: "Itu adalah verifikasi keamanan SSH pada koneksi pertama ke host tujuan. Pastikan nilai SHA256 fingerprint sesuai melalui kanal tepercaya sebelum menekan Yes.",
  },
  {
    q: "Bagaimana cara memindahkan file dan memastikan unggahan selesai?",
    a: "Pada tab File Transfer, tarik (drag-and-drop) file dari Local Files langsung ke folder Remote Files atau gunakan tombol Send File / Send Folder. Pantau progress bar di bagian bawah hingga muncul status `Uploading complete` beserta ukuran berkas.",
  },
];

export default function RemoteInLandingPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"desktop" | "terminal" | "files">("desktop");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedOs, setSelectedOs] = useState<"macos" | "windows" | "linux">("macos");

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
              R<span className="text-blue-400">I</span>
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Remote<span className="text-blue-600">In</span>
            </span>
            <span className="hidden rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 sm:inline-block">
              v0.1.0
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#fitur" className="transition hover:text-slate-900">
              Fitur
            </a>
            <a href="#cara-kerja" className="transition hover:text-slate-900">
              Cara Kerja
            </a>
            <a href="#remote-terminal" className="transition hover:text-slate-900">
              Remote Terminal
            </a>
            <a href="#transfer-file" className="transition hover:text-slate-900">
              Transfer File
            </a>
            <a href="#faq" className="transition hover:text-slate-900">
              FAQ
            </a>
          </nav>

          <a
            href="#unduh"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Unduh v0.1.0
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Remote Desktop · SSH Terminal · File Transfer
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Ruang kerja Anda,{" "}
            <span className="text-blue-600">terhubung dari mana saja.</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Hubungkan ke komputer remote secara aman dan kelola pekerjaan dari
            mana saja. Akses remote yang simpel, cepat, dan andal lintas
            platform—lengkap dengan kontrol layar, SSH terminal, CLI daemon, dan
            transfer file drag-and-drop.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#unduh"
              className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto"
            >
              Unduh RemoteIn v0.1.0
            </a>
            <a
              href="#cara-kerja"
              className="w-full rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
            >
              Lihat Cara Kerja
            </a>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Lindungi perangkat Anda dengan pengaturan password, persetujuan{" "}
            <span className="font-medium text-slate-700">Pairing Request</span>,
            dan verifikasi{" "}
            <span className="font-medium text-slate-700">SHA256 fingerprint</span>.
          </p>
        </div>

        {/* MOCKUP TAMPILAN AWAL APLIKASI (3 KARTU UTAMA REMOTEIN) */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-300/90 bg-[#F4F6F9] shadow-xl">
          {/* Window Top Bar */}
          <div className="flex items-center justify-between bg-[#2B2D30] px-4 py-2.5 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-2 font-medium text-slate-200">RemoteIn</span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Secure Remote Access · v0.1.0
            </span>
          </div>

          {/* App Header */}
          <div className="px-5 pt-6 sm:px-8">
            <div className="text-center text-2xl font-extrabold tracking-tight text-slate-900">
              Remote<span className="text-blue-600">In</span>
            </div>
            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Your workspace, remotely connected.
                </h2>
                <p className="text-xs text-slate-500">
                  Securely connect to remote computers and manage your work from anywhere.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Online — Ready for incoming connections
              </span>
            </div>

            {/* 3 Cards Matching RemoteIn UI */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Card 1: This Computer (Blue Top Border) */}
              <div className="rounded-xl border border-slate-200 border-t-4 border-t-blue-600 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900">This Computer</h3>
                <p className="mt-2 text-xs text-slate-500">
                  Your Public Device ID to allow incoming connections:
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <code className="flex-1 rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-sm font-semibold text-slate-800">
                    011 138 609
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy("011 138 609", "id")}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    {copiedKey === "id" ? "Copied" : "Copy ID"}
                  </button>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  Your IP Address (LAN / Tailscale):
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <code className="flex-1 truncate rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800">
                    192.168.244.59, 100.116.123.62
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy("192.168.244.59", "ip")}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    {copiedKey === "ip" ? "Copied" : "Copy IP"}
                  </button>
                </div>
              </div>

              {/* Card 2: Remote Desktop (Red Top Border) */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-[#DC2626] bg-white p-4 shadow-sm">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Remote Desktop</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Connect to macOS &amp; Windows for screen, clipboard &amp; files:
                  </p>
                  <label className="mt-3 block text-xs font-medium text-slate-600">
                    Partner Public Device ID:
                  </label>
                  <div className="mt-1.5 rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-sm text-slate-500">
                    310 248 844
                  </div>
                </div>
                <a
                  href="#cara-kerja"
                  className="mt-4 block rounded-md bg-[#DC2626] py-2 text-center text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  Connect to Desktop
                </a>
              </div>

              {/* Card 3: Remote Terminal (Orange Top Border) */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-[#D97706] bg-white p-4 shadow-sm">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Remote Terminal</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Connect to Linux via SSH for shell &amp; file transfer:
                  </p>
                  <div className="mt-2.5 space-y-2 font-mono text-xs">
                    <div className="rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-700">
                      100.106.49.117
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2 rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-700">
                        mosiast
                      </div>
                      <div className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-slate-500">
                        Port (22)
                      </div>
                    </div>
                  </div>
                </div>
                <a
                  href="#remote-terminal"
                  className="mt-4 block rounded-md bg-[#D97706] py-2 text-center text-xs font-semibold text-white transition hover:bg-amber-700"
                >
                  Launch Terminal
                </a>
              </div>
            </div>

            {/* Recent Sessions Bar */}
            <div className="my-5 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800">Recent sessions</span>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
                  <span className="rounded bg-slate-100 px-2 py-0.5">
                    310 248 844 · 192.168.244.59
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">
                    767 458 201 · 100.106.49.117
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FITUR UTAMA */}
      <section id="fitur" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Satu aplikasi untuk remote layar, terminal SSH, dan kirim file
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Semua kebutuhan akses jarak jauh dirancang dalam satu antarmuka yang
              ringan, terstruktur, dan siap dipakai di jaringan lokal maupun Tailscale.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                badge: "macOS & Windows",
                color: "bg-red-50 text-red-700 border-red-200",
                title: "Remote Desktop Lintas Platform",
                desc: "Kendalikan komputer macOS maupun Windows menggunakan Partner Public Device ID, lengkap dengan sinkronisasi clipboard dan akses file.",
              },
              {
                badge: "Linux SSH",
                color: "bg-amber-50 text-amber-700 border-amber-200",
                title: "Remote Terminal Terintegrasi",
                desc: "Hubungkan ke mesin Linux via SSH menggunakan IP address atau hostname, username, port (22), dan password langsung dari aplikasi.",
              },
              {
                badge: "CLI Daemon",
                color: "bg-slate-100 text-slate-800 border-slate-300",
                title: "Kontrol Layanan via remotein CLI",
                desc: "Jalankan dan pantau daemon latar belakang lewat `remotein up` dan `remotein status` lengkap dengan PID, ID, IP, P2P Port (24800), dan SSH Port.",
              },
              {
                badge: "Drag & Drop",
                color: "bg-blue-50 text-blue-700 border-blue-200",
                title: "Transfer File & Folder Dua Arah",
                desc: "Tarik berkas langsung dari Local Files ke folder tujuan di Remote Files, atau gunakan tombol Send File & Send Folder dengan progress bar.",
              },
              {
                badge: "ID · LAN · Tailscale",
                color: "bg-emerald-50 text-emerald-700 border-emerald-200",
                title: "Konektivitas Fleksibel & LanDirect",
                desc: "Salin Public Device ID atau IP Address (LAN / Tailscale) dalam satu klik, mendukung koneksi langsung (LanDirect) serta riwayat Recent sessions.",
              },
              {
                badge: "Keamanan Terkontrol",
                color: "bg-indigo-50 text-indigo-700 border-indigo-200",
                title: "Pairing Request & SHA256 Fingerprint",
                desc: "Komputer tujuan harus menyetujui Pairing Request sebelum sesi terbuka, dan koneksi SSH pertama menampilkan SHA256 fingerprint host.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.color}`}
                >
                  {item.badge}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ALUR CARA KERJA & PAIRING */}
      <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Terhubung dalam hitungan detik, tetap di bawah persetujuan Anda
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Alur koneksi yang transparan memastikan tidak ada akses masuk tanpa izin
            dari pemilik perangkat.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
          {[
            {
              step: "01",
              title: "Salin ID atau IP Tujuan",
              desc: "Pastikan status Online — Ready for incoming connections, lalu salin Public Device ID atau IP (LAN / Tailscale).",
            },
            {
              step: "02",
              title: "Kirim Permintaan Koneksi",
              desc: "Masukkan ID tujuan dan klik Connect to Desktop, atau isi kredensial SSH lalu klik Launch Terminal.",
            },
            {
              step: "03",
              title: "Konfirmasi di Sisi Penerima",
              desc: "Perangkat remote menampilkan dialog Pairing Request (Yes / No) atau verifikasi SHA256 fingerprint untuk SSH.",
            },
            {
              step: "04",
              title: "Mulai Sesi & Kelola File",
              desc: "Setelah Connected, jalankan Remote Desktop Session, buka Remote Terminal, transfer file, atau klik Disconnect saat selesai.",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="font-mono text-xs font-bold text-blue-600">
                LANGKAH {s.step}
              </span>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Preview Switcher */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Pratinjau Alur Sesi RemoteIn
              </h3>
              <p className="text-xs text-slate-500">
                Pilih tab untuk melihat mekanisme Pairing, SSH Terminal, dan File Transfer
              </p>
            </div>
            <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab("desktop")}
                className={`rounded-md px-3 py-1.5 transition ${
                  activeTab === "desktop"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                1. Pairing &amp; Desktop
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("terminal")}
                className={`rounded-md px-3 py-1.5 transition ${
                  activeTab === "terminal"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                2. SSH &amp; CLI Daemon
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("files")}
                className={`rounded-md px-3 py-1.5 transition ${
                  activeTab === "files"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                3. Transfer File
              </button>
            </div>
          </div>

          {activeTab === "desktop" && (
            <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <span className="rounded bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                  Pairing Request Terkontrol
                </span>
                <h4 className="text-lg font-bold text-slate-900">
                  Persetujuan eksplisit di komputer tujuan
                </h4>
                <p className="text-sm leading-relaxed text-slate-600">
                  Ketika perangkat pengontrol menekan{" "}
                  <span className="font-semibold">Connect to Desktop</span>,
                  komputer tujuan memunculkan jendela{" "}
                  <span className="font-semibold">Pairing Request</span>. Setelah
                  disetujui, status berubah menjadi{" "}
                  <span className="font-mono text-xs font-semibold text-emerald-700">
                    Connected (LanDirect)
                  </span>{" "}
                  dengan tombol{" "}
                  <span className="font-semibold">
                    Start Remote Desktop Session
                  </span>
                  , tab <span className="font-semibold">File Transfer</span>, dan{" "}
                  <span className="font-semibold">Clipboard</span>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-300 bg-[#1E2229] p-4 text-white shadow-md">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2 text-xs text-slate-300">
                  <span>Pairing Request</span>
                  <span>×</span>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold">
                    ?
                  </div>
                  <p className="text-sm text-slate-200">
                    RemoteIn Desktop wants to pair with this computer. Allow
                    this device to connect?
                  </p>
                </div>
                <div className="mt-5 flex justify-end gap-2 text-xs font-semibold">
                  <span className="rounded border border-slate-500 bg-slate-700 px-4 py-1.5 text-white">
                    Yes
                  </span>
                  <span className="rounded border border-slate-600 bg-slate-800 px-4 py-1.5 text-slate-300">
                    No
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "terminal" && (
            <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <span className="rounded bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  CLI Daemon + SSH Fingerprint
                </span>
                <h4 className="text-lg font-bold text-slate-900">
                  Cek daemon di server &amp; buka shell SSH dengan aman
                </h4>
                <p className="text-sm leading-relaxed text-slate-600">
                  Jalankan <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">remotein up</code> dan{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">remotein status</code> di mesin
                  Linux untuk memantau PID, ID, IP, P2P Port (24800), dan SSH
                  Port (22). Saat pertama terhubung dari aplikasi, verifikasi{" "}
                  <span className="font-semibold">SHA256 fingerprint</span>{" "}
                  sebelum masuk ke sesi terminal interaktif.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-[#18181B] p-4 font-mono text-xs leading-relaxed text-slate-200 shadow-md">
                <div className="text-emerald-400">
                  mosiast@Mosiast:~$ <span className="text-white">remotein status</span>
                </div>
                <div className="text-slate-400">RemoteIn logging initialized.</div>
                <div>RemoteIn Daemon — running (PID 7857)</div>
                <div className="mt-1 text-slate-300">
                  <div>  ID         : 767 458 201</div>
                  <div>  IP Address : 10.41.20.108</div>
                  <div>  P2P Port   : 24800</div>
                  <div>  SSH Port   : 22</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "files" && (
            <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <span className="rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  Dual-Pane File Explorer
                </span>
                <h4 className="text-lg font-bold text-slate-900">
                  Drag-and-drop file atau kirim satu folder sekaligus
                </h4>
                <p className="text-sm leading-relaxed text-slate-600">
                  Panel kiri menampilkan{" "}
                  <span className="font-semibold">Local Files</span> dan panel
                  kanan menampilkan{" "}
                  <span className="font-semibold">Remote Files</span> lengkap
                  dengan tombol <span className="font-semibold">Up</span>,{" "}
                  <span className="font-semibold">Refresh</span>,{" "}
                  <span className="font-semibold">Send File</span>, dan{" "}
                  <span className="font-semibold">Send Folder</span>. Pantau
                  status unggahan hingga selesai di bilah bawah.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="font-bold text-slate-800">Local Files (Home)</div>
                    <div className="mt-2 rounded bg-blue-50 px-2 py-1 font-medium text-blue-700">
                      📄 AKREDITASI-UNAS-UNGGUL-2023.pdf
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed border-blue-400 bg-blue-50/40 p-3">
                    <div className="font-bold text-slate-800">Remote: Documents</div>
                    <div className="mt-2 text-emerald-700">
                      ✓ AKREDITASI-UNAS-UNGGUL-2023.pdf (115 KB)
                    </div>
                  </div>
                </div>
                <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span>Uploading complete: AKREDITASI-UNAS-UNGGUL-2023.pdf</span>
                    <span>115 KB / 115 KB</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-full bg-blue-600" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. SECTION REMOTE TERMINAL & TRANSFER FILE HIGHLIGHTS */}
      <section
        id="remote-terminal"
        className="border-y border-slate-200 bg-white py-16"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2">
          {/* Remote Terminal */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              Remote Terminal &amp; CLI Daemon
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              Kendali penuh atas server &amp; mesin Linux
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Kelola background service lewat CLI dan buka sesi terminal interaktif
              dengan tombol utilitas <span className="font-semibold">Clear</span>{" "}
              serta <span className="font-semibold">Copy All</span>.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>
                  <code className="font-mono text-xs font-semibold">remotein up</code> — Menyalakan daemon RemoteIn dengan logging otomatis.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>
                  <code className="font-mono text-xs font-semibold">remotein status</code> — Menampilkan status running/stopped, PID, ID perangkat, IP, P2P Port (24800), dan SSH Port (22).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>
                  Konfirmasi <span className="font-semibold">SHA256 fingerprint</span> saat koneksi SSH pertama kali untuk mencegah penyadapan koneksi.
                </span>
              </li>
            </ul>
          </div>

          {/* Transfer File */}
          <div
            id="transfer-file"
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
          >
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
              File Transfer Dua Arah
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              Kirim file &amp; folder dengan status progres jelas
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Tidak perlu aplikasi terpisah untuk bertukar dokumen atau aset kerja
              antar perangkat selama sesi remote berlangsung.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>
                  <span className="font-semibold">Drag-and-drop langsung</span> dari panel Local Files ke direktori Remote Files tujuan.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>
                  Tombol cepat <span className="font-semibold">Send File</span>,{" "}
                  <span className="font-semibold">Send Folder</span>,{" "}
                  <span className="font-semibold">Up</span>, dan{" "}
                  <span className="font-semibold">Refresh</span> dengan detail ukuran dan tanggal modifikasi.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>
                  Indikator progres real-time lengkap dengan notifikasi{" "}
                  <code className="font-mono text-xs">Uploading complete</code>.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. SECTION UNDUH APLIKASI */}
      <section id="unduh" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
              Rilis Terbaru · v0.1.0
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Unduh RemoteIn untuk perangkat Anda
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Pasang di perangkat yang Anda gunakan untuk mengontrol maupun
              komputer yang akan diremote.
            </p>

            {/* OS Selector Tabs */}
            <div className="mt-6 inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              {(["macos", "windows", "linux"] as const).map((os) => (
                <button
                  key={os}
                  type="button"
                  onClick={() => setSelectedOs(os)}
                  className={`rounded-lg px-4 py-2 capitalize transition ${
                    selectedOs === os
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {os === "macos" ? "macOS" : os === "windows" ? "Windows" : "Linux"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* macOS */}
            <div
              className={`rounded-xl border p-5 transition ${
                selectedOs === "macos"
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600"
                  : "border-slate-200 bg-[#F8FAFC]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">macOS</h3>
                <span className="font-mono text-xs text-slate-500">Apple Silicon &amp; Intel</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Mendukung Remote Desktop ke macOS/Windows, Remote Terminal SSH,
                Clipboard, dan File Transfer.
              </p>
              <a
                href={DOWNLOAD_LINKS.macos}
                className="mt-4 block rounded-lg bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Download untuk macOS (.dmg)
              </a>
            </div>

            {/* Windows */}
            <div
              className={`rounded-xl border p-5 transition ${
                selectedOs === "windows"
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600"
                  : "border-slate-200 bg-[#F8FAFC]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Windows</h3>
                <span className="font-mono text-xs text-slate-500">Windows 10 / 11</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Terima atau mulai sesi Remote Desktop, konfirmasi Pairing Request,
                dan kirim file antar komputer.
              </p>
              <a
                href={DOWNLOAD_LINKS.windows}
                className="mt-4 block rounded-lg bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Download untuk Windows (.exe)
              </a>
            </div>

            {/* Linux */}
            <div
              className={`rounded-xl border p-5 transition ${
                selectedOs === "linux"
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600"
                  : "border-slate-200 bg-[#F8FAFC]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Linux</h3>
                <span className="font-mono text-xs text-slate-500">GUI + CLI Daemon</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Dilengkapi perintah CLI <code className="font-mono">remotein up</code> &amp;{" "}
                <code className="font-mono">remotein status</code> untuk akses SSH &amp; transfer file.
              </p>
              <a
                href={DOWNLOAD_LINKS.linux}
                className="mt-4 block rounded-lg bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Download untuk Linux (.deb / .tar.gz)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <span className="ml-4 font-mono text-base text-slate-500">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200 px-5 py-3.5 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-slate-200 bg-[#F4F6F9] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>© 2026 RemoteIn. All rights reserved.</span>
          <span className="font-mono">Secure Remote Access · v0.1.0</span>
        </div>
      </footer>
    </div>
  );
}
