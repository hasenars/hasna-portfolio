// Semua konten ada di sini. Isi `repo` (URL fork GitHub) dan `image` (mis. "/projects/poligizi.webp") per proyek bila sudah ada.
export const profile = {
  photo: "/foto-hasna.jpg",
  name: "Hasna Ramadhani Salim", role: "UI/UX Designer & Frontend Developer",
  email: "hasna.ramadhanisalim@gmail.com", phone: "+62 821-4156-2425", wa: "https://wa.me/6282141562425",
  github: "https://github.com/hasenars", linkedin: "https://www.linkedin.com/in/hasna-ramadhani-salim-9005483a2",
  linkedinLabel: "linkedin.com/in/hasna-ramadhani-salim-9005483a2", githubLabel: "github.com/hasenars",
  location: "Semarang / Wonosobo, Jawa Tengah", cv: "/CV_Hasna_Ramadhani_Salim.pdf",
};
export const filters = ["Semua", "Web & Frontend", "UI/UX Design", "Mobile & Lainnya"] as const;
export type Project = { id: string; title: string; short: string; year: string; context: string; cats: string[]; desc: string; role: string; problem: string; solution: string; contrib: string[]; stack: string[]; links: { label: string; url: string }[]; repo?: string; image?: string; shots: string[] };
export const featured: Project[] = [
  { id: "poligizi", repo: "", image: "/projects/poligizi.webp", title: "PoliGizi", short: "Sistem Deteksi Cerdas Status Gizi Balita dan Rekomendasinya", year: "2026", context: "Tugas Akhir", cats: ["Web & Frontend", "UI/UX Design"],
    desc: "Aplikasi web pemantauan status gizi balita berbasis rekomendasi cerdas dengan antarmuka multi-peran untuk Admin, Kader Posyandu, dan Orang Tua.",
    role: "UI/UX Designer & Frontend Developer",
    problem: "Pemantauan status gizi balita perlu data antropometri yang tercatat rapi dan hasil yang mudah dipahami oleh tiga jenis pengguna dengan kebutuhan berbeda.",
    solution: "Dashboard multi-peran dengan alur pencatatan yang sederhana serta visualisasi hasil dan rekomendasi gizi yang jelas.",
    contrib: ["Merancang antarmuka dashboard multi-peran (Admin, Kader Posyandu, Orang Tua)", "Mengembangkan komponen frontend responsif untuk pencatatan data antropometri", "Membuat tampilan visualisasi hasil rekomendasi gizi"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"], links: [{ label: "Lihat Prototipe Figma", url: "https://www.figma.com/design/jTaxvckK6Nxhr9iqG2s19z/POLIGIZI?node-id=48-2&t=BmRVxhcgGAlaN358-1" }], shots: ["/projects/poligizi-1.webp", "/projects/poligizi-2.webp"] },
  { id: "arena-karya", repo: "", image: "/projects/arena-karya.webp", title: "Arena Karya", short: "Platform Manajemen Kompetisi Multi-Event", year: "2026", context: "PBL 2 – Team Project", cats: ["Web & Frontend", "UI/UX Design"],
    desc: "Platform manajemen kompetisi terpadu untuk pengelolaan pendaftaran lomba, alur acara, dan sistem penilaian digital multi-event.",
    role: "UI/UX Designer & Frontend Developer (tim)",
    problem: "Pendaftaran, pengelolaan acara, dan penilaian lomba sering tersebar di banyak alat sehingga sulit diikuti peserta dan panitia.",
    solution: "Satu platform dengan alur navigasi yang jelas bagi peserta maupun panitia, mencakup pendaftaran sampai hasil penilaian.",
    contrib: ["Berkolaborasi merancang UI/UX dan alur navigasi peserta serta panitia", "Mengimplementasikan komponen frontend yang responsif dan konsisten", "Mendukung tampilan pendaftaran lomba, pengelolaan acara, dan hasil penilaian"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"], links: [{ label: "Kunjungi Website", url: "https://arena-karya-two.vercel.app/" }], shots: ["/projects/arena-karya-1.webp", "/projects/arena-karya-2.webp"] },
  { id: "dentalink", repo: "", image: "/projects/dentalink.webp", title: "DentaLink", short: "Aplikasi Layanan Kesehatan Gigi", year: "2025", context: "PBL 1 – Team Project", cats: ["Mobile & Lainnya", "UI/UX Design"],
    desc: "Aplikasi mobile layanan kesehatan gigi untuk mempermudah pencarian klinik, pemilihan jadwal kunjungan, dan pemesanan dokter gigi.",
    role: "UI/UX Designer & Frontend Developer Flutter (tim)",
    problem: "Mencari klinik, memilih jadwal, dan memesan dokter gigi membutuhkan beberapa langkah yang kurang praktis.",
    solution: "Aplikasi mobile dengan alur pencarian klinik, pilih jadwal, dan pesan dokter yang ringkas.",
    contrib: ["Merancang antarmuka aplikasi mobile di Figma", "Berkontribusi membangun tampilan frontend dengan Flutter", "Menjaga tata letak tetap rapi dan nyaman di perangkat mobile"],
    stack: ["Figma", "Flutter", "Dart"], links: [{ label: "Kunjungi Aplikasi", url: "https://dentalink-ku.vercel.app/" }], shots: ["/projects/dentalink-1.webp", "/projects/dentalink-2.webp"] },
];
export const others: Project[] = [
  { id: "music-mood", image: "/projects/music-mood.webp", title: "Music Mood Finder", short: "", year: "2026", context: "Rekayasa Kecerdasan Buatan", cats: ["Web & Frontend", "UI/UX Design"], desc: "Mengembangkan tampilan frontend aplikasi rekomendasi playlist lagu berbasis cerita dan mood pengguna yang terhubung dengan Gemini API.", role: "Frontend Developer", problem: "Pengguna sulit menemukan lagu yang cocok dengan suasana hatinya.", solution: "Pengguna menceritakan mood, lalu aplikasi merekomendasikan playlist melalui Gemini API.", contrib: ["Mengembangkan tampilan frontend aplikasi"], stack: ["Frontend", "Gemini API"], links: [{ label: "Lihat Desain Figma", url: "https://www.figma.com/design/UIwFHqvmVwth2V5FAe6Kv1/Opus-Motif?t=uVFYcFKdj734xFoG-1" }], shots: ["/projects/music-mood-1.webp", "/projects/music-mood-2.webp"] },
  { id: "wise", image: "/projects/wise.webp", title: "WISE: Encyclopedia Adventure", short: "", year: "2025", context: "Pemrograman Game", cats: ["Mobile & Lainnya", "UI/UX Design"], desc: "Merancang aset visual, antarmuka pengguna (game UI), dan alur interaksi pemain pada game edukasi petualangan 2D bertema Matematika, Sains, Sejarah, serta Seni & Budaya.", role: "Game UI & Visual Asset Designer", problem: "Game edukasi perlu terasa menarik sekaligus mudah dimainkan.", solution: "Game UI dan aset visual yang konsisten dengan alur interaksi pemain yang jelas.", contrib: ["Merancang aset visual", "Merancang game UI", "Merancang alur interaksi pemain"], stack: ["Game UI", "Visual Asset", "Unity"], links: [{ label: "Buka Folder Drive", url: "https://drive.google.com/drive/folders/1MCCI7iJyRmik_Ega6l3h9Ir7ifro9D5V?usp=drive_link" }], shots: ["/projects/wise-1.webp", "/projects/wise-2.webp"] },
  { id: "nebengin", image: "/projects/nebenginn.webp", title: "NEBENGIN", short: "", year: "2026", context: "Technopreneurship", cats: ["UI/UX Design"], desc: "Merancang konsep layanan ride-sharing antar-mahasiswa berbasis komunitas dengan skema tarif tetap (flat rate) beserta identitas visual dan materi presentasi produk.", role: "Product Concept & UI/UX Designer", problem: "Mahasiswa membutuhkan transportasi bersama yang terjangkau dan terpercaya.", solution: "Layanan ride-sharing komunitas antar-mahasiswa dengan tarif tetap.", contrib: ["Merancang konsep layanan", "Membuat identitas visual", "Menyusun materi presentasi produk"], stack: ["Product Concept", "UI/UX", "Branding"], links: [{ label: "Lihat Desain Figma", url: "https://www.figma.com/design/bAkKLGhVhCorej4K0XLB7j/Nebenginn?node-id=78-2&t=qJ5mOqhe08b7pEaX-1" }], shots: ["/projects/nebenginn-1.webp", "/projects/nebenginn-2.webp"] },
  { id: "modal-in", image: "/projects/modal-in.webp", title: "Modal-In", short: "", year: "2026", context: "National Excellence Competition 2026 – Team Project", cats: ["UI/UX Design"], desc: "Merancang desain antarmuka (UI/UX) untuk platform digitalisasi kemitraan dan transparansi transaksi berbasis sistem escrow.", role: "UI/UX Designer", problem: "Kemitraan dan transaksi membutuhkan proses yang transparan agar kedua pihak merasa aman.", solution: "Antarmuka platform digital yang memudahkan kemitraan dan menampilkan transaksi secara transparan melalui sistem escrow.", contrib: ["Merancang desain antarmuka (UI/UX) platform di Figma"], stack: ["Figma", "UI/UX Design"], links: [{ label: "Kunjungi Website", url: "https://soft-brioche-fb8523.netlify.app/" }], shots: ["/projects/modal-in-1.webp", "/projects/modal-in-2.webp"] },
  { id: "mental-check", image: "/projects/mental-check.webp", title: "Mental-Check App", short: "", year: "2026", context: "FKMPI Fair Essay Competition 2026 – Team Project", cats: ["UI/UX Design", "Mobile & Lainnya"], desc: "Merancang desain antarmuka aplikasi mobile self-check dan refleksi singkat kesehatan mental mahasiswa dengan pendekatan privat dan mudah digunakan.", role: "UI/UX Designer", problem: "Mahasiswa membutuhkan cara yang privat dan mudah untuk melakukan pengecekan diri serta refleksi singkat tentang kesehatan mentalnya.", solution: "Aplikasi mobile self-check dan refleksi singkat dengan antarmuka yang sederhana dan menjaga privasi pengguna.", contrib: ["Merancang desain antarmuka aplikasi mobile di Figma"], stack: ["Figma", "Mobile UI/UX"], links: [{ label: "Lihat Desain Figma", url: "https://www.figma.com/design/VeEjwYMw4qbvy4CX3dCdRB/Mental-Check?node-id=2003-1214&t=PjcYwpSvDy78joxe-1" }], shots: ["/projects/mental-check-1.webp", "/projects/mental-check-2.webp"] },
];
export const designGallery = "https://drive.google.com/drive/folders/1WC0-D9igAwey3pylTXD-ftIUwOZcznBL?usp=drive_link";
export const skills = [
  { title: "UI/UX Design", items: ["Wireframing", "Prototyping", "User Flow", "Responsive Design", "Figma"] },
  { title: "Desain Grafis & Multimedia", items: ["CorelDRAW", "Canva", "CapCut"] },
  { title: "Frontend & Mobile Development", items: ["Next.js", "React", "JavaScript/TypeScript", "HTML/CSS", "Tailwind CSS", "Flutter", "Dart"] },
  { title: "Tools & Lainnya", items: ["Jenkins (CI/CD dasar)", "Git", "GitHub", "VS Code", "Microsoft Office"] },
];
export const certs = [
  { name: "Certified Associate Big Data Analyst", issuer: "PT Solusi 247 / Datalearns247", year: "2025", id: "SCA511-2508-260133432", url: "/sertifikat/big-data-analyst.pdf", valid: "31 Januari 2030" },
  { name: "Industrial Cybersecurity Essentials", issuer: "Cisco Networking Academy", year: "2026", id: "", url: "/sertifikat/industrial-cybersecurity-essentials.pdf", valid: "" },
];
