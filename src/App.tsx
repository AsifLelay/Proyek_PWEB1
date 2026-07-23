import { useState } from 'react'

// ── Types ──────────────────────────────────────────────────────────────────

type View = 'home' | 'lapor' | 'lacak' | 'sukses' | 'login' | 'admin' | 'walas'
type ReporterType = 'siswa' | 'guru' | 'staf' | ''
type ReportType = 'perundungan' | 'kerusakan' | ''
type Step = 1 | 2 | 3 | 4

// ── Mock data ──────────────────────────────────────────────────────────────

const MOCK_REPORTS = [
  { id: 'LPR-2026-07-00024', type: 'perundungan', reporter: 'Ahmad Rizki S.', kelas: 'XI RPL 2', status: 'Menunggu Verifikasi', urgency: 'Tinggi', date: '23 Jul 2026', judul: 'Pemalakan di kantin sekolah' },
  { id: 'LPR-2026-07-00023', type: 'kerusakan', reporter: 'Siti Nurhaliza', kelas: 'X TKJ 1', status: 'Sedang Ditangani', urgency: 'Sedang', date: '22 Jul 2026', judul: 'Proyektor kelas rusak tidak bisa menyala' },
  { id: 'LPR-2026-07-00022', type: 'perundungan', reporter: 'Budi Santoso', kelas: 'XII MM 1', status: 'Diverifikasi', urgency: 'Darurat', date: '21 Jul 2026', judul: 'Ancaman fisik oleh kelompok siswa senior' },
  { id: 'LPR-2026-07-00021', type: 'kerusakan', reporter: 'Dewi Rahayu', kelas: 'XI RPL 2', status: 'Selesai', urgency: 'Rendah', date: '20 Jul 2026', judul: 'Meja nomor 12 kaki patah' },
  { id: 'LPR-2026-07-00020', type: 'perundungan', reporter: 'Fadli Rahman', kelas: 'X AKL 1', status: 'Ditolak', urgency: 'Sedang', date: '19 Jul 2026', judul: 'Ejekan nama panggilan di media sosial' },
  { id: 'LPR-2026-07-00019', type: 'kerusakan', reporter: 'Rizka Amelia', kelas: 'XI RPL 2', status: 'Ditugaskan', urgency: 'Tinggi', date: '18 Jul 2026', judul: 'Lampu kelas padam total sejak tiga hari' },
  { id: 'LPR-2026-07-00018', type: 'perundungan', reporter: 'Wahyu Pradana', kelas: 'X TKJ 2', status: 'Menunggu Konfirmasi', urgency: 'Sedang', date: '17 Jul 2026', judul: 'Pengucilan teman satu kelompok' },
]

const KELAS_OPTIONS = ['X RPL 1', 'X RPL 2', 'X TKJ 1', 'X TKJ 2', 'X AKL 1', 'X AKL 2', 'XI RPL 1', 'XI RPL 2', 'XI TKJ 1', 'XI TKJ 2', 'XI MM 1', 'XII RPL 1', 'XII RPL 2', 'XII MM 1', 'XII TKJ 1']
const MAPEL_OPTIONS = ['Bahasa Indonesia', 'Bahasa Inggris', 'Matematika', 'Pendidikan Pancasila', 'Pendidikan Agama', 'Pemrograman Web', 'Basis Data', 'Informatika', 'Produktif RPL', 'PJOK', 'Lainnya']
const UNIT_OPTIONS = ['Tata Usaha', 'Perpustakaan', 'Laboratorium', 'Keamanan', 'Kebersihan', 'Sarana dan Prasarana', 'Kantin', 'Lainnya']
const LOKASI_OPTIONS = ['Ruang Kelas', 'Laboratorium RPL', 'Laboratorium TKJ', 'Perpustakaan', 'Kantin', 'Lapangan', 'Toilet', 'Ruang Guru', 'Lobi', 'Lainnya']

// ── Shared UI ──────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, string> = {
  'Menunggu Verifikasi': 'bg-amber-100 text-amber-800 border-amber-200',
  'Memerlukan Informasi Tambahan': 'bg-orange-100 text-orange-800 border-orange-200',
  'Diverifikasi': 'bg-blue-100 text-blue-800 border-blue-200',
  'Ditolak': 'bg-red-100 text-red-800 border-red-200',
  'Ditugaskan': 'bg-violet-100 text-violet-800 border-violet-200',
  'Sedang Ditangani': 'bg-cyan-100 text-cyan-800 border-cyan-200',
  'Menunggu Konfirmasi': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Dibuka Kembali': 'bg-orange-100 text-orange-800 border-orange-200',
  'Selesai': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Diarsipkan': 'bg-slate-100 text-slate-600 border-slate-200',
}

const URGENCY_STYLES: Record<string, string> = {
  'Rendah': 'text-emerald-700',
  'Sedang': 'text-amber-700',
  'Tinggi': 'text-orange-700',
  'Darurat': 'text-red-700 font-bold',
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_STYLES[status] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}>
      {status}
    </span>
  )
}

function FieldInput({ label, type = 'text', placeholder = '', required = false, value, onChange, hint }: {
  label: string; type?: string; placeholder?: string; required?: boolean
  value: string; onChange: (v: string) => void; hint?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
      />
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  )
}

function FieldSelect({ label, options, required = false, value, onChange }: {
  label: string; options: string[]; required?: boolean; value: string; onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition appearance-none cursor-pointer"
      >
        <option value="">— Pilih —</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  )
}

function FieldTextarea({ label, placeholder = '', required = false, value, onChange, rows = 4 }: {
  label: string; placeholder?: string; required?: boolean; value: string; onChange: (v: string) => void; rows?: number
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={rows}
        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition resize-none"
      />
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-slate-500 flex-shrink-0">{label}</span>
      <span className="text-slate-900 font-medium text-right">{value || '—'}</span>
    </div>
  )
}

// ── QR Code visual (deterministic pattern) ────────────────────────────────

const QR_PATTERN = [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,0,0,0,1,0,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,0,1,1,0,1,1]

function QRVisual({ size = 40 }: { size?: number }) {
  return (
    <div className="bg-white rounded-xl p-2.5 shadow-sm border border-slate-100" style={{ width: size, height: size }}>
      <div className="w-full h-full grid" style={{ gridTemplateColumns: 'repeat(7,1fr)', gap: '1.5px' }}>
        {QR_PATTERN.map((filled, i) => (
          <div key={i} className={`rounded-sm ${filled ? 'bg-slate-900' : 'bg-white'}`} />
        ))}
      </div>
    </div>
  )
}

// ── Logo Icon ──────────────────────────────────────────────────────────────

function LogoIcon({ size = 8, className = '' }: { size?: number; className?: string }) {
  return (
    <div className={`w-${size} h-${size} rounded-xl bg-teal-600 flex items-center justify-center flex-shrink-0 ${className}`}>
      <svg className={`w-${Math.round(size * 0.55)} h-${Math.round(size * 0.55)} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    </div>
  )
}

// ── Navbar ─────────────────────────────────────────────────────────────────

function Navbar({ view, setView, loggedIn, role, onLogout }: {
  view: View; setView: (v: View) => void; loggedIn: boolean; role: 'admin' | 'walas' | null; onLogout: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <button onClick={() => setView('home')} className="flex items-center gap-2.5">
          <LogoIcon size={8} />
          <span className="font-extrabold text-lg text-slate-900 tracking-tight">Laporin</span>
        </button>

        <div className="hidden md:flex items-center gap-0.5">
          {!loggedIn ? (
            <>
              <NavLink active={view === 'home'} onClick={() => setView('home')}>Beranda</NavLink>
              <NavLink active={view === 'lapor'} onClick={() => setView('lapor')}>Buat Laporan</NavLink>
              <NavLink active={view === 'lacak'} onClick={() => setView('lacak')}>Lacak Laporan</NavLink>
              <button onClick={() => setView('login')} className="ml-3 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition">
                Login Pengelola
              </button>
            </>
          ) : (
            <>
              {role === 'admin' && <NavLink active={view === 'admin'} onClick={() => setView('admin')}>Dashboard Admin</NavLink>}
              {role === 'walas' && <NavLink active={view === 'walas'} onClick={() => setView('walas')}>Dashboard Wali Kelas</NavLink>}
              <NavLink active={view === 'lapor'} onClick={() => setView('lapor')}>Form Laporan</NavLink>
              <button onClick={onLogout} className="ml-3 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium transition">
                Logout
              </button>
            </>
          )}
        </div>

        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition" onClick={() => setMobileOpen(o => !o)}>
          <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 flex flex-col gap-1">
          {[
            { label: 'Beranda', v: 'home' as View },
            { label: 'Buat Laporan', v: 'lapor' as View },
            { label: 'Lacak Laporan', v: 'lacak' as View },
          ].map(item => (
            <button key={item.v} onClick={() => { setView(item.v); setMobileOpen(false) }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition">
              {item.label}
            </button>
          ))}
          {!loggedIn
            ? <button onClick={() => { setView('login'); setMobileOpen(false) }} className="mt-2 w-full px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold">Login Pengelola</button>
            : <button onClick={() => { onLogout(); setMobileOpen(false) }} className="mt-2 w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium">Logout</button>}
        </div>
      )}
    </nav>
  )
}

function NavLink({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition ${active ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
      {children}
    </button>
  )
}

// ── Home Page ──────────────────────────────────────────────────────────────

function HomePage({ setView }: { setView: (v: View) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-600 text-white">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-7 border border-white/20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Aman · Mudah · Tanpa Login
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5 tracking-tight">
              Laporkan bullying<br />dan kerusakan<br /><span className="text-cyan-200">tanpa ribet.</span>
            </h1>
            <p className="text-teal-100 text-lg leading-relaxed mb-8 max-w-lg">
              Pindai QR Code, isi formulir empat langkah, dan kirim laporan dalam hitungan menit. Tidak perlu akun, tidak perlu login.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => setView('lapor')}
                className="px-7 py-3.5 rounded-2xl bg-white text-teal-800 font-bold text-base hover:bg-teal-50 transition shadow-xl shadow-teal-900/20">
                Buat Laporan Sekarang
              </button>
              <button onClick={() => setView('lacak')}
                className="px-7 py-3.5 rounded-2xl border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition">
                Lacak Laporan Saya →
              </button>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 p-8 flex flex-col items-center justify-center gap-5 shadow-2xl shadow-teal-900/30">
                <div className="w-48 h-48 rounded-2xl bg-white p-4 shadow-lg">
                  <div className="w-full h-full grid gap-1" style={{ gridTemplateColumns: 'repeat(7,1fr)' }}>
                    {QR_PATTERN.map((filled, i) => (
                      <div key={i} className={`rounded-sm ${filled ? 'bg-slate-900' : 'bg-white'}`} />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-semibold">Pindai untuk melapor</p>
                  <p className="text-white/50 text-xs mt-1 font-mono">laporin-sekolah.sch.id/lapor</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-3 -right-3 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                Tersedia di seluruh area
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">Cara melaporkan</h2>
          <p className="text-slate-500 text-base">Empat langkah mudah, langsung dari HP Anda</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { n: '01', emoji: '📷', title: 'Pindai QR Code', desc: 'Pindai QR Code yang terpasang di area sekolah menggunakan kamera HP.' },
            { n: '02', emoji: '📝', title: 'Isi Identitas', desc: 'Pilih jenis pelapor dan isi identitas Anda. Semua data dijaga kerahasiaannya.' },
            { n: '03', emoji: '📤', title: 'Kirim Laporan', desc: 'Isi detail kejadian dan kirim. Dapatkan nomor laporan dan kode akses.' },
            { n: '04', emoji: '🔍', title: 'Pantau Status', desc: 'Pantau perkembangan laporan menggunakan nomor dan kode akses kapan saja.' },
          ].map(item => (
            <div key={item.n} className="group p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-teal-100 transition">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-xs font-bold text-teal-500 tracking-widest">{item.n}</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Report types */}
      <section className="bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-6">
          <button onClick={() => setView('lapor')} className="group p-8 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg hover:shadow-xl hover:scale-[1.01] transition text-left">
            <div className="text-4xl mb-5">🛡️</div>
            <h3 className="text-xl font-extrabold mb-3">Laporan Perundungan</h3>
            <p className="text-orange-100 text-sm leading-relaxed mb-6">Laporkan bullying, intimidasi, pelecehan, pengucilan, atau ancaman yang terjadi di lingkungan sekolah.</p>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-orange-600 font-bold text-sm group-hover:bg-orange-50 transition">
              Buat Laporan Perundungan <span>→</span>
            </span>
          </button>

          <button onClick={() => setView('lapor')} className="group p-8 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.01] transition text-left">
            <div className="text-4xl mb-5">🔧</div>
            <h3 className="text-xl font-extrabold mb-3">Laporan Kerusakan</h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">Laporkan kerusakan meja, kursi, peralatan elektronik, proyektor, fasilitas umum, atau infrastruktur sekolah.</p>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-600 font-bold text-sm group-hover:bg-blue-50 transition">
              Buat Laporan Kerusakan <span>→</span>
            </span>
          </button>
        </div>
      </section>

      {/* Emergency */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 flex gap-4 items-start">
          <span className="text-2xl flex-shrink-0">⚠️</span>
          <div>
            <h4 className="font-bold text-red-800 mb-1">Situasi Darurat?</h4>
            <p className="text-sm text-red-700 leading-relaxed">Jika terdapat ancaman keselamatan langsung, segera hubungi guru, wali kelas, atau petugas sekolah. Jangan hanya menunggu laporan website diproses.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5 font-extrabold text-slate-900">
            <LogoIcon size={7} />
            Laporin
          </div>
          <div className="flex gap-6">
            {['Tentang', 'Panduan', 'Informasi Darurat', 'Kebijakan Privasi'].map(l => (
              <a key={l} href="#" className="hover:text-slate-800 transition">{l}</a>
            ))}
          </div>
          <span>© 2026 Laporin</span>
        </div>
      </footer>
    </div>
  )
}

// ── Multi-step Form ────────────────────────────────────────────────────────

function FormPage({ setView, onSubmit }: { setView: (v: View) => void; onSubmit: () => void }) {
  const [step, setStep] = useState<Step>(1)
  const [reporterType, setReporterType] = useState<ReporterType>('')
  const [name, setName] = useState('')
  const [kelas, setKelas] = useState('')
  const [absen, setAbsen] = useState('')
  const [mapel, setMapel] = useState('')
  const [unit, setUnit] = useState('')
  const [phone, setPhone] = useState('')
  const [reportType, setReportType] = useState<ReportType>('')
  const [judul, setJudul] = useState('')
  const [jenisBullying, setJenisBullying] = useState('')
  const [posisi, setPosisi] = useState('')
  const [namaKorban, setNamaKorban] = useState('')
  const [kelasKorban, setKelasKorban] = useState('')
  const [tanggal, setTanggal] = useState('')
  const [lokasi, setLokasi] = useState('')
  const [kronologi, setKronologi] = useState('')
  const [urgensi, setUrgensi] = useState('')
  const [namaBarang, setNamaBarang] = useState('')
  const [kategori, setKategori] = useState('')
  const [kondisi, setKondisi] = useState('')
  const [deskripsiKerusakan, setDeskripsiKerusakan] = useState('')
  const [prioritas, setPrioritas] = useState('')
  const [consent, setConsent] = useState(false)

  const STEPS = ['Identitas', 'Jenis Laporan', 'Detail', 'Konfirmasi']

  const canNext1 = !!reporterType && name.length >= 3 &&
    (reporterType === 'siswa' ? !!kelas : reporterType === 'guru' ? !!mapel : !!unit)
  const canNext2 = !!reportType
  const canNext3 = judul.length >= 5 && kronologi.length >= 20 && !!tanggal && !!urgensi &&
    (reportType === 'perundungan'
      ? !!namaKorban && !!kelasKorban && !!jenisBullying && !!posisi
      : !!namaBarang && !!kategori && !!kondisi && deskripsiKerusakan.length >= 20)

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center mb-3">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${
                i + 1 < step ? 'bg-teal-600 text-white' : i + 1 === step ? 'bg-teal-600 text-white ring-4 ring-teal-100' : 'bg-slate-100 text-slate-400'
              }`}>
                {i + 1 < step ? '✓' : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-all ${i + 1 < step ? 'bg-teal-500' : 'bg-slate-100'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          {STEPS.map((s, i) => (
            <span key={s} className={`text-xs font-semibold ${i + 1 === step ? 'text-teal-700' : 'text-slate-400'}`}>{s}</span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">

        {/* ── Step 1: Identity ── */}
        {step === 1 && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">Identitas Pelapor</h2>
              <p className="text-sm text-slate-500">Langkah 1 dari 4 · Data Anda dijaga kerahasiaannya</p>
            </div>

            <FieldSelect label="Jenis Pelapor" options={['Siswa', 'Guru', 'Staf']} required
              value={reporterType ? reporterType.charAt(0).toUpperCase() + reporterType.slice(1) : ''}
              onChange={v => setReporterType(v.toLowerCase() as ReporterType)} />
            <FieldInput label="Nama Lengkap" placeholder="Masukkan nama lengkap" required value={name} onChange={setName} />

            {reporterType === 'siswa' && <>
              <FieldSelect label="Kelas" options={KELAS_OPTIONS} required value={kelas} onChange={setKelas} />
              <FieldInput label="Nomor Absen" type="number" placeholder="Contoh: 18 (opsional)" value={absen} onChange={setAbsen} />
            </>}
            {reporterType === 'guru' && <FieldSelect label="Mata Pelajaran" options={MAPEL_OPTIONS} required value={mapel} onChange={setMapel} />}
            {reporterType === 'staf' && <FieldSelect label="Unit atau Bagian" options={UNIT_OPTIONS} required value={unit} onChange={setUnit} />}

            <FieldInput label="Nomor Kontak (Opsional)" type="tel" placeholder="08xxxxxxxxxx"
              value={phone} onChange={setPhone} hint="Dapat digunakan untuk pemberitahuan perkembangan laporan." />

            <button onClick={() => setStep(2)} disabled={!canNext1}
              className="mt-2 w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition disabled:opacity-40 disabled:cursor-not-allowed">
              Selanjutnya →
            </button>
          </div>
        )}

        {/* ── Step 2: Report type ── */}
        {step === 2 && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">Jenis Laporan</h2>
              <p className="text-sm text-slate-500">Langkah 2 dari 4 · Pilih jenis laporan yang ingin dibuat</p>
            </div>

            <div className="flex flex-col gap-4">
              <button onClick={() => setReportType('perundungan')}
                className={`p-5 rounded-2xl border-2 text-left transition ${reportType === 'perundungan' ? 'border-orange-400 bg-orange-50' : 'border-slate-200 hover:border-orange-200 hover:bg-orange-50/30'}`}>
                <div className="text-3xl mb-3">🛡️</div>
                <div className="font-bold text-slate-900 mb-1">Perundungan atau Bullying</div>
                <div className="text-sm text-slate-500 leading-relaxed">Intimidasi, pelecehan verbal/fisik, pengucilan, ancaman, atau perusakan barang pribadi</div>
                {reportType === 'perundungan' && <div className="mt-3 text-xs font-bold text-orange-600">✓ Dipilih</div>}
              </button>

              <button onClick={() => setReportType('kerusakan')}
                className={`p-5 rounded-2xl border-2 text-left transition ${reportType === 'kerusakan' ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-200 hover:bg-blue-50/30'}`}>
                <div className="text-3xl mb-3">🔧</div>
                <div className="font-bold text-slate-900 mb-1">Kerusakan Barang atau Fasilitas</div>
                <div className="text-sm text-slate-500 leading-relaxed">Meja, kursi, elektronik, proyektor, lampu, toilet, atau fasilitas sekolah lainnya</div>
                {reportType === 'kerusakan' && <div className="mt-3 text-xs font-bold text-blue-600">✓ Dipilih</div>}
              </button>
            </div>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition">← Kembali</button>
              <button onClick={() => setStep(3)} disabled={!canNext2}
                className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition disabled:opacity-40 disabled:cursor-not-allowed">
                Selanjutnya →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Details ── */}
        {step === 3 && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">
                Detail {reportType === 'perundungan' ? 'Perundungan' : 'Kerusakan'}
              </h2>
              <p className="text-sm text-slate-500">Langkah 3 dari 4 · Semakin detail, semakin cepat ditangani</p>
            </div>

            <FieldInput label="Judul Laporan" placeholder="Judul singkat kejadian" required value={judul} onChange={setJudul}
              hint="Minimal 5 karakter" />

            {reportType === 'perundungan' && <>
              <FieldSelect label="Jenis Perundungan" required value={jenisBullying} onChange={setJenisBullying}
                options={['Perundungan verbal', 'Perundungan fisik', 'Perundungan sosial', 'Perundungan digital', 'Ancaman', 'Pengucilan', 'Pemaksaan', 'Pelecehan', 'Perusakan barang pribadi', 'Lainnya']} />
              <FieldSelect label="Posisi Anda dalam Kejadian" required value={posisi} onChange={setPosisi}
                options={['Saya adalah korban', 'Saya melihat kejadian', 'Saya menerima informasi dari korban', 'Saya adalah guru atau staf yang mengetahui kejadian', 'Lainnya']} />
              <div className="grid grid-cols-2 gap-4">
                <FieldInput label="Nama Korban" placeholder="Nama korban" required value={namaKorban} onChange={setNamaKorban} />
                <FieldSelect label="Kelas Korban" options={KELAS_OPTIONS} required value={kelasKorban} onChange={setKelasKorban} />
              </div>
            </>}

            {reportType === 'kerusakan' && <>
              <FieldInput label="Nama Barang atau Fasilitas" placeholder="Contoh: Proyektor ruang XI RPL 2" required value={namaBarang} onChange={setNamaBarang} />
              <div className="grid grid-cols-2 gap-4">
                <FieldSelect label="Kategori Barang" required value={kategori} onChange={setKategori}
                  options={['Meja dan kursi', 'Peralatan kelas', 'Peralatan elektronik', 'Komputer', 'Proyektor', 'Peralatan laboratorium', 'Peralatan olahraga', 'Pintu dan jendela', 'Lampu dan listrik', 'Jaringan internet', 'Toilet', 'Fasilitas umum', 'Lainnya']} />
                <FieldSelect label="Kondisi Barang" required value={kondisi} onChange={setKondisi}
                  options={['Rusak ringan', 'Rusak sedang', 'Rusak berat', 'Tidak dapat digunakan', 'Berbahaya']} />
              </div>
              <FieldTextarea label="Deskripsi Kerusakan" placeholder="Jelaskan kerusakan secara detail..." required value={deskripsiKerusakan} onChange={setDeskripsiKerusakan} />
            </>}

            <div className="grid grid-cols-2 gap-4">
              <FieldInput label="Tanggal Kejadian" type="date" required value={tanggal} onChange={setTanggal} />
              <FieldSelect label="Lokasi Kejadian" options={LOKASI_OPTIONS} required value={lokasi} onChange={setLokasi} />
            </div>

            <FieldTextarea label="Kronologi Kejadian" placeholder="Ceritakan kejadian secara runtut, mulai dari awal hingga akhir..." required value={kronologi} onChange={setKronologi} rows={5}/>

            <FieldSelect label="Tingkat Urgensi" options={['Rendah', 'Sedang', 'Tinggi', 'Darurat']} required value={urgensi} onChange={setUrgensi} />

            {urgensi === 'Darurat' && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 leading-relaxed">
                ⚠️ <strong>Penting:</strong> Jika terdapat ancaman keselamatan langsung, segera hubungi guru, wali kelas, atau petugas sekolah. Jangan hanya menunggu laporan ini diproses.
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700">Unggah Bukti (Opsional)</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-teal-300 hover:bg-teal-50/30 transition cursor-pointer">
                <div className="text-2xl mb-2">📎</div>
                <p className="text-sm text-slate-500">Klik atau seret file ke sini</p>
                <p className="text-xs text-slate-400 mt-1">JPG, PNG, PDF, MP4 · Maks 20 MB</p>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition">← Kembali</button>
              <button onClick={() => setStep(4)} disabled={!canNext3}
                className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition disabled:opacity-40 disabled:cursor-not-allowed">
                Selanjutnya →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 4: Confirm ── */}
        {step === 4 && (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">Konfirmasi Laporan</h2>
              <p className="text-sm text-slate-500">Langkah 4 dari 4 · Periksa dan kirim laporan Anda</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col gap-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Ringkasan</h3>
              <SummaryRow label="Pelapor" value={`${name} (${reporterType})`} />
              {reporterType === 'siswa' && <SummaryRow label="Kelas" value={kelas} />}
              {reporterType === 'guru' && <SummaryRow label="Mata Pelajaran" value={mapel} />}
              {reporterType === 'staf' && <SummaryRow label="Unit" value={unit} />}
              <SummaryRow label="Jenis Laporan" value={reportType === 'perundungan' ? '🛡️ Perundungan' : '🔧 Kerusakan Fasilitas'} />
              <SummaryRow label="Judul" value={judul} />
              <SummaryRow label="Tanggal Kejadian" value={tanggal} />
              <SummaryRow label="Lokasi" value={lokasi} />
              <SummaryRow label="Tingkat Urgensi" value={urgensi} />
            </div>

            <label className="flex gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer hover:bg-amber-100/50 transition">
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-teal-600 flex-shrink-0 cursor-pointer" />
              <span className="text-sm text-slate-700 leading-relaxed select-none">
                Saya menyatakan bahwa informasi yang saya masukkan sesuai dengan kejadian yang saya ketahui dan tidak dibuat untuk merugikan pihak lain.
              </span>
            </label>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-teal-600 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-sm text-slate-700 font-medium">Saya bukan robot</span>
              </div>
              <div className="text-xs text-slate-400">reCAPTCHA</div>
            </div>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep(3)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition">← Kembali</button>
              <button onClick={onSubmit} disabled={!consent}
                className="flex-1 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-teal-500/20">
                Kirim Laporan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Success Page ───────────────────────────────────────────────────────────

function SuksesPage({ setView }: { setView: (v: View) => void }) {
  const [copied, setCopied] = useState(false)
  const reportNumber = 'LPR-2026-07-00025'
  const accessCode = '739145'

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
        <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Laporan Berhasil Dikirim!</h1>
      <p className="text-slate-500 mb-8 leading-relaxed">
        Simpan nomor laporan dan kode akses berikut untuk memantau perkembangan laporan Anda. Kode akses tidak dapat dikirim ulang.
      </p>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nomor Laporan</p>
          <p className="text-2xl font-extrabold text-teal-700 tracking-wider font-mono">{reportNumber}</p>
        </div>
        <div className="p-6 bg-slate-50">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Kode Akses Rahasia</p>
          <p className="text-5xl font-extrabold text-slate-900 tracking-[0.35em] font-mono">{accessCode}</p>
          <p className="text-xs text-slate-400 mt-3">Hanya ditampilkan sekali · Simpan dengan aman</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={() => {
          navigator.clipboard.writeText(`Nomor Laporan: ${reportNumber}\nKode Akses: ${accessCode}`)
          setCopied(true); setTimeout(() => setCopied(false), 2000)
        }} className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition">
          {copied ? '✓ Disalin!' : '📋 Salin Nomor & Kode Akses'}
        </button>
        <button onClick={() => setView('lacak')} className="w-full py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition">
          🔍 Lacak Laporan Saya
        </button>
        <button onClick={() => setView('home')} className="w-full py-3 text-slate-400 hover:text-slate-600 font-medium transition text-sm">
          Kembali ke Beranda
        </button>
      </div>
    </div>
  )
}

// ── Track Page ─────────────────────────────────────────────────────────────

function LacakPage() {
  const [nomorLaporan, setNomorLaporan] = useState('')
  const [kodeAkses, setKodeAkses] = useState('')
  const [found, setFound] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const handleSearch = () => {
    if (nomorLaporan === 'LPR-2026-07-00024' && kodeAkses === '739145') {
      setFound(true); setNotFound(false)
    } else if (nomorLaporan && kodeAkses) {
      setNotFound(true); setFound(false)
    }
  }

  const TIMELINE = [
    { status: 'Menunggu Verifikasi', date: '23 Jul 2026, 09.14', note: 'Laporan berhasil dikirim dan sedang menunggu verifikasi dari pengelola.' },
    { status: 'Diverifikasi', date: '23 Jul 2026, 10.30', note: 'Laporan telah diverifikasi. Proses penanganan sedang dipersiapkan.' },
    { status: 'Ditugaskan', date: '23 Jul 2026, 11.00', note: 'Laporan telah ditugaskan kepada Wali Kelas XI RPL 2.' },
    { status: 'Sedang Ditangani', date: '23 Jul 2026, 14.00', note: 'Penanganan sedang berjalan. Tim sedang melakukan investigasi awal.' },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Lacak Laporan</h1>
        <p className="text-slate-500">Masukkan nomor laporan dan kode akses untuk memeriksa status laporan Anda.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6 flex flex-col gap-4">
        <FieldInput label="Nomor Laporan" placeholder="LPR-2026-07-00000" value={nomorLaporan} onChange={setNomorLaporan} />
        <FieldInput label="Kode Akses" placeholder="6 digit kode akses" type="number" value={kodeAkses} onChange={setKodeAkses}
          hint="Kode 6 digit yang Anda terima saat laporan berhasil dikirim." />
        <button onClick={handleSearch} className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition">
          🔍 Cari Laporan
        </button>
        {notFound && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 text-center">
            Nomor laporan atau kode akses tidak valid. Periksa kembali informasi Anda.
          </div>
        )}
        <p className="text-xs text-slate-400 text-center">
          Demo: gunakan nomor <strong className="text-slate-600">LPR-2026-07-00024</strong> dan kode <strong className="text-slate-600">739145</strong>
        </p>
      </div>

      {found && (
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono text-slate-400 mb-1">LPR-2026-07-00024</p>
                <h3 className="font-extrabold text-slate-900 text-lg">Pemalakan di kantin sekolah</h3>
              </div>
              <StatusBadge status="Sedang Ditangani" />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-slate-400 block text-xs mb-0.5">Jenis</span><span className="font-medium text-slate-700">🛡️ Perundungan</span></div>
              <div><span className="text-slate-400 block text-xs mb-0.5">Tanggal</span><span className="font-medium text-slate-700">23 Jul 2026</span></div>
              <div><span className="text-slate-400 block text-xs mb-0.5">Lokasi</span><span className="font-medium text-slate-700">Kantin Sekolah</span></div>
              <div><span className="text-slate-400 block text-xs mb-0.5">Urgensi</span><span className="font-semibold text-orange-700">Tinggi</span></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h4 className="font-bold text-slate-900 mb-5">Riwayat Status</h4>
            <div className="relative">
              <div className="absolute left-[14px] top-4 bottom-4 w-px bg-slate-100" />
              <div className="flex flex-col gap-5">
                {TIMELINE.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center z-10 ${i === TIMELINE.length - 1 ? 'bg-teal-600' : 'bg-slate-200'}`}>
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <StatusBadge status={item.status} />
                        <span className="text-xs text-slate-400">{item.date}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-teal-50 rounded-2xl border border-teal-100 p-5">
            <h4 className="font-bold text-teal-800 mb-2">Pesan dari Pihak Sekolah</h4>
            <p className="text-sm text-teal-700 leading-relaxed">Tim penanganan sedang melakukan proses investigasi. Kami akan menghubungi Anda jika memerlukan informasi tambahan. Terima kasih atas kepercayaan Anda.</p>
          </div>

          <button className="w-full py-3 rounded-xl border border-teal-200 text-teal-700 font-semibold hover:bg-teal-50 transition text-sm">
            + Tambahkan Informasi kepada Laporan
          </button>
        </div>
      )}
    </div>
  )
}

// ── Login Page ─────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: (role: 'admin' | 'walas') => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    if (email === 'admin@sekolah.sch.id' && password === 'admin123') {
      onLogin('admin')
    } else if (email === 'walas@sekolah.sch.id' && password === 'walas123') {
      onLogin('walas')
    } else if (email && password) {
      setError('Email atau password salah.')
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <LogoIcon size={12} className="mx-auto mb-4" />
          <h1 className="text-xl font-extrabold text-slate-900">Login Pengelola</h1>
          <p className="text-slate-500 text-sm mt-1">Khusus SuperAdmin dan Wali Kelas</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
          <FieldInput label="Email" type="email" placeholder="nama@sekolah.sch.id" required
            value={email} onChange={v => { setEmail(v); setError('') }} />
          <FieldInput label="Password" type="password" placeholder="••••••••" required
            value={password} onChange={v => { setPassword(v); setError('') }} />

          {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}

          <button onClick={handleLogin}
            className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition mt-2 shadow-lg shadow-teal-500/20">
            Masuk
          </button>

          <div className="border-t border-slate-100 pt-4 flex flex-col gap-1">
            <p className="text-xs text-slate-400 text-center font-semibold mb-2">Akun Demo</p>
            <button onClick={() => { setEmail('admin@sekolah.sch.id'); setPassword('admin123') }}
              className="text-xs text-teal-600 hover:text-teal-700 font-medium py-1">
              Admin: admin@sekolah.sch.id / admin123
            </button>
            <button onClick={() => { setEmail('walas@sekolah.sch.id'); setPassword('walas123') }}
              className="text-xs text-teal-600 hover:text-teal-700 font-medium py-1">
              Wali Kelas: walas@sekolah.sch.id / walas123
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Admin Dashboard ────────────────────────────────────────────────────────

function AdminDashboard({ setView }: { setView: (v: View) => void }) {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [filterStatus, setFilterStatus] = useState('Semua')
  const [filterType, setFilterType] = useState('Semua')
  const [searchQ, setSearchQ] = useState('')

  const STATS = [
    { label: 'Total Laporan', value: '47', emoji: '📋', color: 'text-slate-800', bg: 'bg-white', border: 'border-slate-200' },
    { label: 'Menunggu Verifikasi', value: '8', emoji: '⏳', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
    { label: 'Sedang Ditangani', value: '12', emoji: '🔄', color: 'text-cyan-700', bg: 'bg-cyan-50', border: 'border-cyan-200' },
    { label: 'Selesai', value: '23', emoji: '✅', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    { label: 'Ditolak', value: '4', emoji: '❌', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
    { label: 'Laporan Darurat', value: '2', emoji: '🚨', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
  ]

  const NAV = [
    { id: 'dashboard', label: 'Dashboard', emoji: '📊' },
    { id: 'laporan', label: 'Semua Laporan', emoji: '📋' },
    { id: 'perundungan', label: 'Perundungan', emoji: '🛡️' },
    { id: 'kerusakan', label: 'Kerusakan', emoji: '🔧' },
    { id: 'qrcode', label: 'QR Code', emoji: '📷' },
    { id: 'pengguna', label: 'Pengguna', emoji: '👥' },
    { id: 'statistik', label: 'Statistik', emoji: '📈' },
    { id: 'pengaturan', label: 'Pengaturan', emoji: '⚙️' },
  ]

  const filteredReports = MOCK_REPORTS.filter(r => {
    if (filterStatus !== 'Semua' && r.status !== filterStatus) return false
    if (filterType === 'Perundungan' && r.type !== 'perundungan') return false
    if (filterType === 'Kerusakan' && r.type !== 'kerusakan') return false
    if (searchQ && !r.judul.toLowerCase().includes(searchQ.toLowerCase()) && !r.reporter.toLowerCase().includes(searchQ.toLowerCase())) return false
    return true
  })

  const MONTHLY = [
    { m: 'Jan', v: 6 }, { m: 'Feb', v: 8 }, { m: 'Mar', v: 5 }, { m: 'Apr', v: 12 },
    { m: 'Mei', v: 9 }, { m: 'Jun', v: 7 }, { m: 'Jul', v: 14 },
  ]

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-slate-900 text-slate-300 flex-shrink-0">
        <div className="px-5 py-5 border-b border-slate-700/60">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">SuperAdmin</p>
          <p className="text-sm font-bold text-white">Dr. Ahmad Yusuf</p>
          <p className="text-xs text-slate-400 mt-0.5">admin@sekolah.sch.id</p>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
          {NAV.map(item => (
            <button key={item.id} onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition text-left ${activeSection === item.id ? 'bg-teal-500/20 text-teal-300' : 'hover:bg-slate-800 hover:text-white'}`}>
              <span>{item.emoji}</span>{item.label}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-4 border-t border-slate-700/60 pt-4">
          <button onClick={() => setView('lapor')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition">
            📝 Form Laporan Publik
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 bg-slate-50 overflow-auto">
        <div className="p-6 md:p-8">

          {/* Dashboard */}
          {activeSection === 'dashboard' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900">Dashboard</h2>
                <p className="text-slate-500 text-sm mt-1">Rabu, 23 Juli 2026 · Selamat datang, Dr. Ahmad</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {STATS.map(s => (
                  <div key={s.label} className={`p-5 rounded-2xl border ${s.bg} ${s.border}`}>
                    <div className="text-2xl mb-2">{s.emoji}</div>
                    <div className={`text-3xl font-extrabold ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-5 mb-5">
                <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-5">Laporan per Bulan — 2026</h3>
                  <div className="flex items-end gap-2 h-36">
                    {MONTHLY.map(d => (
                      <div key={d.m} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-xs font-bold text-teal-700">{d.v}</span>
                        <div className="w-full rounded-t-lg bg-teal-500 hover:bg-teal-600 transition cursor-default"
                          style={{ height: `${(d.v / 14) * 100}px` }} />
                        <span className="text-xs text-slate-400">{d.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between">
                  <h3 className="font-bold text-slate-900 mb-4">Distribusi Jenis</h3>
                  <div className="flex flex-col gap-3">
                    {[
                      { label: '🛡️ Perundungan', count: 28, max: 47, color: 'bg-orange-400' },
                      { label: '🔧 Kerusakan', count: 19, max: 47, color: 'bg-blue-400' },
                    ].map(u => (
                      <div key={u.label}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600 font-medium">{u.label}</span>
                          <span className="font-bold text-slate-800">{u.count}</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full">
                          <div className={`h-2 rounded-full ${u.color}`} style={{ width: `${(u.count / u.max) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="text-center">
                        <span className="text-3xl font-extrabold text-teal-600">3.2</span>
                        <p className="text-xs text-slate-500 mt-1">hari rata-rata penanganan</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Laporan Terbaru</h3>
                  <button onClick={() => setActiveSection('laporan')} className="text-sm text-teal-600 hover:text-teal-700 font-semibold">
                    Lihat semua →
                  </button>
                </div>
                <ReportTable reports={MOCK_REPORTS.slice(0, 5)} />
              </div>
            </div>
          )}

          {/* All reports */}
          {['laporan', 'perundungan', 'kerusakan'].includes(activeSection) && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {activeSection === 'perundungan' ? '🛡️ Laporan Perundungan' : activeSection === 'kerusakan' ? '🔧 Laporan Kerusakan' : '📋 Semua Laporan'}
                </h2>
                <p className="text-slate-500 text-sm mt-1">Kelola, verifikasi, dan tugaskan laporan yang masuk.</p>
              </div>

              <div className="flex flex-wrap gap-3 mb-5">
                <input type="text" placeholder="Cari laporan..." value={searchQ} onChange={e => setSearchQ(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white flex-1 min-w-48" />
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer">
                  <option>Semua</option>
                  {['Menunggu Verifikasi', 'Diverifikasi', 'Ditugaskan', 'Sedang Ditangani', 'Selesai', 'Ditolak'].map(s => <option key={s}>{s}</option>)}
                </select>
                <select value={filterType} onChange={e => setFilterType(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer">
                  <option>Semua</option>
                  <option>Perundungan</option>
                  <option>Kerusakan</option>
                </select>
                <button className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition">
                  + Tambah Manual
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <ReportTable reports={filteredReports} showActions />
                {filteredReports.length === 0 && (
                  <div className="px-6 py-14 text-center text-slate-400">
                    <div className="text-3xl mb-3">🔎</div>
                    <p className="font-medium">Tidak ada laporan yang sesuai filter.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* QR Code */}
          {activeSection === 'qrcode' && (
            <div>
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">📷 Manajemen QR Code</h2>
                  <p className="text-slate-500 text-sm mt-1">Buat dan kelola QR Code untuk berbagai lokasi di sekolah.</p>
                </div>
                <button className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition flex-shrink-0">
                  + Buat QR Code
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {[
                  { name: 'QR Umum', loc: 'Papan Pengumuman Utama', type: 'Umum', active: true, scans: 142, url: '/lapor' },
                  { name: 'QR XI RPL 2', loc: 'Ruang Kelas XI RPL 2', type: 'Kelas', active: true, scans: 67, url: '/lapor?q=XI-RPL-2' },
                  { name: 'QR Lab RPL', loc: 'Laboratorium RPL', type: 'Lokasi', active: true, scans: 34, url: '/lapor?q=LAB-RPL' },
                  { name: 'QR Kantin', loc: 'Kantin Sekolah', type: 'Lokasi', active: false, scans: 89, url: '/lapor?q=KANTIN' },
                  { name: 'QR X TKJ 1', loc: 'Ruang Kelas X TKJ 1', type: 'Kelas', active: true, scans: 45, url: '/lapor?q=X-TKJ-1' },
                  { name: 'QR Perpustakaan', loc: 'Perpustakaan', type: 'Lokasi', active: true, scans: 23, url: '/lapor?q=PERPUS' },
                ].map(qr => (
                  <div key={qr.name} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="font-bold text-slate-900">{qr.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{qr.loc}</div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${qr.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                        {qr.active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                    <div className="mb-4"><QRVisual size={76} /></div>
                    <div className="text-xs text-slate-400 font-mono mb-2">{qr.url}</div>
                    <div className="text-xs text-slate-500 mb-4">
                      <span className="font-semibold text-slate-700">{qr.scans}</span> kali dipindai ·
                      <span className="ml-1 px-1.5 py-0.5 bg-slate-100 rounded text-slate-600">{qr.type}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold hover:bg-teal-100 transition">📥 Unduh</button>
                      <button className="flex-1 py-2 rounded-lg bg-slate-50 text-slate-600 text-xs font-bold hover:bg-slate-100 transition">
                        {qr.active ? 'Nonaktifkan' : 'Aktifkan'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Users */}
          {activeSection === 'pengguna' && (
            <div>
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">👥 Manajemen Pengguna</h2>
                  <p className="text-slate-500 text-sm mt-1">Kelola akun SuperAdmin dan Wali Kelas.</p>
                </div>
                <button className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition flex-shrink-0">
                  + Tambah Pengguna
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {['Nama', 'Email', 'Role', 'Kelas', 'Status', 'Login Terakhir', 'Aksi'].map(h => (
                          <th key={h} className="text-left px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { name: 'Dr. Ahmad Yusuf', email: 'admin@sekolah.sch.id', role: 'SuperAdmin', kelas: '—', active: true, last: '23 Jul 2026, 08.00' },
                        { name: 'Ibu Sari Dewi, S.Pd.', email: 'sari.dewi@sekolah.sch.id', role: 'Wali Kelas', kelas: 'XI RPL 2', active: true, last: '22 Jul 2026, 14.30' },
                        { name: 'Pak Budi Hartono, S.Kom.', email: 'budi.h@sekolah.sch.id', role: 'Wali Kelas', kelas: 'X TKJ 1', active: true, last: '21 Jul 2026, 09.15' },
                        { name: 'Ibu Rina Susanti, S.Pd.', email: 'rina.s@sekolah.sch.id', role: 'Wali Kelas', kelas: 'XII MM 1', active: false, last: '15 Jul 2026, 10.00' },
                      ].map(u => (
                        <tr key={u.email} className="hover:bg-slate-50/60 transition">
                          <td className="px-5 py-4 font-semibold text-slate-900">{u.name}</td>
                          <td className="px-5 py-4 text-slate-500">{u.email}</td>
                          <td className="px-5 py-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${u.role === 'SuperAdmin' ? 'bg-violet-100 text-violet-700' : 'bg-teal-100 text-teal-700'}`}>{u.role}</span>
                          </td>
                          <td className="px-5 py-4 text-slate-600">{u.kelas}</td>
                          <td className="px-5 py-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${u.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{u.active ? 'Aktif' : 'Nonaktif'}</span>
                          </td>
                          <td className="px-5 py-4 text-slate-500 text-xs">{u.last}</td>
                          <td className="px-5 py-4">
                            <button className="px-3 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-xs font-bold hover:bg-slate-100 transition">Edit</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Stats */}
          {activeSection === 'statistik' && (
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6">📈 Statistik</h2>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-5">Distribusi Urgensi</h3>
                  {[
                    { label: 'Rendah', v: 15, color: 'bg-emerald-400' },
                    { label: 'Sedang', v: 20, color: 'bg-amber-400' },
                    { label: 'Tinggi', v: 9, color: 'bg-orange-400' },
                    { label: 'Darurat', v: 3, color: 'bg-red-500' },
                  ].map(u => (
                    <div key={u.label} className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-slate-600 w-14">{u.label}</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-2">
                        <div className={`h-2 rounded-full ${u.color} transition-all`} style={{ width: `${(u.v / 47) * 100}%` }} />
                      </div>
                      <span className="text-xs font-bold text-slate-700 w-5 text-right">{u.v}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-5">Kelas Teratas (laporan terbanyak)</h3>
                  {[
                    { kelas: 'XI RPL 2', v: 9 }, { kelas: 'X TKJ 1', v: 7 }, { kelas: 'XII MM 1', v: 6 },
                    { kelas: 'XI TKJ 1', v: 5 }, { kelas: 'X AKL 1', v: 4 },
                  ].map(k => (
                    <div key={k.kelas} className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-semibold text-slate-700 w-20">{k.kelas}</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-2">
                        <div className="h-2 rounded-full bg-teal-400 transition-all" style={{ width: `${(k.v / 9) * 100}%` }} />
                      </div>
                      <span className="text-xs font-bold text-slate-700 w-4 text-right">{k.v}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-6 md:col-span-2">
                  <h3 className="font-bold text-slate-900 mb-5">Laporan Perundungan per Bulan</h3>
                  <div className="flex items-end gap-2 h-28">
                    {[
                      { m: 'Jan', b: 3, k: 3 }, { m: 'Feb', b: 5, k: 3 }, { m: 'Mar', b: 3, k: 2 },
                      { m: 'Apr', b: 7, k: 5 }, { m: 'Mei', b: 5, k: 4 }, { m: 'Jun', b: 4, k: 3 }, { m: 'Jul', b: 8, k: 6 },
                    ].map(d => (
                      <div key={d.m} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full flex flex-col gap-0.5 items-center">
                          <div className="w-full rounded-t bg-orange-400 hover:bg-orange-500 transition" style={{ height: `${(d.b / 8) * 70}px` }} />
                          <div className="w-full rounded-t bg-blue-400 hover:bg-blue-500 transition" style={{ height: `${(d.k / 8) * 70}px` }} />
                        </div>
                        <span className="text-xs text-slate-400">{d.m}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-3">
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-orange-400" /><span className="text-xs text-slate-600">Perundungan</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-blue-400" /><span className="text-xs text-slate-600">Kerusakan</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!['dashboard', 'laporan', 'perundungan', 'kerusakan', 'qrcode', 'pengguna', 'statistik'].includes(activeSection) && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center text-slate-400">
                <div className="text-4xl mb-3">🚧</div>
                <p className="font-semibold">Halaman ini sedang dalam pengembangan</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function ReportTable({ reports, showActions = false }: { reports: typeof MOCK_REPORTS; showActions?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
            <th className="text-left px-5 py-3">ID</th>
            <th className="text-left px-4 py-3">Judul</th>
            <th className="text-left px-4 py-3">Pelapor</th>
            <th className="text-left px-4 py-3">Status</th>
            <th className="text-left px-4 py-3">Urgensi</th>
            <th className="text-left px-4 py-3">Tanggal</th>
            {showActions && <th className="text-left px-4 py-3">Aksi</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {reports.map(r => (
            <tr key={r.id} className="hover:bg-slate-50/60 transition cursor-pointer">
              <td className="px-5 py-4 font-mono text-xs text-slate-400">{r.id}</td>
              <td className="px-4 py-4 max-w-xs">
                <div className="font-semibold text-slate-900 line-clamp-1">{r.judul}</div>
                <div className="text-xs text-slate-400 mt-0.5">{r.type === 'perundungan' ? '🛡️ Perundungan' : '🔧 Kerusakan'}</div>
              </td>
              <td className="px-4 py-4 text-slate-600 whitespace-nowrap">{r.reporter}</td>
              <td className="px-4 py-4 whitespace-nowrap"><StatusBadge status={r.status} /></td>
              <td className="px-4 py-4 whitespace-nowrap"><span className={`text-xs font-bold ${URGENCY_STYLES[r.urgency]}`}>{r.urgency}</span></td>
              <td className="px-4 py-4 text-slate-500 whitespace-nowrap text-xs">{r.date}</td>
              {showActions && (
                <td className="px-4 py-4">
                  <div className="flex gap-1.5">
                    <button className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold hover:bg-teal-100 transition">Detail</button>
                    {r.status === 'Menunggu Verifikasi' && (
                      <button className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition">Verifikasi</button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Walas Dashboard ────────────────────────────────────────────────────────

function WalasDashboard({ setView }: { setView: (v: View) => void }) {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [selectedReport, setSelectedReport] = useState<typeof MOCK_REPORTS[0] | null>(null)
  const [catatan, setCatatan] = useState('')
  const [statusChange, setStatusChange] = useState('')

  const MY_CLASS = 'XI RPL 2'
  const WALAS_REPORTS = MOCK_REPORTS.filter(r => r.kelas === MY_CLASS)

  const NAV = [
    { id: 'dashboard', label: 'Dashboard', emoji: '📊' },
    { id: 'laporan', label: 'Laporan Kelas', emoji: '📋' },
    { id: 'rekap', label: 'Rekap Kelas', emoji: '📄' },
    { id: 'profil', label: 'Profil', emoji: '👤' },
  ]

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      <aside className="hidden md:flex flex-col w-60 bg-slate-800 text-slate-300 flex-shrink-0">
        <div className="px-5 py-5 border-b border-slate-700/60">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Wali Kelas</p>
          <p className="text-sm font-bold text-white">Ibu Sari Dewi, S.Pd.</p>
          <p className="text-xs text-teal-400 mt-0.5">XI RPL 2 · 2025/2026</p>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
          {NAV.map(item => (
            <button key={item.id} onClick={() => { setActiveSection(item.id); setSelectedReport(null) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition text-left ${activeSection === item.id ? 'bg-teal-500/20 text-teal-300' : 'hover:bg-slate-700 hover:text-white'}`}>
              <span>{item.emoji}</span>{item.label}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-4 border-t border-slate-700/60 pt-4">
          <button onClick={() => setView('lapor')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-700 hover:text-white transition">
            📝 Form Laporan
          </button>
        </div>
      </aside>

      <main className="flex-1 bg-slate-50 overflow-auto">
        <div className="p-6 md:p-8">

          {/* Report detail overlay */}
          {selectedReport ? (
            <div>
              <button onClick={() => setSelectedReport(null)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-6 font-medium transition">
                ← Kembali ke daftar
              </button>

              <div className="flex items-start gap-4 mb-6 flex-wrap">
                <div className="flex-1">
                  <p className="text-xs font-mono text-slate-400 mb-1">{selectedReport.id}</p>
                  <h2 className="text-xl font-extrabold text-slate-900">{selectedReport.judul}</h2>
                </div>
                <StatusBadge status={selectedReport.status} />
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-5">
                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Identitas Pelapor</h4>
                  <div className="flex flex-col gap-2.5">
                    <SummaryRow label="Nama" value={selectedReport.reporter} />
                    <SummaryRow label="Kelas" value={selectedReport.kelas} />
                    <SummaryRow label="Tanggal Laporan" value={selectedReport.date} />
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Detail Laporan</h4>
                  <div className="flex flex-col gap-2.5">
                    <SummaryRow label="Jenis" value={selectedReport.type === 'perundungan' ? '🛡️ Perundungan' : '🔧 Kerusakan'} />
                    <SummaryRow label="Urgensi" value={selectedReport.urgency} />
                    <SummaryRow label="Lokasi" value="Kantin Sekolah" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-5">
                <h4 className="font-bold text-slate-900 mb-4">Kronologi</h4>
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-4">
                  Pelapor menyampaikan bahwa kejadian terjadi pada saat jam istirahat. Terduga pelaku meminta uang kepada korban secara paksa di area kantin sekolah. Kejadian ini telah berlangsung selama beberapa kali dalam dua minggu terakhir.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 p-5">
                <h4 className="font-bold text-slate-900 mb-4">Catatan Tindak Lanjut</h4>
                <FieldTextarea label="" placeholder="Tuliskan catatan tindak lanjut di sini..." value={catatan} onChange={setCatatan} rows={4} />
                <div className="flex gap-3 mt-4">
                  <select value={statusChange} onChange={e => setStatusChange(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer">
                    <option value="">Ubah status ke...</option>
                    <option>Sedang Ditangani</option>
                    <option>Menunggu Konfirmasi</option>
                  </select>
                  <button className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition">
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {activeSection === 'dashboard' && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-extrabold text-slate-900">Selamat datang, Bu Sari</h2>
                    <p className="text-slate-500 text-sm mt-1">Rabu, 23 Juli 2026 · Ringkasan laporan kelas Anda</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-500 text-white mb-6">
                    <div className="text-xs font-bold text-teal-100 uppercase tracking-widest mb-2">Kelas yang Diawasi</div>
                    <div className="text-3xl font-extrabold">XI RPL 2</div>
                    <div className="text-teal-100 text-sm mt-1">Tahun Ajaran 2025/2026 · 32 Siswa</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: 'Total Laporan', v: String(WALAS_REPORTS.length), emoji: '📋', color: 'text-slate-800', bg: 'bg-white', border: 'border-slate-200' },
                      { label: 'Perundungan', v: String(WALAS_REPORTS.filter(r => r.type === 'perundungan').length), emoji: '🛡️', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200' },
                      { label: 'Kerusakan', v: String(WALAS_REPORTS.filter(r => r.type === 'kerusakan').length), emoji: '🔧', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
                      { label: 'Urgensi Tinggi', v: String(WALAS_REPORTS.filter(r => r.urgency === 'Tinggi' || r.urgency === 'Darurat').length), emoji: '🚨', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
                    ].map(s => (
                      <div key={s.label} className={`p-5 rounded-2xl border ${s.bg} ${s.border}`}>
                        <div className="text-2xl mb-2">{s.emoji}</div>
                        <div className={`text-3xl font-extrabold ${s.color}`}>{s.v}</div>
                        <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                      <h3 className="font-bold text-slate-900">Laporan Kelas {MY_CLASS}</h3>
                      <button onClick={() => setActiveSection('laporan')} className="text-sm text-teal-600 font-semibold hover:text-teal-700">Lihat semua →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                            {['ID', 'Judul', 'Pelapor', 'Status', 'Urgensi', 'Aksi'].map(h => (
                              <th key={h} className="text-left px-5 py-3">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {WALAS_REPORTS.map(r => (
                            <tr key={r.id} className="hover:bg-slate-50/60 transition">
                              <td className="px-5 py-4 font-mono text-xs text-slate-400">{r.id}</td>
                              <td className="px-4 py-4">
                                <div className="font-semibold text-slate-900 line-clamp-1">{r.judul}</div>
                                <div className="text-xs text-slate-400">{r.type === 'perundungan' ? '🛡️' : '🔧'}</div>
                              </td>
                              <td className="px-4 py-4 text-slate-600">{r.reporter}</td>
                              <td className="px-4 py-4"><StatusBadge status={r.status} /></td>
                              <td className="px-4 py-4"><span className={`text-xs font-bold ${URGENCY_STYLES[r.urgency]}`}>{r.urgency}</span></td>
                              <td className="px-4 py-4">
                                <button onClick={() => setSelectedReport(r)} className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold hover:bg-teal-100 transition">
                                  Detail
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'laporan' && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-extrabold text-slate-900">📋 Laporan Kelas XI RPL 2</h2>
                    <p className="text-slate-500 text-sm mt-1">Hanya laporan yang berkaitan dengan kelas Anda.</p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                            {['ID', 'Judul', 'Pelapor', 'Status', 'Urgensi', 'Tanggal', 'Aksi'].map(h => (
                              <th key={h} className="text-left px-5 py-3">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {WALAS_REPORTS.map(r => (
                            <tr key={r.id} className="hover:bg-slate-50/60 transition">
                              <td className="px-5 py-4 font-mono text-xs text-slate-400">{r.id}</td>
                              <td className="px-4 py-4">
                                <div className="font-semibold text-slate-900">{r.judul}</div>
                                <div className="text-xs text-slate-400">{r.type === 'perundungan' ? '🛡️ Perundungan' : '🔧 Kerusakan'}</div>
                              </td>
                              <td className="px-4 py-4 text-slate-600">{r.reporter}</td>
                              <td className="px-4 py-4"><StatusBadge status={r.status} /></td>
                              <td className="px-4 py-4"><span className={`text-xs font-bold ${URGENCY_STYLES[r.urgency]}`}>{r.urgency}</span></td>
                              <td className="px-4 py-4 text-slate-500 text-xs">{r.date}</td>
                              <td className="px-4 py-4">
                                <button onClick={() => setSelectedReport(r)} className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold hover:bg-teal-100 transition">Detail</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'rekap' && (
                <div>
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">📄 Rekap Kelas XI RPL 2</h2>
                      <p className="text-slate-500 text-sm mt-1">Rekap laporan Semester 2 · 2025/2026</p>
                    </div>
                    <button className="px-5 py-2.5 rounded-xl border border-teal-200 text-teal-700 font-bold text-sm hover:bg-teal-50 transition flex-shrink-0">
                      📥 Unduh PDF
                    </button>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {[
                        { label: 'Total Laporan', v: '3' }, { label: 'Selesai', v: '1' },
                        { label: 'Sedang Berjalan', v: '1' }, { label: 'Rata-rata Penanganan', v: '4 hari' },
                      ].map(s => (
                        <div key={s.label} className="bg-slate-50 rounded-xl p-4">
                          <div className="text-2xl font-extrabold text-teal-700">{s.v}</div>
                          <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-500">Rekap lengkap tersedia untuk diunduh dalam format PDF.</p>
                  </div>
                </div>
              )}

              {activeSection === 'profil' && (
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-6">👤 Profil</h2>
                  <div className="bg-white rounded-2xl border border-slate-100 p-6 max-w-lg">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center text-2xl font-bold text-teal-700">SD</div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Ibu Sari Dewi, S.Pd.</h3>
                        <p className="text-sm text-slate-500">Wali Kelas · XI RPL 2</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <SummaryRow label="Email" value="sari.dewi@sekolah.sch.id" />
                      <SummaryRow label="Kelas Diawasi" value="XI RPL 2" />
                      <SummaryRow label="Tahun Ajaran" value="2025/2026" />
                      <SummaryRow label="Login Terakhir" value="22 Jul 2026, 14.30" />
                    </div>
                    <button className="mt-5 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition">
                      Ubah Password
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}

// ── App Root ───────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<View>('home')
  const [loggedIn, setLoggedIn] = useState(false)
  const [role, setRole] = useState<'admin' | 'walas' | null>(null)

  const handleLogin = (r: 'admin' | 'walas') => {
    setLoggedIn(true)
    setRole(r)
    setView(r === 'admin' ? 'admin' : 'walas')
  }

  const handleLogout = () => {
    setLoggedIn(false)
    setRole(null)
    setView('home')
  }

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <Navbar view={view} setView={setView} loggedIn={loggedIn} role={role} onLogout={handleLogout} />
      {view === 'home' && <HomePage setView={setView} />}
      {view === 'lapor' && <FormPage setView={setView} onSubmit={() => setView('sukses')} />}
      {view === 'sukses' && <SuksesPage setView={setView} />}
      {view === 'lacak' && <LacakPage />}
      {view === 'login' && <LoginPage onLogin={handleLogin} />}
      {view === 'admin' && (loggedIn && role === 'admin' ? <AdminDashboard setView={setView} /> : <LoginPage onLogin={handleLogin} />)}
      {view === 'walas' && (loggedIn && role === 'walas' ? <WalasDashboard setView={setView} /> : <LoginPage onLogin={handleLogin} />)}
    </div>
  )
}
