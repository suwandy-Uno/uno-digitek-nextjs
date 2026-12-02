'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/LanguageContext';

const C = {
  navy: '#071b3b',
  blue: '#0d2f5c',
  gold: '#d4a63a',
  gold2: '#e6c26a',
  ink: '#142744',
  muted: '#5b687a',
  soft: '#f5f7fa',
  line: '#e2e8f0',
  white: '#fff',
};

const T = {
  en: {
    eyebrow: 'Beyond Technology. Focused on Business Outcomes.',
    h1: 'Make Technology a Business Advantage',
    sub: 'Transforming Technology into Business Advantage. Helping Indonesian enterprises modernize, optimize and adopt emerging technologies to stay competitive and accelerate growth.',
    cta1: 'Explore Our Solutions', cta2: 'Talk to UNO',
    about: {
      tag: 'ABOUT UNO',
      h2: 'Beyond Technology. Focused on Business Outcomes.',
      p1: 'UNO is an enterprise technology company helping businesses navigate technological change through the right solutions, expertise and execution.',
      p2: 'We connect global technology innovation with real business needs, enabling enterprises to improve efficiency, optimize investments and create new opportunities for growth.',
      cta: 'Get to know UNO',
    },
    purpose: {
      tag: 'WHY UNO EXISTS',
      h2: 'Technology Must Move the Business Forward.',
      sub: 'We exist to make the right technology useful to the business — today and as the market changes.',
      v: 'VISION', m: 'MISSION', g: 'OUR GOAL',
      vh: 'Help businesses stay ahead through technology.',
      mh: 'Bring the right technology and solutions to help businesses adapt, compete, operate efficiently and grow.',
      gh: 'Make every technology investment deliver measurable business advantage.',
    },
    solutions: {
      tag: 'OUR SOLUTIONS',
      h2: 'The Right Solutions for Real Business Priorities.',
      sub: 'From modernization and cost optimization to AI adoption and reliable operations.',
      cards: [
        { icon: '⌘', title: 'Cloud Transformation & Modernization', desc: 'Modernize infrastructure with scalable cloud architecture, strategic migration and technology modernization.' },
        { icon: '▥', title: 'Cloud Optimization & Observability', desc: 'Gain visibility, optimize technology spending and improve operational performance through intelligent observability and FinOps practices.' },
        { icon: '✳', title: 'AI & Data Transformation', desc: 'Move beyond experimentation and adopt practical AI capabilities that improve productivity and decision-making.' },
        { icon: '⚙', title: 'Managed Services', desc: 'Maintain performance, reliability and operational visibility through managed cloud and infrastructure services.' },
      ],
    },
    industries: {
      tag: 'INDUSTRIES WE SERVE',
      h2: "Supporting Indonesia's Digital Economy.",
      sub: 'Technology capabilities shaped around the needs of your industry.',
      items: [
        { label: 'Financial Services', sub: 'Banking & Insurance' },
        { label: 'Manufacturing', sub: 'Industry & Production' },
        { label: 'Logistics', sub: 'Supply Chain & Distribution' },
        { label: 'Retail', sub: 'Commerce & Consumer' },
        { label: 'Insurance', sub: 'Risk & Coverage' },
      ],
    },
    why: {
      tag: 'WHY UNO',
      h2: 'Technology That Delivers. Execution That Matters.',
      items: [
        { n: '01', h: 'Enterprise Technology Experience', p: 'We understand enterprise complexity, constraints and commercial priorities.' },
        { n: '02', h: 'Business-Focused Architecture', p: 'Every recommendation starts with a business problem and a measurable outcome.' },
        { n: '03', h: 'Independent Technology Advisory', p: 'We match solutions to the customer — not push a single platform.' },
        { n: '04', h: 'Engineering & Operational Execution', p: 'We stay accountable from planning through implementation and operations.' },
      ],
    },
    values: {
      tag: 'OUR VALUES',
      h2: 'How We Work. What We Stand For.',
      sub: 'Trust is earned through the way we advise, deliver and support our customers.',
      items: [
        { n: '01', h: 'Integrity & Honesty', p: 'We communicate transparently and make commitments we can deliver.' },
        { n: '02', h: 'Security & Confidentiality', p: 'We treat customer information and business environments with care.' },
        { n: '03', h: 'Ownership', p: 'We take responsibility for our work, decisions and customer outcomes.' },
        { n: '04', h: 'Customer First', p: 'We recommend what customers need, not simply what earns us the most margin.' },
        { n: '05', h: 'Excellence & Continuous Learning', p: 'We keep developing our expertise as technology and business needs evolve.' },
        { n: '06', h: 'Professionalism', p: 'We work with discipline, respect, accountability and consistency.' },
      ],
    },
    ecosystem: {
      tag: 'OUR TECHNOLOGY ECOSYSTEM',
      h2: 'Our Technology Ecosystem',
      sub: 'A trusted portfolio of technology solutions and strategic partners to optimize, modernize, and grow your business.',
      g1h: 'Cloud Cost & Infrastructure Optimization',
      g1p: 'Optimize cloud spending, improve infrastructure utilization, and increase operational efficiency.',
      g2h: 'Cloud & Enterprise Solutions',
      g2p: 'A complete suite of cloud, identity, AI and developer solutions for your enterprise.',
      g3h: 'Our Strategic Partners',
      g3p: 'We work with leading technology partners to deliver the right solutions for your business.',
    },
    insights: {
      tag: 'INSIGHTS',
      h2: "Ideas for What's Next.",
      cta: 'Discuss a challenge with us',
      items: [
        { label: '01 / CLOUD STRATEGY', h: 'Is your cloud environment aligned with your business priorities?' },
        { label: '02 / FINOPS & VISIBILITY', h: 'Better visibility is the first step toward better technology decisions.' },
        { label: '03 / AI ADOPTION', h: 'Moving from AI experimentation to practical business value.' },
      ],
    },
    cta: {
      tag: "LET'S START A CONVERSATION",
      h2: "Let's Build What's Next.",
      sub: 'Your next transformation starts with the right conversation.',
      btn: 'Contact Our Team',
    },
    contact: {
      tag: 'CONTACT UNO',
      h2: 'Our Office',
      sub: 'Visit our office or send us a message. Tell us what your business needs and our team will get back to you.',
      addr: 'ADDRESS', phone: 'PHONE & WHATSAPP', email: 'EMAIL', web: 'WEBSITE',
      dir: 'Get directions →', wa: 'WhatsApp us', call: 'Call us',
      hours: 'Office Hours', mf: 'Monday – Friday', sat: 'Saturday',
      closed: 'Closed on Sundays & Public Holidays',
      formTag: 'SEND AN ENQUIRY', formH: 'How can we help you?',
      formSub: 'Complete the form and send your enquiry directly to our team by email.',
      name: 'Full name *', company: 'Company *', bizEmail: 'Business email *',
      phoneF: 'Mobile / WhatsApp *', interest: "I'm interested in *",
      selectDefault: 'Select a solution',
      message: 'Tell us about your requirements *',
      privacy: 'By submitting, you agree that UNO may contact you about this enquiry.',
      submit: 'Send Enquiry', note: 'Your enquiry will be sent securely to the UNO team.',
      successH: 'Thank you for contacting UNO!',
      successP: 'Our team has received your message and will get in touch with you soon via email.',
      successNote: 'A member of our team may also contact you by phone or WhatsApp if needed.',
    },
  },
  id: {
    eyebrow: 'Melampaui Teknologi. Berfokus pada Hasil Bisnis.',
    h1: 'Jadikan Teknologi Keunggulan Bisnis',
    sub: 'Mengubah Teknologi Menjadi Keunggulan Bisnis. Membantu perusahaan Indonesia melakukan modernisasi, optimalisasi, dan mengadopsi teknologi baru agar tetap kompetitif dan mempercepat pertumbuhan.',
    cta1: 'Jelajahi Solusi Kami', cta2: 'Diskusi dengan UNO',
    about: {
      tag: 'TENTANG UNO',
      h2: 'Melampaui Teknologi. Berfokus pada Hasil Bisnis.',
      p1: 'UNO adalah perusahaan teknologi enterprise yang membantu bisnis menghadapi perubahan teknologi melalui solusi, keahlian, dan eksekusi yang tepat.',
      p2: 'Kami menghubungkan inovasi teknologi global dengan kebutuhan bisnis nyata, membantu perusahaan meningkatkan efisiensi, mengoptimalkan investasi, dan menciptakan peluang pertumbuhan baru.',
      cta: 'Kenali UNO',
    },
    purpose: {
      tag: 'ALASAN UNO HADIR',
      h2: 'Teknologi Harus Membawa Bisnis Maju.',
      sub: 'Kami hadir agar teknologi yang tepat memberi manfaat nyata bagi bisnis—hari ini dan saat pasar terus berubah.',
      v: 'VISI', m: 'MISI', g: 'TUJUAN KAMI',
      vh: 'Membantu bisnis terus unggul melalui teknologi.',
      mh: 'Menghadirkan teknologi dan solusi yang tepat agar bisnis mampu beradaptasi, bersaing, beroperasi efisien, dan tumbuh.',
      gh: 'Memastikan setiap investasi teknologi menghasilkan keunggulan bisnis yang terukur.',
    },
    solutions: {
      tag: 'SOLUSI KAMI',
      h2: 'Solusi Tepat untuk Prioritas Bisnis Nyata.',
      sub: 'Dari modernisasi dan optimasi biaya hingga adopsi AI dan operasional yang andal.',
      cards: [
        { icon: '⌘', title: 'Transformasi & Modernisasi Cloud', desc: 'Modernisasi infrastruktur melalui arsitektur cloud yang skalabel, migrasi strategis, dan modernisasi teknologi.' },
        { icon: '▥', title: 'Optimasi Cloud & Observabilitas', desc: 'Tingkatkan visibilitas, optimalkan belanja teknologi, dan kinerja operasional melalui observability dan praktik FinOps.' },
        { icon: '✳', title: 'Transformasi AI & Data', desc: 'Melangkah dari eksperimen menuju kapabilitas AI praktis yang meningkatkan produktivitas dan pengambilan keputusan.' },
        { icon: '⚙', title: 'Managed Services', desc: 'Jaga kinerja, keandalan, dan visibilitas operasional melalui layanan cloud dan infrastruktur terkelola.' },
      ],
    },
    industries: {
      tag: 'INDUSTRI YANG KAMI LAYANI',
      h2: 'Mendukung Ekonomi Digital Indonesia.',
      sub: 'Kapabilitas teknologi yang dirancang sesuai kebutuhan industri Anda.',
      items: [
        { label: 'Jasa Keuangan', sub: 'Perbankan & Asuransi' },
        { label: 'Manufaktur', sub: 'Industri & Produksi' },
        { label: 'Logistik', sub: 'Rantai Pasok & Distribusi' },
        { label: 'Ritel', sub: 'Perdagangan & Konsumer' },
        { label: 'Asuransi', sub: 'Risiko & Perlindungan' },
      ],
    },
    why: {
      tag: 'MENGAPA UNO',
      h2: 'Teknologi yang Memberikan Hasil. Eksekusi yang Bermakna.',
      items: [
        { n: '01', h: 'Pengalaman Teknologi Enterprise', p: 'Kami memahami kompleksitas, kendala, dan prioritas komersial perusahaan.' },
        { n: '02', h: 'Arsitektur Berorientasi Bisnis', p: 'Setiap rekomendasi dimulai dari masalah bisnis dan hasil yang terukur.' },
        { n: '03', h: 'Konsultasi Teknologi Independen', p: 'Kami mencocokkan solusi dengan kebutuhan pelanggan — bukan mendorong satu platform.' },
        { n: '04', h: 'Eksekusi Rekayasa & Operasional', p: 'Kami bertanggung jawab dari perencanaan hingga implementasi dan operasional.' },
      ],
    },
    values: {
      tag: 'NILAI-NILAI KAMI',
      h2: 'Cara Kami Bekerja. Apa yang Kami Perjuangkan.',
      sub: 'Kepercayaan dibangun melalui cara kami memberi saran, memberikan layanan, dan mendukung pelanggan.',
      items: [
        { n: '01', h: 'Integritas & Kejujuran', p: 'Kami berkomunikasi secara transparan dan membuat komitmen yang bisa kami penuhi.' },
        { n: '02', h: 'Keamanan & Kerahasiaan', p: 'Kami memperlakukan informasi pelanggan dan lingkungan bisnis dengan penuh kehati-hatian.' },
        { n: '03', h: 'Tanggung Jawab', p: 'Kami bertanggung jawab atas pekerjaan, keputusan, dan hasil bagi pelanggan kami.' },
        { n: '04', h: 'Pelanggan Utama', p: 'Kami merekomendasikan apa yang dibutuhkan pelanggan, bukan sekadar yang paling menguntungkan kami.' },
        { n: '05', h: 'Keunggulan & Pembelajaran Berkelanjutan', p: 'Kami terus mengembangkan keahlian seiring berkembangnya teknologi dan kebutuhan bisnis.' },
        { n: '06', h: 'Profesionalisme', p: 'Kami bekerja dengan disiplin, rasa hormat, akuntabilitas, dan konsistensi.' },
      ],
    },
    ecosystem: {
      tag: 'EKOSISTEM TEKNOLOGI KAMI',
      h2: 'Ekosistem Teknologi Kami',
      sub: 'Portofolio solusi teknologi dan mitra strategis terpercaya untuk mengoptimalkan, memodernisasi, dan mengembangkan bisnis Anda.',
      g1h: 'Optimasi Biaya Cloud & Infrastruktur',
      g1p: 'Optimalkan pengeluaran cloud, tingkatkan utilisasi infrastruktur, dan efisiensi operasional.',
      g2h: 'Solusi Cloud & Enterprise',
      g2p: 'Suite lengkap solusi cloud, identitas, AI, dan developer untuk enterprise Anda.',
      g3h: 'Mitra Strategis Kami',
      g3p: 'Kami bekerja sama dengan mitra teknologi terkemuka untuk menghadirkan solusi terbaik bagi bisnis Anda.',
    },
    insights: {
      tag: 'WAWASAN',
      h2: 'Ide untuk Langkah Selanjutnya.',
      cta: 'Diskusikan tantangan Anda dengan kami',
      items: [
        { label: '01 / STRATEGI CLOUD', h: 'Apakah lingkungan cloud Anda selaras dengan prioritas bisnis?' },
        { label: '02 / FINOPS & VISIBILITAS', h: 'Visibilitas yang lebih baik adalah langkah pertama menuju keputusan teknologi yang lebih baik.' },
        { label: '03 / ADOPSI AI', h: 'Bergerak dari eksperimen AI menuju nilai bisnis yang nyata.' },
      ],
    },
    cta: {
      tag: 'MULAI PERCAKAPAN',
      h2: 'Mari Membangun Masa Depan.',
      sub: 'Transformasi Anda dimulai dari percakapan yang tepat.',
      btn: 'Hubungi Tim Kami',
    },
    contact: {
      tag: 'HUBUNGI UNO',
      h2: 'Kantor Kami',
      sub: 'Kunjungi kantor kami atau kirim pesan. Ceritakan kebutuhan bisnis Anda dan tim kami akan menghubungi Anda.',
      addr: 'ALAMAT', phone: 'TELEPON & WHATSAPP', email: 'EMAIL', web: 'SITUS WEB',
      dir: 'Petunjuk arah →', wa: 'WhatsApp kami', call: 'Hubungi kami',
      hours: 'Jam Operasional', mf: 'Senin – Jumat', sat: 'Sabtu',
      closed: 'Tutup pada hari Minggu & Hari Libur Nasional',
      formTag: 'KIRIM PERTANYAAN', formH: 'Bagaimana kami dapat membantu?',
      formSub: 'Isi formulir dan kirim pertanyaan Anda langsung kepada tim kami melalui email.',
      name: 'Nama lengkap *', company: 'Perusahaan *', bizEmail: 'Email bisnis *',
      phoneF: 'Nomor HP / WhatsApp *', interest: 'Saya tertarik dengan *',
      selectDefault: 'Pilih solusi',
      message: 'Ceritakan kebutuhan Anda *',
      privacy: 'Dengan mengirimkan formulir, Anda menyetujui UNO menghubungi Anda terkait pertanyaan ini.',
      submit: 'Kirim Pertanyaan', note: 'Pertanyaan Anda akan dikirim dengan aman ke tim UNO.',
      successH: 'Terima kasih telah menghubungi UNO!',
      successP: 'Tim kami telah menerima pesan Anda dan akan segera menghubungi Anda melalui email.',
      successNote: 'Tim kami juga dapat menghubungi Anda melalui telepon atau WhatsApp bila diperlukan.',
    },
  },
};

const INDUSTRY_PHOTOS = [
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=85',
];

const SOLUTION_PHOTOS = [
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85',
];

function Eyebrow({ children, style }) {
  return (
    <p style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#b58218', fontSize: '12px', fontWeight: 800, letterSpacing: '.075em', marginBottom: '20px', ...style }}>
      <span style={{ display: 'inline-block', width: '34px', height: '2px', background: '#d4a63a', flexShrink: 0 }} />
      {children}
    </p>
  );
}

function ContactForm({ x }) {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const form = e.target;
    const data = {
      name: form.name.value,
      company: form.company.value,
      email: form.email.value,
      phone: form.phone.value,
      interest: form.interest.value,
      message: form.message.value,
      _subject: `New UNO website enquiry — ${form.company.value}`,
      _replyto: form.email.value,
    };
    try {
      const res = await fetch('https://formsubmit.co/ajax/sales@uno-digitek.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) { setStatus('success'); form.reset(); }
      else setStatus('error');
    } catch { setStatus('error'); }
  }

  const inputStyle = {
    width: '100%', boxSizing: 'border-box', border: '1px solid #d9e0e9',
    borderRadius: '2px', background: '#fff', padding: '13px 14px',
    color: '#1d2c42', font: '400 14px var(--font-inter)', outline: 'none',
  };
  const labelStyle = { display: 'flex', flexDirection: 'column', gap: '8px', color: C.navy, fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-inter)' };

  if (status === 'success') {
    return (
      <div style={{ padding: '34px 0 12px' }}>
        <div style={{ width: '54px', height: '54px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: '#e8f3ec', color: '#247647', fontSize: '30px', fontWeight: 700, marginBottom: '22px' }}>✓</div>
        <p style={{ fontSize: '12px', letterSpacing: '.075em', color: '#b58218', fontWeight: 800, marginBottom: '12px' }}>ENQUIRY RECEIVED</p>
        <h3 style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(24px,3vw,32px)', color: C.navy, margin: '0 0 12px' }}>{x.successH}</h3>
        <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#475569', maxWidth: '560px' }}>{x.successP}</p>
        <p style={{ fontSize: '13px', color: '#778397', marginTop: '18px' }}>{x.successNote}</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', padding: '34px 36px', boxShadow: '0 12px 34px rgba(18,42,75,.06)' }}>
      <div style={{ marginBottom: '25px' }}>
        <Eyebrow>{x.formTag}</Eyebrow>
        <h3 style={{ fontFamily: 'var(--font-manrope)', fontSize: '27px', lineHeight: 1.2, color: C.navy, margin: '0 0 9px' }}>{x.formH}</h3>
        <p style={{ fontSize: '14px', lineHeight: 1.6, color: C.muted, margin: 0 }}>{x.formSub}</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 16px' }}>
          <label style={labelStyle}><span>{x.name}</span><input name="name" type="text" autoComplete="name" placeholder="Your name" required style={inputStyle} /></label>
          <label style={labelStyle}><span>{x.company}</span><input name="company" type="text" autoComplete="organization" placeholder="Company name" required style={inputStyle} /></label>
          <label style={labelStyle}><span>{x.bizEmail}</span><input name="email" type="email" autoComplete="email" placeholder="name@company.com" required style={inputStyle} /></label>
          <label style={labelStyle}><span>{x.phoneF}</span><input name="phone" type="tel" autoComplete="tel" placeholder="+62 ..." required style={inputStyle} /></label>
          <label style={{ ...labelStyle, gridColumn: '1/-1' }}>
            <span>{x.interest}</span>
            <select name="interest" required style={inputStyle}>
              <option value="">{x.selectDefault}</option>
              <option>Cloud Transformation &amp; Modernization</option>
              <option>Cloud Optimization &amp; FinOps</option>
              <option>Observability</option>
              <option>AI &amp; Data Transformation</option>
              <option>Kubernetes Optimization</option>
              <option>eKYC &amp; Enterprise AI</option>
              <option>Managed Services</option>
              <option>Other</option>
            </select>
          </label>
          <label style={{ ...labelStyle, gridColumn: '1/-1' }}>
            <span>{x.message}</span>
            <textarea name="message" rows={5} placeholder="Briefly describe your business or technology needs..." required style={{ ...inputStyle, resize: 'vertical', minHeight: '125px', lineHeight: 1.5 }} />
          </label>
        </div>
        <p style={{ fontSize: '12px', lineHeight: 1.5, color: '#778397', margin: '17px 0 14px' }}>{x.privacy}</p>
        <button type="submit" disabled={status === 'sending'} style={{
          display: 'inline-flex', alignItems: 'center', gap: '12px', border: 0, cursor: 'pointer',
          borderRadius: '6px', padding: '13px 22px', fontWeight: 700, fontSize: '13px',
          background: C.navy, color: '#fff', fontFamily: 'var(--font-inter)', opacity: status === 'sending' ? 0.7 : 1,
        }}>
          {status === 'sending' ? '...' : x.submit}
        </button>
        {status === 'error' && <p style={{ marginTop: '12px', fontSize: '13px', color: '#c0392b' }}>Something went wrong. Please email us at sales@uno-digitek.com</p>}
        {status === 'idle' && <p style={{ fontSize: '12px', color: '#778397', marginTop: '12px' }}>{x.note}</p>}
      </form>
    </div>
  );
}

export default function Home() {
  const { lang } = useLang();
  const x = T[lang];

  const pad = { padding: '82px 5.2%' };
  const hf = { fontFamily: 'var(--font-manrope)' };
  const bf = { fontFamily: 'var(--font-inter)' };

  return (
    <main style={{ background: '#fff', color: C.ink }}>

      {/* ── HERO ── */}
      <section style={{ minHeight: '600px', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#e8f0f8' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(90deg,rgba(244,249,253,.98) 0%,rgba(244,249,253,.93) 31%,rgba(244,249,253,.45) 52%,rgba(244,249,253,.02) 75%),url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=90')`,
          backgroundSize: 'cover', backgroundPosition: 'center 48%',
        }} />
        <div style={{ position: 'relative', zIndex: 2, padding: '80px 5.2%', maxWidth: '780px' }}>
          <Eyebrow>{x.eyebrow}</Eyebrow>
          <h1 style={{ ...hf, fontSize: 'clamp(2.8rem,5.2vw,5.1rem)', lineHeight: 1.06, letterSpacing: '-.055em', fontWeight: 800, maxWidth: '650px', marginBottom: '20px', color: C.navy }}>
            {x.h1}
          </h1>
          <p style={{ ...bf, fontSize: '17px', lineHeight: 1.65, color: '#33445b', maxWidth: '570px', marginBottom: '28px' }}>{x.sub}</p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/solutions" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', borderRadius: '6px', padding: '13px 22px', fontWeight: 700, fontSize: '13px', background: C.gold, color: C.navy, ...bf }}>
              {x.cta1} <span>→</span>
            </Link>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', borderRadius: '6px', padding: '13px 22px', fontWeight: 700, fontSize: '13px', border: '1px solid #73849a', color: C.navy, background: 'rgba(255,255,255,.7)', ...bf }}>
              {x.cta2}
            </Link>
          </div>
          <p style={{ position: 'absolute', bottom: '20px', right: '5.2%', fontSize: '9px', letterSpacing: '.18em', color: '#fff', textShadow: '0 1px 8px #10243b', ...bf }}>
            Photo: Sudirman Central Business District, Jakarta
          </p>
        </div>
      </section>

      {/* ── ABOUT / INTRO ── */}
      <section id="about" style={{ padding: '0 5.2%', display: 'grid', gridTemplateColumns: '1.05fr .95fr', alignItems: 'center', gap: '6.5%', minHeight: '440px' }}>
        <div style={{ height: '350px', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85"
            alt="UNO Office"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ padding: '55px 0', maxWidth: '590px' }}>
          <Eyebrow>{x.about.tag}</Eyebrow>
          <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, letterSpacing: '-.045em', color: C.navy, marginBottom: '20px' }}>{x.about.h2}</h2>
          <p style={{ ...bf, color: C.muted, fontSize: '15px', marginBottom: '14px' }}>{x.about.p1}</p>
          <p style={{ ...bf, color: C.muted, fontSize: '15px', marginBottom: '20px' }}>{x.about.p2}</p>
          <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#a97913', textDecoration: 'none', fontSize: '13px', fontWeight: 750, ...bf }}>
            {x.about.cta} <span style={{ fontSize: '19px' }}>→</span>
          </Link>
        </div>
      </section>

      {/* ── PURPOSE ── */}
      <section id="purpose" style={{ ...pad, background: C.navy }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ marginBottom: '40px' }}>
            <Eyebrow style={{ color: C.gold }}>{x.purpose.tag}</Eyebrow>
            <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, color: '#fff', marginBottom: '12px' }}>{x.purpose.h2}</h2>
            <p style={{ ...bf, color: 'rgba(255,255,255,.6)', fontSize: '15px', maxWidth: '540px' }}>{x.purpose.sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' }}>
            {[
              { tag: x.purpose.v, text: x.purpose.vh },
              { tag: x.purpose.m, text: x.purpose.mh },
              { tag: x.purpose.g, text: x.purpose.gh },
            ].map((item, i) => (
              <article key={i} style={{ borderTop: `2px solid ${C.gold}`, paddingTop: '22px' }}>
                <span style={{ ...bf, fontSize: '11px', letterSpacing: '.12em', color: C.gold, fontWeight: 800 }}>0{i + 1} / {item.tag}</span>
                <h3 style={{ ...hf, fontSize: '18px', color: '#fff', margin: '12px 0 0', lineHeight: 1.3 }}>{item.text}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ── */}
      <section id="solutions" style={{ ...pad, background: C.soft }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '30px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <div>
              <Eyebrow>{x.solutions.tag}</Eyebrow>
              <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, color: C.navy, margin: 0 }}>{x.solutions.h2}</h2>
            </div>
            <p style={{ ...bf, maxWidth: '300px', color: C.muted, fontSize: '14px', margin: '0 0 4px' }}>{x.solutions.sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' }}>
            {x.solutions.cards.map((card, i) => (
              <article key={i} style={{ background: '#fff', boxShadow: '0 7px 24px rgba(18,42,75,.06)', border: '1px solid #edf0f4', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: '205px', backgroundImage: `url('${SOLUTION_PHOTOS[i]}')`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: '35% 0 0', background: 'linear-gradient(transparent,rgba(5,22,46,.48))' }} />
                </div>
                <div style={{ padding: '21px 20px 23px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: C.gold, fontSize: '25px', fontWeight: 700 }}>{card.icon}</span>
                  <h3 style={{ ...hf, fontSize: '18px', color: C.navy, margin: '7px 0 12px' }}>{card.title}</h3>
                  <p style={{ ...bf, fontSize: '14px', lineHeight: 1.65, color: C.muted, flex: 1, marginBottom: '8px' }}>{card.desc}</p>
                  <Link href="/solutions" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#a97913', textDecoration: 'none', fontSize: '11px', fontWeight: 750, ...bf }}>
                    Explore solution <span style={{ fontSize: '16px' }}>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section id="industries" style={{ ...pad, display: 'grid', gridTemplateColumns: '.8fr 2fr', gap: '42px', alignItems: 'center' }}>
        <div>
          <Eyebrow>{x.industries.tag}</Eyebrow>
          <h2 style={{ ...hf, fontSize: 'clamp(2rem,3vw,2.8rem)', lineHeight: 1.13, color: C.navy, marginBottom: '12px' }}>{x.industries.h2}</h2>
          <p style={{ ...bf, color: C.muted, fontSize: '14px' }}>{x.industries.sub}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '10px' }}>
          {x.industries.items.map((ind, i) => (
            <div key={i} style={{
              height: '210px', backgroundImage: `url('${INDUSTRY_PHOTOS[i]}')`, backgroundSize: 'cover', backgroundPosition: 'center',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '15px 12px',
              color: '#fff', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(7,27,59,.04),rgba(7,27,59,.84))' }} />
              <div style={{ position: 'relative' }}>
                <span style={{ ...bf, fontSize: '11px', color: '#f4d27f' }}>{ind.sub}</span>
              </div>
              <strong style={{ ...hf, fontSize: '13px', lineHeight: 1.25, position: 'relative' }}>{ind.label}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY UNO ── */}
      <section style={{ ...pad, background: '#f7f9fc', display: 'grid', gridTemplateColumns: '.85fr 2fr', gap: '50px', alignItems: 'start' }}>
        <div>
          <Eyebrow>{x.why.tag}</Eyebrow>
          <h2 style={{ ...hf, fontSize: 'clamp(2rem,3vw,2.7rem)', lineHeight: 1.13, color: C.navy, marginBottom: '8px' }}>{x.why.h2}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '22px' }}>
          {x.why.items.map((it, i) => (
            <div key={i} style={{ borderLeft: '1px solid #dbe2eb', paddingLeft: '18px' }}>
              <b style={{ ...bf, fontSize: '12px', color: C.gold }}>{it.n}</b>
              <h3 style={{ ...hf, fontSize: '15px', color: C.navy, margin: '10px 0' }}>{it.h}</h3>
              <p style={{ ...bf, fontSize: '13px', color: C.muted, lineHeight: 1.6 }}>{it.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section id="values" style={{ ...pad }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ marginBottom: '40px' }}>
            <Eyebrow>{x.values.tag}</Eyebrow>
            <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, color: C.navy, marginBottom: '12px' }}>{x.values.h2}</h2>
            <p style={{ ...bf, color: C.muted, fontSize: '15px' }}>{x.values.sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' }}>
            {x.values.items.map((v, i) => (
              <article key={i} style={{ borderTop: `1px solid ${C.line}`, paddingTop: '22px' }}>
                <b style={{ ...bf, fontSize: '12px', color: C.gold, fontWeight: 800 }}>{v.n}</b>
                <h3 style={{ ...hf, fontSize: '17px', color: C.navy, margin: '8px 0 10px' }}>{v.h}</h3>
                <p style={{ ...bf, fontSize: '14px', color: C.muted, lineHeight: 1.65, margin: 0 }}>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── ECOSYSTEM ── */}
      <section id="ecosystem" style={{ ...pad, background: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px' }}>
            <Eyebrow>{x.ecosystem.tag}</Eyebrow>
            <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, color: C.navy, marginBottom: '8px' }}>{x.ecosystem.h2}</h2>
            <p style={{ ...bf, color: C.muted, fontSize: '14px', maxWidth: '560px' }}>{x.ecosystem.sub}</p>
          </div>

          {/* Row 1: Cloud Cost & Optimization */}
          <div style={{ marginBottom: '28px', border: '1px solid #e2e8f0', background: '#fff', overflow: 'hidden' }}>
            <div style={{ background: C.soft, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.gold, flexShrink: 0 }} />
              <div>
                <h3 style={{ ...hf, fontSize: '14px', color: C.navy, margin: '0 0 2px' }}>{x.ecosystem.g1h}</h3>
                <p style={{ ...bf, fontSize: '12px', color: C.muted, margin: 0 }}>{x.ecosystem.g1p}</p>
              </div>
            </div>
            <div style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
              {[
                { src: '/images/partners/logo-usageai.png', alt: 'Usage.ai', w: 130 },
                { src: '/images/partners/logo-castai.png', alt: 'Cast.AI', w: 100 },
              ].map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.alt} src={p.src} alt={p.alt} style={{ width: p.w, height: 48, objectFit: 'contain' }} />
              ))}
            </div>
          </div>

          {/* Row 2: Cloud & Enterprise Solutions */}
          <div style={{ marginBottom: '28px', border: '1px solid #e2e8f0', background: '#fff', overflow: 'hidden' }}>
            <div style={{ background: C.soft, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.gold, flexShrink: 0 }} />
              <div>
                <h3 style={{ ...hf, fontSize: '14px', color: C.navy, margin: '0 0 2px' }}>{x.ecosystem.g2h}</h3>
                <p style={{ ...bf, fontSize: '12px', color: C.muted, margin: 0 }}>{x.ecosystem.g2p}</p>
              </div>
            </div>
            <div style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'wrap' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/partners/logo-tencent-cloud.png" alt="Tencent Cloud" style={{ width: 120, height: 56, objectFit: 'contain' }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/partners/logo-ekyc.jpg" alt="eKYC" style={{ width: 160, height: 56, objectFit: 'contain', borderRadius: '4px' }} />
            </div>
          </div>

          {/* Row 3: Strategic Partners */}
          <div style={{ border: '1px solid #e2e8f0', background: '#fff', overflow: 'hidden' }}>
            <div style={{ background: C.soft, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.gold, flexShrink: 0 }} />
              <div>
                <h3 style={{ ...hf, fontSize: '14px', color: C.navy, margin: '0 0 2px' }}>{x.ecosystem.g3h}</h3>
                <p style={{ ...bf, fontSize: '12px', color: C.muted, margin: 0 }}>{x.ecosystem.g3p}</p>
              </div>
            </div>
            <div style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/partners/logo-workbuddy.png" alt="WorkBuddy" style={{ width: 60, height: 60, objectFit: 'contain' }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/partners/logo-tokenhub.png" alt="TokenHub" style={{ width: 140, height: 52, objectFit: 'contain', borderRadius: '3px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── INSIGHTS ── */}
      <section id="insights" style={{ ...pad, background: C.soft }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '30px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <div>
              <Eyebrow>{x.insights.tag}</Eyebrow>
              <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', lineHeight: 1.13, color: C.navy, margin: 0 }}>{x.insights.h2}</h2>
            </div>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#a97913', textDecoration: 'none', fontSize: '13px', fontWeight: 750, ...bf }}>
              {x.insights.cta} <span style={{ fontSize: '19px' }}>→</span>
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '18px' }}>
            {x.insights.items.map((it, i) => (
              <div key={i} style={{ padding: '25px 24px', background: '#fff', borderTop: `2px solid ${C.gold}` }}>
                <span style={{ ...bf, fontSize: '10px', letterSpacing: '.09em', color: '#a97913', fontWeight: 800 }}>{it.label}</span>
                <h3 style={{ ...hf, fontSize: '19px', color: C.navy, margin: '16px 0 0' }}>{it.h}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section style={{ padding: '55px 5.2%', background: C.navy, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '30px', flexWrap: 'wrap' }}>
        <div>
          <p style={{ ...bf, fontSize: '12px', letterSpacing: '.075em', color: C.gold2, fontWeight: 800, marginBottom: '8px' }}>{x.cta.tag}</p>
          <h2 style={{ ...hf, fontSize: 'clamp(2.2rem,4vw,3.4rem)', color: '#fff', margin: '0 0 8px', lineHeight: 1.1 }}>{x.cta.h2}</h2>
          <p style={{ ...bf, color: '#d0d9e5', margin: 0 }}>{x.cta.sub}</p>
        </div>
        <a href="mailto:sales@uno-digitek.com" style={{
          display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
          borderRadius: '6px', padding: '13px 22px', fontWeight: 700, fontSize: '13px',
          background: C.gold, color: C.navy, minWidth: '230px', justifyContent: 'center', ...bf,
        }}>
          {x.cta.btn} <span>→</span>
        </a>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section id="contact" style={{ ...pad, background: C.soft }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ maxWidth: '650px', marginBottom: '35px' }}>
            <Eyebrow>{x.contact.tag}</Eyebrow>
            <h2 style={{ ...hf, fontSize: 'clamp(2rem,3.4vw,3.35rem)', color: C.navy, marginBottom: '12px' }}>{x.contact.h2}</h2>
            <p style={{ ...bf, color: C.muted, margin: 0 }}>{x.contact.sub}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: '55px', alignItems: 'start' }}>
            {/* Left: contact info + hours */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '25px' }}>
                {/* Address */}
                <div style={{ display: 'grid', gridTemplateColumns: '58px 1fr', gap: '18px', alignItems: 'start' }}>
                  <div style={{ width: '58px', height: '58px', border: `2px solid ${C.gold}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.navy, fontSize: '23px', background: '#fff' }}>⌖</div>
                  <div>
                    <h3 style={{ ...bf, fontSize: '12px', letterSpacing: '.1em', color: '#bd922c', margin: '0 0 8px' }}>{x.contact.addr}</h3>
                    <p style={{ ...bf, fontSize: '14px', lineHeight: 1.7, color: '#344256', margin: 0 }}>
                      Sahid Sudirman Residence<br />Office Building 2nd Floor,<br />Jl. Jend. Sudirman Kav. 86, Karet Tengsin,<br />Tanah Abang, Jakarta Pusat, 10220
                    </p>
                    <a href="https://maps.google.com/?q=Sahid+Sudirman+Residence+Office+Building+Jl+Jend+Sudirman+Kav+86+Jakarta+Pusat+10220" target="_blank" rel="noopener" style={{ display: 'inline-block', marginTop: '8px', color: '#a77b16', fontSize: '13px', fontWeight: 750, textDecoration: 'none', ...bf }}>{x.contact.dir}</a>
                  </div>
                </div>
                {/* Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: '58px 1fr', gap: '18px', alignItems: 'start' }}>
                  <div style={{ width: '58px', height: '58px', border: `2px solid ${C.gold}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.navy, fontSize: '23px', background: '#fff' }}>☎</div>
                  <div>
                    <h3 style={{ ...bf, fontSize: '12px', letterSpacing: '.1em', color: '#bd922c', margin: '0 0 8px' }}>{x.contact.phone}</h3>
                    <p style={{ ...bf, fontSize: '14px', lineHeight: 1.7, color: '#344256', margin: 0 }}>
                      <a href="https://wa.me/628158253333" target="_blank" rel="noopener" style={{ color: C.navy, fontWeight: 700, textDecoration: 'none' }}>+62 815 825 3333</a>
                    </p>
                    <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '6px' }}>
                      <a href="https://wa.me/628158253333" target="_blank" rel="noopener" style={{ color: '#a77b16', fontSize: '13px', fontWeight: 750, textDecoration: 'none', ...bf }}>{x.contact.wa}</a>
                      <a href="tel:+628158253333" style={{ color: '#a77b16', fontSize: '13px', fontWeight: 750, textDecoration: 'none', ...bf }}>{x.contact.call}</a>
                    </div>
                  </div>
                </div>
                {/* Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '58px 1fr', gap: '18px', alignItems: 'start' }}>
                  <div style={{ width: '58px', height: '58px', border: `2px solid ${C.gold}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.navy, fontSize: '23px', background: '#fff' }}>✉</div>
                  <div>
                    <h3 style={{ ...bf, fontSize: '12px', letterSpacing: '.1em', color: '#bd922c', margin: '0 0 8px' }}>{x.contact.email}</h3>
                    <p style={{ ...bf, fontSize: '14px', lineHeight: 1.7, color: '#344256', margin: 0 }}>
                      <a href="mailto:sales@uno-digitek.com" style={{ color: C.navy, fontWeight: 700, textDecoration: 'none' }}>sales@uno-digitek.com</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Office hours */}
              <div style={{ background: '#fff', padding: '30px 34px', border: '1px solid #e2e8f0', boxShadow: '0 8px 25px rgba(18,42,75,.045)' }}>
                <h3 style={{ ...hf, fontSize: '25px', color: C.navy, margin: '0 0 24px' }}>{x.contact.hours}</h3>
                <div style={{ marginBottom: '17px' }}>
                  <strong style={{ ...bf, color: '#bd922c', fontSize: '14px' }}>{x.contact.mf}</strong>
                  <p style={{ ...bf, margin: '2px 0 0', color: C.navy, fontSize: '15px' }}>8:00 am – 5:00 pm WIB</p>
                </div>
                <div style={{ marginBottom: '17px' }}>
                  <strong style={{ ...bf, color: '#bd922c', fontSize: '14px' }}>{x.contact.sat}</strong>
                  <p style={{ ...bf, margin: '2px 0 0', color: C.navy, fontSize: '15px' }}>9:00 am – 12:00 noon WIB</p>
                </div>
                <p style={{ ...bf, marginTop: '23px', color: '#8b97a8', fontWeight: 700, fontSize: '13px' }}>{x.contact.closed}</p>
              </div>
            </div>

            {/* Right: form */}
            <ContactForm x={x.contact} />
          </div>
        </div>
      </section>

    </main>
  );
}
