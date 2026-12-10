"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X, Download, ExternalLink, Copy, Check, MapPin, Phone, ArrowUp, BadgeCheck, Palette, Code2, Smartphone, ImageIcon } from "lucide-react";
import { profile, filters, featured, others, designGallery, skills, certs, type Project } from "@/data/portfolio";

const nav = [["Tentang", "tentang"], ["Proyek", "proyek"], ["Sertifikasi", "sertifikasi"], ["Kontak", "kontak"]];
const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition";
const primary = `${btn} bg-brand text-white hover:bg-brand-dark`;
const ghost = `${btn} px-4 text-ink ring-1 ring-slate-300 hover:ring-brand hover:text-brand`;
const iconBtn = "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-ink transition hover:border-brand hover:text-brand";
const secondary = `${btn} border border-slate-300 bg-white text-ink hover:border-brand hover:text-brand`;

function Section({ id, title, intro, alt, children }: { id: string; title: string; intro?: string; alt?: boolean; children: React.ReactNode }) {
  return (<section id={id} className={`border-t border-line ${alt ? "bg-mist" : "bg-white"}`}><div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
    <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    {intro && <p className="mt-3 max-w-xl text-slate-600">{intro}</p>}
    <div className="mt-10">{children}</div></div></section>);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (<header className="sticky top-0 z-40 border-b border-line bg-white/80 backdrop-blur-xl">
    <nav aria-label="Navigasi utama" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
      <a href="#" className="flex items-center gap-2.5 font-display font-extrabold" aria-label="Hasna Ramadhani Salim, ke atas halaman">
        {profile.photo ? <img src={profile.photo} alt="" className="h-8 w-8 rounded-full object-cover" /> : <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm text-white">H</span>}
        <span className="text-base sm:hidden">Hasna R. Salim</span><span className="hidden text-lg sm:inline">{profile.name}</span></a>
      <ul className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
        {nav.map(([l, id]) => <li key={id}><a href={`#${id}`} className="hover:text-brand">{l}</a></li>)}</ul>
      <div className="flex items-center gap-2">
        <a href={profile.cv} download className={`${primary} hidden sm:inline-flex`}><Download size={16} />Unduh CV</a>
        <button className="rounded-lg p-2 lg:hidden" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div></nav>
    {open && <div className="border-t border-slate-100 bg-white px-5 pb-5 lg:hidden"><ul className="flex flex-col py-2">
      {nav.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-medium">{l}</a></li>)}</ul>
      <a href={profile.cv} download className={`${primary} w-full`}><Download size={16} />Unduh CV</a></div>}
  </header>);
}

const socials = [{ I: Github, l: "GitHub Hasna", u: profile.github }, { I: Linkedin, l: "LinkedIn Hasna", u: profile.linkedin }, { I: Mail, l: "Kirim email ke Hasna", u: `mailto:${profile.email}` }];

export function Hero() {
  return (<section className="bg-white"><div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-24 lg:grid-cols-[1.25fr_0.75fr]">
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <p className="inline-flex items-center gap-2 rounded-full border border-amber-accent/40 bg-amber-accent/10 px-3 py-1 text-xs font-semibold text-amber-800">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />Terbuka untuk Kesempatan Magang • UI/UX & Frontend</p>
      <h1 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">Merancang Antarmuka Intuitif & Membangun Pengalaman Web yang Responsif.</h1>
      <p className="mt-5 max-w-xl text-lg text-slate-600">Halo, saya {profile.name} — Mahasiswa D3 Teknik Informatika Politeknik Negeri Semarang yang berfokus pada UI/UX Design serta Frontend Web & Mobile Development.</p>
      <div className="mt-7 flex flex-wrap gap-3"><a href="#proyek" className={primary}>Lihat Proyek</a><a href={profile.cv} download className={secondary}><Download size={16} />Unduh CV</a></div>
      <div className="mt-7 flex gap-3">{socials.map(({ I, l, u }) => <a key={l} href={u} target={u.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={l} title={l} className="rounded-full border border-slate-200 p-2.5 text-slate-600 hover:border-brand hover:text-brand"><I size={18} /></a>)}</div>
    </motion.div>
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="mx-auto w-full max-w-xs lg:max-w-sm">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#B2B4C5] ring-1 ring-line">
          {profile.photo ? <img src={profile.photo} alt={`Foto ${profile.name}`} className="h-full w-full object-cover" />
            : <div role="img" aria-label="Tempat foto Hasna" className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-soft to-white"><span className="font-display text-5xl font-extrabold text-brand/40 sm:text-6xl">HRS</span></div>}
        </div>
        <span className="absolute -left-3 top-8 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-md ring-1 ring-line"><Palette size={14} className="text-brand" />UI/UX Design</span>
        <span className="absolute -right-3 top-1/2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-md ring-1 ring-line"><Code2 size={14} className="text-brand" />Frontend Web</span>
        <span className="absolute -left-3 bottom-8 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-md ring-1 ring-line"><Smartphone size={14} className="text-amber-accent" />Mobile</span>
      </div></motion.div></div></section>);
}

export function About() {
  return (<Section id="tentang" title="Tentang saya" alt>
    <div className="max-w-3xl space-y-4 text-slate-700">
      <p>Saya mahasiswa D3 Teknik Informatika di Politeknik Negeri Semarang (2024 – sekarang) dengan ketertarikan kuat pada jembatan antara desain antarmuka di Figma dan implementasi kode dengan Next.js, React, dan Flutter.</p>
      <p>Saya mudah beradaptasi di lingkungan baru, teliti terhadap detail visual dan tata letak responsif, serta terbiasa berkolaborasi dalam tim lintas peran.</p></div>
    <h3 className="mt-12 font-display text-xl font-bold">Keahlian & alat</h3>
    <div className="mt-5 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">{skills.map((s) => <div key={s.title} className="bg-white p-6">
      <h4 className="font-display font-bold">{s.title}</h4><ul className="mt-3 flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand-dark">{i}</li>)}</ul></div>)}</div>
  </Section>);
}

function ProjectActions({ p, onDetail }: { p: Project; onDetail?: () => void }) {
  const main = p.links.find((l) => l.url && l.url !== "#");
  return (<div className="flex flex-wrap items-center gap-2">
    {main && <a href={main.url} target="_blank" rel="noopener noreferrer" className={primary}>{main.label}<ExternalLink size={14} /></a>}
    {onDetail && <button onClick={onDetail} className={ghost}>Detail Proyek</button>}
    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Kode ${p.title} di GitHub`} title="Lihat kode di GitHub" className={iconBtn}><Github size={18} /></a>}
  </div>);
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("a[href],button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; prev?.focus(); };
  }, [onClose]);
  const h = "font-display text-sm font-bold text-ink";
  return (<motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }}
      className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl sm:p-8">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold text-brand">{p.year} · {p.context}</p><h3 id="modal-title" className="mt-1 font-display text-2xl font-extrabold">{p.title}</h3></div>
        <button onClick={onClose} aria-label="Tutup detail proyek" className="rounded-full p-2 hover:bg-slate-100"><X /></button></div>
      <div className="mt-5 space-y-5 text-sm text-slate-700">
        <div><p className={h}>Peran</p><p>{p.role}</p></div>
        <div><p className={h}>Masalah</p><p>{p.problem}</p></div>
        <div><p className={h}>Solusi</p><p>{p.solution}</p></div>
        <div><p className={h}>Kontribusi utama</p><ul className="ml-5 list-disc space-y-1">{p.contrib.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div><p className={h}>Tech stack</p><div className="mt-1 flex flex-wrap gap-2">{p.stack.map((t) => <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">{t}</span>)}</div></div>
        <div><p className={h}>Galeri</p><div className="mt-1 grid grid-cols-2 gap-3">
          {(p.shots.length ? p.shots : ["", ""]).map((s, i) => s ? <img key={s} src={s} alt={`Tampilan ${p.title} ${i + 1}`} className="rounded-xl ring-1 ring-slate-200" /> : <div key={i} className="grid aspect-video place-items-center rounded-xl bg-mist text-xs text-slate-400 ring-1 ring-slate-200"><span className="flex items-center gap-1"><ImageIcon size={14} />Screenshot segera hadir</span></div>)}</div></div>
      </div>
      <div className="mt-6"><ProjectActions p={p} /></div>
    </motion.div></motion.div>);
}

export function Projects() {
  const [f, setF] = useState<string>("Semua");
  const [sel, setSel] = useState<Project | null>(null);
  const show = (p: Project) => f === "Semua" || p.cats.includes(f);
  const fe = featured.filter(show), ot = others.filter(show);
  return (<Section id="proyek" title="Proyek & portofolio" intro="Klik detail untuk melihat peran, masalah, solusi, dan kontribusi saya di tiap proyek.">
    <div role="tablist" aria-label="Filter proyek" className="mb-8 flex flex-wrap gap-2">{filters.map((x) => <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${f === x ? "bg-ink text-white" : "bg-mist text-slate-600 hover:bg-slate-200"}`}>{x}</button>)}</div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{fe.map((p) => (
      <article key={p.id} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
        {p.image ? <img src={p.image} alt={`Tampilan ${p.title}`} className="aspect-[16/10] w-full object-cover" /> : <div className="grid aspect-[16/10] place-items-center bg-gradient-to-br from-brand-soft to-slate-100"><span className="px-4 text-center font-display text-3xl font-extrabold text-brand/30">{p.title}</span></div>}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full bg-amber-accent/15 px-2.5 py-1 font-semibold text-amber-800">{p.context}</span><span className="text-slate-500">{p.year}</span></div>
          <h3 className="mt-3 font-display text-lg font-bold">{p.title}: {p.short}</h3>
          <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((t) => <span key={t} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs">{t}</span>)}</div>
          <div className="mt-auto pt-5"><ProjectActions p={p} onDetail={() => setSel(p)} /></div>
        </div></article>))}</div>
    {ot.length > 0 && <><h3 className="mt-14 font-display text-xl font-bold">Proyek mata kuliah & eksplorasi produk</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-3">{ot.map((p) => <article key={p.id} className="flex flex-col rounded-2xl bg-mist p-5 ring-1 ring-slate-200">
        {p.image && <img src={p.image} alt={`Tampilan ${p.title}`} loading="lazy" className="-mx-5 -mt-5 mb-4 aspect-[16/10] w-[calc(100%+2.5rem)] max-w-none rounded-t-2xl object-cover" />}
        <p className="text-xs text-slate-500">{p.year} · {p.context}</p><h4 className="mt-1 font-display font-bold">{p.title}</h4><p className="mt-2 text-sm text-slate-600">{p.desc}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((t) => <span key={t} className="rounded-md bg-white px-2 py-0.5 text-xs">{t}</span>)}</div>
        <div className="mt-auto pt-5"><ProjectActions p={p} onDetail={() => setSel(p)} /></div></article>)}</div>
      <a href={designGallery} target="_blank" rel="noopener noreferrer" className={`${secondary} mt-6`}>Buka galeri desain<ExternalLink size={14} /></a></>}
    <AnimatePresence>{sel && <ProjectModal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
  </Section>);
}

export function Certifications() {
  return (<Section id="sertifikasi" title="Sertifikasi" alt><ul className="grid gap-4 md:grid-cols-2">{certs.map((c) => <li key={c.name} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200">
    <p className="flex items-start gap-2 font-display font-bold"><BadgeCheck size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-label="Terverifikasi" />{c.name}</p>
    <p className="mt-1 text-sm text-slate-600">{c.issuer} · {c.year}</p>
    {c.id && <p className="mt-1 text-xs text-slate-500">ID: {c.id}</p>}
    {c.valid && <p className="mt-1 text-xs text-slate-500">Berlaku sampai {c.valid}</p>}
    {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Lihat sertifikat<ExternalLink size={13} /></a>}</li>)}</ul></Section>);
}

export function Contact() {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setOk(true); setTimeout(() => setOk(false), 2000); } catch { window.location.href = `mailto:${profile.email}`; } };
  const card = "flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition hover:ring-brand";
  return (<Section id="kontak" title="Tertarik Berdiskusi atau Membuka Peluang Magang?" intro="Saya siap berkontribusi dalam pengembangan antarmuka web, aplikasi mobile, maupun perancangan UI/UX. Silakan hubungi saya melalui email atau tautan berikut.">
    <div className="grid gap-3 sm:grid-cols-2">
      <button onClick={copy} className={`${card} text-left`}><Mail className="text-brand" /><span className="min-w-0 flex-1 break-all text-sm">{profile.email}</span>{ok ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} className="text-slate-400" />}<span className="sr-only">Salin email</span></button>
      <a href={profile.wa} target="_blank" rel="noopener noreferrer" className={card}><Phone className="text-brand" /><span className="text-sm">{profile.phone}</span></a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={card}><Linkedin className="text-brand" /><span className="break-all text-sm">{profile.linkedinLabel}</span></a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className={card}><Github className="text-brand" /><span className="text-sm">{profile.githubLabel}</span></a>
      <div className={`${card} sm:col-span-2`}><MapPin className="text-brand" /><span className="text-sm">{profile.location}</span></div></div>
    <div role="status" aria-live="polite" className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm text-white transition ${ok ? "opacity-100" : "pointer-events-none opacity-0"}`}>Email tersalin!</div>
  </Section>);
}

export function Footer() {
  return (<footer className="border-t border-line bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 text-sm text-slate-500">
    <p>© 2026 {profile.name}</p><a href="#" className="inline-flex items-center gap-1 font-medium hover:text-brand"><ArrowUp size={14} />Kembali ke atas</a></div></footer>);
}
