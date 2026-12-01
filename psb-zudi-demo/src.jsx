import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const KEY = 'zudi-psb-demo-v1';
const example = {
  student: 'Aisyah Rahma', birth: '2014-05-17', school: 'SD Harapan (Fiktif)',
  guardian: 'Nadia Rahma', phone: '080000000000', address: 'Banda Aceh (Contoh)',
};
const fields = [
  ['student', 'Nama lengkap calon santri'], ['birth', 'Tanggal lahir', 'date'],
  ['school', 'Asal sekolah'], ['guardian', 'Nama orang tua / wali'],
  ['phone', 'Nomor telepon wali', 'tel'], ['address', 'Alamat domisili'],
];
const steps = ['Akun', 'Biodata', 'Pendaftaran', 'Pembayaran'];
const amount = 'Rp150.000';
const programs = [
  ['MTs', 'Madrasah Tsanawiyah', 'Pembelajaran dasar untuk lulusan SD atau MI, dengan penguatan ilmu agama dan pembiasaan belajar mandiri.'],
  ['MA', 'Madrasah Aliyah', 'Pendalaman pelajaran umum dan keislaman, serta persiapan menuju pendidikan tinggi.'],
  ['DAYAH', 'Pembinaan Dayah', 'Contoh kegiatan mengaji, pembiasaan ibadah, dan pembinaan adab dalam keseharian santri.'],
];
const stories = [
  ['pawai-taaruf.jpg', 'Santri membawa spanduk Pawai Ta’aruf', 'Kegiatan', 'Pawai ta’aruf santri baru', 'Dokumentasi pawai ta’aruf santri baru.'],
  ['prestasi-santri.jpg', 'Santri berfoto bersama piala dan piagam', 'Prestasi', 'Apresiasi untuk santri berprestasi', 'Dokumentasi santri bersama piala dan piagam setelah mengikuti perlombaan.'],
  ['kegiatan-bersama.jpg', 'Peserta duduk bersama dalam kegiatan dayah', 'Agenda', 'Pengenalan program bagi calon wali', 'Contoh agenda untuk mengenal program pendidikan, fasilitas, dan tahapan penerimaan santri baru.'],
];

function readDemo() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? { accounts: {}, email: '' };
  } catch {
    return { accounts: {}, email: '' };
  }
}

async function demoPassword(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

const profileMenu = [
  ['profil', 'Profil Dayah', 'M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6M9 10h6'],
  ['pendidikan', 'Pendidikan', 'M12 6v15M12 6C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Z'],
  ['kabar', 'Berita & Agenda', 'M4 4h13v16H4zM17 8h3v12h-3M7 8h7M7 12h7M7 16h4'],
  ['informasi', 'Informasi PSB', 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l2 2 5-5'],
  ['kontak', 'Kontak', 'M3 5h18v14H3zM3 6l9 7 9-7'],
];
const arrow = 'M6 18 18 6M8 6h10v10';
const nextArrow = 'M4 12h15m-6-6 6 6-6 6';
const menuIcon = 'M4 6h16M4 12h16M4 18h16';

function Icon({ path }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>;
}

const stepDetails = [
  ['Buat akun wali', 'Gunakan email fiktif dan kata sandi khusus demo. Setelah akun dibuat, masuk untuk mulai mengisi biodata.'],
  ['Lengkapi biodata', 'Isi data calon santri, asal sekolah, dan informasi wali. Draf disimpan di browser ini.'],
  ['Tinjau dan kirim', 'Periksa kembali biodata sebelum mengirim. Portal akan menampilkan nomor pendaftaran demo.'],
  ['Coba simulasi BSI', 'Buka tagihan contoh dan simulasikan pembayaran untuk melihat bukti bertanda Lunas (Simulasi).'],
];

function AdmissionSteps() {
  const [selected, setSelected] = useState(0);
  return <div className="admission-guide">
    <ol className="guide-steps" aria-label="Tahapan pendaftaran">
      {steps.map((step, index) => <li key={step}>
        <button type="button" aria-pressed={selected === index} aria-controls="guide-detail" onClick={() => setSelected(index)}>
          <span aria-hidden="true">{index + 1}</span>{step}
        </button>
      </li>)}
    </ol>
    <div className="guide-detail" id="guide-detail" aria-live="polite">
      <strong>{stepDetails[selected][0]}</strong>
      <p>{stepDetails[selected][1]}</p>
    </div>
  </div>;
}

const scrollSections = [
  ['beranda', 'Beranda'],
  ...profileMenu.slice(0, 4),
  ['faq', 'Pertanyaan umum'],
  profileMenu[4],
];

function SectionIndicator() {
  const [active, setActive] = useState('beranda');

  useEffect(() => {
    const sections = scrollSections.map(([id]) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      const marker = window.innerHeight * 0.35;
      const section = sections.findLast(item => item.getBoundingClientRect().top <= marker);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? sections.at(-1).id : section?.id ?? 'beranda');
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <nav className="section-indicator" aria-label="Pintasan bagian beranda">
    <div className="shell section-links">
      {scrollSections.map(([id, label]) => <a key={id} href={`#${id}`}
        aria-current={id === active ? 'location' : undefined}>{label}</a>)}
    </div>
  </nav>;
}

function App() {
  const [data, setData] = useState(readDemo);
  const [mode, setMode] = useState('register');
  const [edit, setEdit] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const heading = useRef(null);
  const registrationDialog = useRef(null);
  const registrationBody = useRef(null);
  const account = data.accounts[data.email];
  const draft = account?.draft ?? {};
  const registration = account?.registration;
  const stage = !account ? 0 : registration ? 3 : account.review && !edit ? 2 : 1;

  useEffect(() => {
    function openFromHash() {
      if (location.hash !== '#psb') return;
      history.replaceState(history.state, '', location.pathname + location.search);
      const dialog = registrationDialog.current;
      if (!dialog.open) dialog.showModal();
    }

    if (location.hash === '#psb') openFromHash();
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  useEffect(() => {
    if (!registrationDialog.current.open) return;
    registrationBody.current.scrollTop = 0;
    heading.current.focus({ preventScroll: true });
  }, [stage, mode, registration?.paid]);

  function save(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setData(next);
      setError('');
      return true;
    } catch {
      setError('Browser tidak bisa menyimpan data demo. Periksa pengaturan penyimpanan.');
      return false;
    }
  }

  function updateAccount(changes) {
    return save({
      ...data,
      accounts: { ...data.accounts, [data.email]: { ...account, ...changes } },
    });
  }

  async function authenticate(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = form.get('email').trim().toLowerCase();
    const current = data.accounts[email];
    setBusy(true);
    try {
      const password = await demoPassword(form.get('password'));
      if (mode === 'register') {
        if (current) return setError('Akun demo ini sudah ada. Silakan masuk.');
        if (save({ ...data, accounts: { ...data.accounts, [email]: { password } } })) {
          setMode('login');
        }
      } else if (current?.password === password) {
        save({ ...data, email });
      } else {
        setError('Email atau kata sandi demo belum cocok.');
      }
    } finally {
      setBusy(false);
    }
  }

  function sendRegistration(event) {
    event.preventDefault();
    const code = crypto.randomUUID().slice(0, 8).toUpperCase();
    updateAccount({ registration: { code, paid: false } });
  }

  function openRegistration(event, trigger = event.currentTarget) {
    setError('');
    const dialog = registrationDialog.current;
    if (!dialog.open) {
      trigger.focus({ preventScroll: true });
      dialog.showModal();
      registrationBody.current.scrollTop = 0;
      heading.current.focus({ preventScroll: true });
    }
  }

  const registrationLabel = account ? 'Buka pendaftaran' : 'Mulai pendaftaran demo';

  return <>
    <a className="skip-link" href="#konten">Lewati ke konten</a>
    <header className="top profile-top" onKeyDown={event => {
      if (menuOpen && event.key === 'Escape' && menuButton.current?.getClientRects().length) {
        event.preventDefault();
        setMenuOpen(false);
        menuButton.current.focus();
      }
    }}><div className="shell nav">
      <a className="brand" href="#"><img className="brand-logo" src="/images/logo-zudi.png" alt="" width="58" height="58" /><span>Dayah Terpadu ZUDI<small>Zainatul Ulum Diniyah Islamiyah</small></span></a>
      <button className="landing-menu-toggle" type="button" ref={menuButton}
        aria-expanded={menuOpen} aria-controls="landing-nav"
        onClick={() => setMenuOpen(open => !open)}><Icon path={menuIcon} />Menu</button>
      <nav aria-label="Navigasi utama" id="landing-nav" data-open={menuOpen}>
        {profileMenu.map(([id, label, path]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><Icon path={path} />{label}</a>)}
        <button className="button compact" type="button" aria-haspopup="dialog" onClick={event => {
          const trigger = menuOpen && menuButton.current?.getClientRects().length
            ? menuButton.current : event.currentTarget;
          openRegistration(event, trigger);
          setMenuOpen(false);
        }}>{account ? registrationLabel : 'Pendaftaran demo'} <Icon path={nextArrow} /></button>
      </nav>
    </div></header>
    <main id="konten" tabIndex={-1}>
        <section className="institution-hero" id="beranda">
          <div className="shell institution-grid">
            <div>
              <p className="hero-location">Ujong Tanjong · Meureubo</p>
              <h1>Belajar di <span>Dayah ZUDI</span></h1>
              <p className="lead">Kenali program MTs, MA, dan pembinaan dayah, lihat kegiatan santri, serta pelajari tahapan penerimaan santri baru.</p>
              <div className="hero-actions">
                <button className="button" type="button" aria-haspopup="dialog" onClick={openRegistration}>{registrationLabel} <Icon path={nextArrow} /></button>
                <a className="hero-secondary" href="#pendidikan">Lihat program</a>
              </div>
            </div>
            <figure className="hero-photo">
              <img src="/images/pawai-taaruf.jpg" alt="Santri Dayah ZUDI berjalan bersama membawa spanduk pawai ta’aruf"
                width="739" height="415" fetchPriority="high" />
              <figcaption>Pawai ta’aruf santri baru Dayah ZUDI</figcaption>
            </figure>
          </div>
        </section>
        <SectionIndicator />
        <div className="profile-content">
          <section className="profile-band" id="profil"><div className="shell split">
            <figure className="profile-collage">
              <img src="/images/kegiatan-madrasah.jpg" alt="Foto bersama pada kegiatan Madrasah Aliyah Zainatul Ulum" width="1600" height="1200" loading="lazy" />
              <img src="/images/foto-bersama-dayah.jpg" alt="Foto bersama di depan panggung kegiatan dayah" width="515" height="388" loading="lazy" />
              <img src="/images/kegiatan-bersama.jpg" alt="Peserta berkumpul dalam kegiatan dayah" width="679" height="450" loading="lazy" />
              <figcaption>Dokumentasi kegiatan madrasah dan dayah</figcaption>
            </figure>
            <div>
              <h2>Mengenal ZUDI</h2>
              <p className="profile-lead">Dayah Terpadu Zainatul Ulum Diniyah Islamiyah</p>
              <p>Kenali lingkungan dayah melalui dokumentasi kegiatan dan prestasi santri. Calon wali juga dapat melihat gambaran program dan tahapan penerimaan dalam portal ini.</p>
              <ul className="profile-highlights">
                <li><a href="#pendidikan">Program pendidikan</a></li>
                <li><a href="#kabar">Kegiatan dan prestasi santri</a></li>
                <li><a href="#informasi">Panduan penerimaan</a></li>
              </ul>
              <a className="button gold" href="#kabar">Lihat kegiatan <Icon path={nextArrow} /></a>
            </div>
          </div>
          </section>
        <nav className="profile-index shell" aria-label="Bagian profil">
          {profileMenu.map(([id, label, path]) => <a key={id} href={`#${id}`}>
            <span className="menu-icon"><Icon path={path} /></span>
            <span className="shortcut-label">{label}</span>
          </a>)}
        </nav>

          <section className="institution-section" id="pendidikan">
            <div className="shell">
              <h2>Program pendidikan</h2>
              <p className="section-note">Susunan program berikut disiapkan sebagai contoh untuk presentasi.</p>
              <div className="education program-grid">
                {programs.map(([code, title, description]) => <article key={code}>
                  <span className="program-code">{code}</span>
                  <details name="program-zudi">
                    <summary>{title}<span aria-hidden="true">+</span></summary>
                    <p>{description}</p>
                  </details>
                </article>)}
              </div>
            </div>
          </section>
          <section className="institution-section" id="kabar">
            <div className="shell">
              <h2>Kehidupan dan prestasi santri</h2>
              <div className="news-grid">
                {stories.map(([file, alt, category, title, description]) => <article key={title} className="news-item">
                  <img className="news-photo" src={`/images/${file}`} alt={alt} loading="lazy" />
                  <div className="news-copy">
                    <p className="eyebrow">{category} · Contoh</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>)}
              </div>
            </div>
          </section>
          <section className="institution-section" id="informasi">
            <div className="shell admissions">
              <div className="admission-banner"><p className="eyebrow">Penerimaan santri baru · Demo</p><h2>Persiapkan pendaftaran</h2></div>
              <div className="cards">
                <article><h3>Jadwal</h3><p>Contoh gelombang 1 · Januari–Maret 2027</p></article>
                <article><h3>Persyaratan</h3><p>Biodata calon santri dan wali, serta informasi asal sekolah.</p></article>
                <article><h3>Biaya pendaftaran</h3><p>{amount} melalui simulasi BSI.</p></article>
              </div>
              <AdmissionSteps />
              <button className="button" type="button" aria-haspopup="dialog" onClick={openRegistration}>{registrationLabel} <Icon path={nextArrow} /></button>
            </div>
          </section>
          <section className="institution-section" id="faq">
            <div className="shell split">
              <div><p className="eyebrow">Panduan untuk wali</p><h2>Pertanyaan umum</h2></div>
              <div className="questions faq-cards">
                <details name="psb-faq"><summary>Bagaimana cara memulai pendaftaran?</summary><p>Buka portal PSB, buat akun demo, lalu masuk dan lengkapi biodata calon santri serta wali.</p></details>
                <details name="psb-faq"><summary>Apakah biodata bisa dilanjutkan nanti?</summary><p>Ya. Buka kembali portal di browser yang sama untuk melanjutkan draf.</p></details>
                <details name="psb-faq"><summary>Apakah saya perlu melakukan transfer?</summary><p>Seluruh pembayaran di portal ini berupa simulasi. Klik tombol simulasi untuk melihat contoh bukti pembayaran.</p></details>
              </div>
            </div>
          </section>
          <section className="institution-section" id="kontak">
            <div className="shell split">
              <div><h2>Informasi resmi ZUDI</h2></div>
              <div className="contact-links">
                <a className="location-card" href="https://maps.app.goo.gl/R5dKQUvnjgdYnULW7" target="_blank" rel="noopener noreferrer">
                  <span className="location-visual" aria-hidden="true">
                    <svg className="location-pattern" viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice">
                      <path d="M-20 163 176 78 267 98 466 16 667 32M51-20l68 76 27 154M240-20l-27 70 54 48 37 114M406-20l60 36 24 78 154 94M-10 58l129-2 94-6 253-34M140 166l164 15 186-87 156-36" fill="none" stroke="#fffdf8" strokeWidth="9" />
                      <path d="M-10 120c145-64 170 68 303 9S459 46 650 108" fill="none" stroke="#c7d9cd" strokeWidth="22" />
                      <path d="M-10 120c145-64 170 68 303 9S459 46 650 108" fill="none" stroke="#eff6ed" strokeWidth="2" />
                    </svg>
                    <span className="location-pin"><Icon path="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></span>
                    <span className="location-caption">Ilustrasi lokasi</span>
                  </span>
                  <span className="location-info">
                    <span><strong>Dayah Terpadu ZUDI</strong><small>Ujong Tanjong · Meureubo</small></span>
                    <span className="location-action">Buka Google Maps <Icon path={arrow} /><span className="sr-only"> (tab baru)</span></span>
                  </span>
                </a>
              <a className="contact-card" href="https://zudi.dayah.id/">
                <span className="contact-icon"><Icon path={profileMenu[4][2]} /></span>
                <span><strong>Kunjungi situs resmi ZUDI</strong><small>Profil lembaga dan kanal komunikasi · zudi.dayah.id</small></span>
                <Icon path={arrow} />
              </a>
              </div>
            </div>
          </section>
        </div>
    </main>
    <dialog className="registration-dialog" ref={registrationDialog} aria-labelledby="registration-title"
      onCancel={event => { if (busy) event.preventDefault(); }}
      onClose={() => setError('')}>
      <div className="registration-layout">
        <header className="registration-header">
          <img src="/images/logo-zudi.png" alt="" width="40" height="40" />
          <div><p id="registration-title">Pendaftaran santri baru</p><small>Dayah Terpadu ZUDI · Demo</small></div>
          <button className="registration-close" type="button" aria-label="Tutup pendaftaran" disabled={busy}
            onClick={() => registrationDialog.current.close()}>
            <Icon path="m6 6 12 12M18 6 6 18" />
          </button>
        </header>
        <div className="registration-scroll" ref={registrationBody}>
          <ol className="registration-steps" aria-label="Tahapan pendaftaran">
            {steps.map((step, index) => {
              const complete = index < stage || registration?.paid;
              return <li key={step} aria-current={stage === index ? 'step' : undefined} data-complete={complete || undefined}>
                <span aria-hidden="true">{complete ? '✓' : index + 1}</span>
                {step}{complete && <span className="sr-only"> selesai</span>}
              </li>;
            })}
          </ol>
          <section className="registration-content">
            <p className="registration-progress">Langkah {stage + 1} dari {steps.length}</p>
            <h2 id="judul-psb" tabIndex={-1} ref={heading} autoFocus>{[
              mode === 'register' ? 'Buat akun wali' : 'Masuk ke akun demo',
              'Lengkapi biodata', 'Tinjau pendaftaran',
              registration?.paid ? 'Bukti pembayaran simulasi' : 'Pembayaran pendaftaran',
            ][stage]}</h2>
            {error && <p role="alert" className="error">{error}</p>}
            {stage === 0 && <>
              <p>{mode === 'register' ? 'Gunakan email fiktif dan kata sandi khusus demo.' : 'Gunakan email dan kata sandi yang Anda buat untuk demo ini.'}</p>
              <div className="registration-switch" aria-label="Pilihan akun">
                <button type="button" aria-pressed={mode === 'register'} disabled={busy} onClick={() => { setMode('register'); setError(''); }}>Buat akun</button>
                <button type="button" aria-pressed={mode === 'login'} disabled={busy} onClick={() => { setMode('login'); setError(''); }}>Masuk</button>
              </div>
              <form key={mode} onSubmit={authenticate}>
                <label>Email demo<input name="email" type="email" placeholder="wali@example.test" autoComplete="email" required /></label>
                <label>Kata sandi demo<input name="password" type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} minLength={6} required /></label>
                <button className="button" disabled={busy}>{busy ? 'Memproses…' : mode === 'register' ? 'Buat akun' : 'Masuk'} <Icon path={nextArrow} /></button>
              </form>
            </>}
            {stage === 1 && <>
              <p>Draf tersimpan otomatis di browser ini. Gunakan data fiktif untuk presentasi.</p>
              <button className="quiet" onClick={() => updateAccount({ draft: example })}>Isi dengan data contoh</button>
              <form onSubmit={event => { event.preventDefault(); if (updateAccount({ review: true })) setEdit(false); }}>
                <div className="fields">{fields.map(([key, label, type = 'text']) =>
                  <label key={key}>{label}<input required type={type} pattern={type === 'tel' ? '[0-9]{8,15}' : type === 'text' ? '.*\\S.*' : undefined} value={draft[key] ?? ''} onChange={event => updateAccount({ draft: { ...draft, [key]: event.target.value }, review: false })} /></label>
                )}</div>
                <button className="button">Tinjau pendaftaran</button>
              </form>
            </>}
            {stage === 2 && <>
              <p>Periksa data calon santri dan wali sebelum mengirim pendaftaran demo.</p>
              <dl>{fields.map(([key, label]) => <React.Fragment key={key}><dt>{label}</dt><dd>{draft[key]}</dd></React.Fragment>)}</dl>
              <form onSubmit={sendRegistration}><button className="button">Kirim pendaftaran</button></form>
              <button className="quiet" onClick={() => { if (updateAccount({ review: false })) setEdit(true); }}>Ubah biodata</button>
            </>}
            {stage === 3 && <>
              <p className="notice"><strong>SIMULASI BSI</strong> · Seluruh data tagihan fiktif. Jangan lakukan transfer.</p>
              <dl>
                <dt>Nomor pendaftaran</dt><dd>PSB-{registration.code}</dd>
                <dt>Calon santri</dt><dd>{draft.student}</dd>
                <dt>Kode simulasi</dt><dd>DEMO-BSI-{registration.code}</dd>
                <dt>Biaya (Contoh)</dt><dd>{amount}</dd>
                <dt>Status</dt><dd><span className="tag">{registration.paid ? 'Lunas (Simulasi)' : 'Menunggu Pembayaran'}</span></dd>
              </dl>
              {registration.paid ? <button className="button" onClick={() => window.print()}>Cetak bukti simulasi</button> :
                <button className="button" onClick={() => updateAccount({ registration: { ...registration, paid: true } })}>Simulasikan Pembayaran Berhasil</button>}
            </>}
          </section>
        </div>
        {account && <footer className="registration-footer">
          <button className="quiet" type="button" onClick={() => {
            if (save({ ...data, email: '' })) {
              setMode('login');
              setEdit(false);
            }
          }}>Keluar dari akun demo</button>
        </footer>}
      </div>
    </dialog>
    <footer><div className="shell"><strong>Nawalogic × ZUDI</strong><span>Demo lokal · Gunakan data fiktif</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
