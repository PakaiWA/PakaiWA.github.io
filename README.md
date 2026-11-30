# PakaiWA — Developer-First WhatsApp Gateway & OTP Service

Landing page resmi dan portal dokumentasi publik untuk **PakaiWA**, dibangun menggunakan **SvelteKit** (Svelte 5 runes mode), **Tailwind CSS v4**, dan dideploy secara otomatis ke **GitHub Pages** dengan custom domain `pakaiwa.web.id`.

---

## 🚀 Fitur Landing Page
- **Hero & Value Proposition**: Narasi jelas mengenai gateway WhatsApp HTTP & deliveri OTP low-latency (&lt; 1.2 detik).
- **Interactive Code Showcase**: Snippet API REST serba guna (cURL, Node.js, Python, Golang) dengan fitur copy-to-clipboard.
- **Cloud Architecture Overview**: Visualisasi diagram alur data pesan (*Edge Gateway &rarr; Redis Queue &rarr; Distributed Workers*).
- **Tabel Paket & Harga**: Tier Free Sandbox, Pro Business, dan Enterprise.
- **Kepatuhan Legalitas Lengkap**:
  - Kebijakan Privasi (`/privacy`)
  - Syarat & Ketentuan (`/terms`)
  - Kebijakan Anti-Spam (`/anti-spam`)

---

## 🛠️ Stack Teknologi
- **Framework**: [SvelteKit](https://kit.svelte.dev/) (Svelte 5)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Static Site Adapter**: `@sveltejs/adapter-static`
- **Icons**: `lucide-svelte`
- **Hosting**: GitHub Pages (Custom domain: `pakaiwa.web.id`)
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`)

---

## 💻 Pengembangan Lokal

```bash
# Install dependensi
pnpm install

# Jalankan server pengembangan lokal
pnpm dev

# Type check
pnpm check

# Build statis untuk produksi
pnpm build

# Preview build statis
pnpm preview
```

---

## 🌐 Deployment ke GitHub Pages
Repository ini menggunakan GitHub Actions workflow (`.github/workflows/deploy.yml`).
Setiap kali ada push ke branch `main`:
1. SvelteKit mem-build seluruh route statis ke direktori `build/`.
2. File `CNAME` (`pakaiwa.web.id`) dan `.nojekyll` diikutsertakan otomatis dari `static/`.
3. GitHub Pages Actions mendeploy artefak `build/` secara langsung.
