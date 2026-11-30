# Panduan Lengkap AWS Activate & Production Deployment: PakaiWA

Panduan *end-to-end* dari nol hingga siap produksi (*production*) untuk mendaftarkan **PakaiWA** (layanan HTTP WhatsApp Gateway & OTP Service) ke program **AWS Activate**, serta strategi memanfaatkan kredit AWS secara optimal untuk arsitektur *high-availability*.

---

## Fase 1: Persiapan Pra-Pendaftaran (Zero to Ready)

Tim *reviewer* AWS Activate melakukan verifikasi manual terhadap keaslian *startup* dan kesiapan produk. Pastikan seluruh poin di bawah ini sudah siap sebelum membuka formulir pendaftaran.

### 1. Kesiapan Website & Branding Produk (`pakaiwa.com` / `.id`)
Aplikasi akan **otomatis ditolak** jika website berstatus *Coming Soon*, *Under Construction*, atau hanya berupa *repo* GitHub. Pastikan halaman publik website memuat:
* **Halaman Utama (Landing Page):** Penjelasan jelas mengenai PakaiWA sebagai *HTTP WhatsApp API & OTP Delivery Service* untuk developer dan bisnis.
* **Fitur & Use Case:** Dokumentasi singkat alur pengiriman pesan WhatsApp transaksional, webhook masuk/keluar, dan pengiriman kode OTP *low-latency*.
* **Halaman Pricing / Paket:** Menampilkan skema harga (misal: *Free Tier / Sandbox*, *Starter*, *Pro / Business*).
* **Halaman Legal & Kontak:** *Privacy Policy*, *Terms of Service* (penting untuk layanan pesan/OTP agar lolos kepatuhan anti-spam AWS), serta halaman kontak dengan email resmi.
* **Dokumentasi API Publik:** Minimal satu halaman *API Reference* sederhana (misal: endpoint `POST /v1/messages` dan `POST /v1/otp/send`) untuk membuktikan produk benar-benar siap digunakan developer.

### 2. Identitas Digital & Komunikasi
* **Custom Domain Email:** Buat email resmi menggunakan domain yang sama persis dengan website utama (contoh: `kelvin@pakaiwa.id` atau `founder@pakaiwa.com`). **Jangan gunakan `@gmail.com`**.
* **Profil LinkedIn Founder & Company Page:**
  * Buat *LinkedIn Company Page* untuk **PakaiWA** dengan tautan website dan deskripsi yang konsisten.
  * Pastikan profil LinkedIn pribadi mencantumkan posisi sebagai *Founder / Co-Founder* di PakaiWA.

### 3. Persiapan Akun AWS & Builder ID
* **AWS Builder ID:** Daftar di portal AWS Startups menggunakan email pribadi (agar akses tetap aman jangka panjang). Akun ini digunakan untuk masuk ke dashboard AWS Activate.
* **AWS Account Baru (Khusus Produksi):**
  * Buat satu AWS Account baru yang bersih khusus untuk PakaiWA (catat **12-digit AWS Account ID**).
  * **Aktifkan Paid Tier Plan:** Masukkan kartu kredit/debit internasional (Visa/Mastercard) dan pastikan terverifikasi. Akun *Free Plan* tanpa metode pembayaran aktif tidak memenuhi syarat AWS Activate.
  * Aktifkan **MFA (Multi-Factor Authentication)** pada *Root User* dan buat satu *IAM Admin User* untuk operasional harian.

---

## Fase 2: Proses Pendaftaran AWS Activate

### 1. Menentukan Tier Aplikasi
* **Activate Founders ($1,000 – $5,000 kredit):** Pilih jalur ini jika PakaiWA dibangun secara mandiri (*bootstrapped* / belum didanai VC).
* **Activate Portfolio (Hingga $100,000 kredit):** Pilih jalur ini hanya jika PakaiWA tergabung dalam inkubator, akselerator, atau didanai VC mitra AWS dan kamu memiliki **Organization ID (Org ID)** resmi dari mereka. *(Catatan: Kamu bisa daftar tier Founders sekarang, lalu upgrade ke Portfolio di kemudian hari jika masuk inkubator).*

### 2. Pengisian Formulir Aplikasi
Saat mengisi form aplikasi di portal AWS Activate, gunakan referensi jawaban berikut agar selaras dengan standar evaluasi AWS:

* **Company / Product Name:** PakaiWA
* **Website URL:** `https://pakaiwa.id` *(sesuaikan dengan domain aktif)*
* **Product Stage:** *Launched / Public Beta* (pilih tahapan paling matang yang sudah bisa diakses publik).
* **Product Description (Contoh Referensi):**
  > "PakaiWA is a developer-first HTTP WhatsApp Gateway and high-reliability OTP (One-Time Password) delivery service. We provide a simple REST API and real-time webhook infrastructure that enables businesses and SaaS applications to automate transactional WhatsApp notifications, customer verification (OTP), and two-way messaging without managing complex session infrastructure."
* **Planned AWS Services (Layanan AWS yang Akan Dipakai):**
  > "Amazon ECS (Fargate) / EC2 for stateless HTTP API gateways and WhatsApp worker containers, Amazon RDS for PostgreSQL for transactional logs and tenant data, Amazon ElastiCache (Redis) for OTP rate-limiting and message queues, Amazon S3 for media storage, and Amazon CloudWatch for real-time latency monitoring."

### 3. Masa Review & Aktivasi Kredit
* Waktu verifikasi memakan waktu **5–10 hari kerja**.
* Pantau kotak masuk email domain (`kelvin@pakaiwa.id`) secara berkala—tim AWS terkadang mengirim email klarifikasi singkat mengenai model bisnis atau kepemilikan domain.
* Setelah disetujui, kredit otomatis masuk ke menu **Billing and Cost Management $\rightarrow$ Credits** pada AWS Account ID yang didaftarkan (masa berlaku umumnya 1–2 tahun).

---

## Fase 3: Guardrails Biaya (Wajib Sebelum Deploy Production)

Kredit AWS bisa habis dalam hitungan hari jika terjadi *misconfiguration* (seperti NAT Gateway yang memproses trafik media besar atau *looping* pengiriman pesan). Lakukan konfigurasi berikut segera setelah kredit aktif:

1. **Pilih Region Terdekat (`ap-southeast-3` Jakarta atau `ap-southeast-1` Singapore):**
   * Gunakan **`ap-southeast-3` (Jakarta)** untuk latensi terendah bagi pengguna Indonesia dan kepatuhan residensi data lokal, atau **`ap-southeast-1` (Singapore)** jika membutuhkan kelengkapan fitur AWS terbaru dengan harga *compute* sedikit lebih ekonomis.
2. **Pasang AWS Budgets Alert:**
   * Buat *Zero-Spend / Cost Budget* dengan ambang batas notifikasi di **25%, 50%, dan 80%** dari alokasi bulanan (misal: jika mendapat $1,000 untuk 12 bulan, pasang alert di **$20, $40, dan $65 per bulan**).
3. **Hindari Pemborosan NAT Gateway:**
   * Pada arsitektur awal, jangan tempatkan *worker* WhatsApp yang sering mengunduh/mengunggah file media di belakang *Managed NAT Gateway* berbiaya per-GB. Gunakan **VPC Gateway Endpoints** (gratis) untuk akses ke S3, atau tempatkan *outbound worker* pada *Public Subnet* dengan *Security Group* yang terkunci ketat.

---

## Fase 4: Blueprint Arsitektur Production (PakaiWA)

Karakteristik **HTTP WhatsApp & OTP Service** menuntut:
1. **Low Latency & High Availability** untuk API pengiriman OTP (tidak boleh *down* saat trafik tinggi).
2. **Stateful / Persistent Session Handling** untuk menjaga koneksi sesi WhatsApp tetap stabil.
3. **Strict Rate Limiting & Idempotency** agar OTP tidak terkirim ganda (*duplicate*) dan terhindar dari penyalahgunaan (*OTP pumping fraud*).

### Topologi Infrastruktur yang Direkomendasikan

```text
[Client / Merchant App]
         │
         ▼ (HTTPS)
[Amazon Route 53 + AWS WAF]  ──► Proteksi DDoS & Rate-limit IP untuk endpoint /otp
         │
         ▼
[Application Load Balancer (ALB)]
         │
         ├──► [API Gateway Service (ECS Fargate / EC2)] ──► Stateless REST API (/v1/otp, /v1/messages)
         │           │
         │           ├──► [Amazon ElastiCache (Redis)] ──► Queue OTP (Priority), Rate Limit, Idempotency Key
         │           │
         │           └──► [Amazon RDS PostgreSQL] ──► Data Tenant, API Keys, Status Delivery Logs
         │
         └──► [WhatsApp Session Workers (EC2 / ECS with EFS)] ──► Menjaga koneksi aktif & memproses antrean
                     │
                     └──► [Amazon S3] ──► Penyimpanan sementara media (gambar/dokumen) dengan Lifecycle 7 hari
```

### Detail Komponen Produksi & Estimasi Penggunaan Kredit

| Komponen | Layanan AWS | Spesifikasi Awal (Production Ready) | Alasan Arsitektur |
| :--- | :--- | :--- | :--- |
| **DNS & SSL** | Route 53 + ACM | Hosted Zone + Free SSL Certificate | SSL otomatis diperbarui tanpa biaya tambahan. |
| **Proteksi API** | AWS WAF + ALB | Basic Managed Rules + Rate Limiting | Mencegah *bot* melakukan *spamming* ke endpoint `/otp`. |
| **API Layer** | ECS Fargate / EC2 | 2x task (`0.5 vCPU, 1 GB RAM`) Multi-AZ | *Zero-downtime deployment* saat rilis pembaruan API. |
| **WA Worker** | EC2 (`t4g.small` / `medium`) | ARM Graviton + EBS `gp3` (atau EFS) | Instans Graviton (ARM) 20% lebih hemat biaya dan stabil untuk koneksi *long-lived*. |
| **Queue & Cache** | ElastiCache for Redis | `cache.t4g.micro` | Menyimpan TTL kode OTP (misal 5 menit), *rate limiter* per nomor tujuan, dan *priority queue* OTP agar tidak tertahan antrean pesan *broadcast*. |
| **Database** | RDS PostgreSQL | `db.t4g.micro` (Single-AZ awal, Automated Backup aktif) | Menyimpan kredensial API, saldo/kuota *tenant*, dan *audit log* pengiriman. |
| **Media Storage** | Amazon S3 | Standard + Lifecycle Rule (Auto-delete 7 hari) | Menyimpan lampiran media WhatsApp sementara sebelum diteruskan, lalu dihapus otomatis agar *storage* tetap hemat. |

---

## Fase 5: Checklist Go-Live Production

Sebelum mengarahkan trafik pelanggan asli ke infrastruktur AWS:

- [ ] **Pisahkan Jalur Antrean OTP & Pesan Reguler:** Pastikan worker memprioritaskan *queue* `otp:high_priority` di Redis agar pengiriman OTP selalu terkirim di bawah 2–3 detik meskipun ada antrean pesan promosi/notifikasi massal.
- [ ] **Implementasi Idempotency Key:** Wajibkan header `Idempotency-Key` pada endpoint `/v1/otp/send` yang disimpan di Redis selama 60 detik untuk mencegah *double-charge* dan *double-send* akibat *retry* dari klien.
- [ ] **Webhook Retry Mechanism:** Gunakan *exponential backoff* (misal: ulangi pada detik ke-5, ke-30, dan ke-120) saat mengirim status pesan (`sent`, `delivered`, `read`) ke server milik pengguna PakaiWA.
- [ ] **Database Automated Snapshot & Point-in-Time Recovery:** Pastikan backup otomatis RDS aktif setiap hari dengan retensi minimal 7 hari.
- [ ] **Health Check & Alerting:** Hubungkan **Amazon CloudWatch Alarms** ke Telegram/Slack/Email internal jika CPU worker > 80%, antrean Redis menumpuk, atau *5xx error rate* di ALB meningkat.