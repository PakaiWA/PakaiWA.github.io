<script lang="ts">
	import {
		MessageSquare,
		KeyRound,
		Webhook,
		ShieldCheck,
		Zap,
		Code2,
		CheckCircle2,
		Copy,
		ExternalLink,
		ChevronRight,
		ArrowRight,
		Terminal,
		Cpu,
		Layers,
		Check,
		Menu,
		X,
		BookOpen,
		Lock,
		Clock,
		Send,
		Users,
		Bot,
		FileText,
		BarChart3,
		HelpCircle,
		Sparkles,
		QrCode,
		RefreshCw
	} from 'lucide-svelte';

	let activeEndpoint = $state<'otp_send' | 'otp_verify' | 'messages' | 'webhooks'>('otp_send');
	let activeSnippet = $state<'curl' | 'nodejs' | 'python' | 'go'>('curl');
	let copied = $state(false);
	let mobileMenuOpen = $state(false);

	const endpointsData = {
		otp_send: {
			method: 'POST',
			path: '/v1/otp/send',
			desc: 'Kirim kode OTP instan dengan antrean prioritas tinggi dan proteksi Idempotency-Key.',
			snippets: {
				curl: `curl -X POST https://api.pakaiwa.web.id/v1/otp/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: req_89f02c4b-1234" \\
  -d '{
    "to": "6281234567890",
    "length": 6,
    "expiry_seconds": 300,
    "template": "Kode OTP PakaiWA Anda adalah: {{code}}. Rahasiakan kode ini."
  }'`,
				nodejs: `import axios from 'axios';

const res = await axios.post('https://api.pakaiwa.web.id/v1/otp/send', {
  to: '6281234567890',
  length: 6,
  expiry_seconds: 300,
  template: 'Kode OTP PakaiWA Anda adalah: {{code}}.'
}, {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
    'Idempotency-Key': 'req_89f02c4b-1234'
  }
});
console.log(res.data);`,
				python: `import requests

res = requests.post(
    "https://api.pakaiwa.web.id/v1/otp/send",
    headers={
        "Authorization": "Bearer YOUR_API_KEY",
        "Idempotency-Key": "req_89f02c4b-1234"
    },
    json={
        "to": "6281234567890",
        "length": 6,
        "expiry_seconds": 300,
        "template": "Kode OTP PakaiWA Anda adalah: {{code}}."
    }
)
print(res.json())`,
				go: `package main

import (
	"bytes"
	"net/http"
)

func main() {
	payload := []byte(\`{
		"to": "6281234567890",
		"length": 6,
		"expiry_seconds": 300,
		"template": "Kode OTP PakaiWA Anda: {{code}}."
	}\`)
	req, _ := http.NewRequest("POST", "https://api.pakaiwa.web.id/v1/otp/send", bytes.NewBuffer(payload))
	req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Idempotency-Key", "req_89f02c4b-1234")

	client := &http.Client{}
	resp, _ := client.Do(req)
	defer resp.Body.Close()
}`
			},
			response: `{
  "success": true,
  "data": {
    "otp_id": "otp_8f29d81a",
    "to": "6281234567890",
    "status": "delivered",
    "latency_ms": 840,
    "expires_at": "2026-11-30T12:05:00Z"
  }
}`
		},
		otp_verify: {
			method: 'POST',
			path: '/v1/otp/verify',
			desc: 'Verifikasi kode OTP yang dimasukkan oleh pengguna secara aman dengan hash check.',
			snippets: {
				curl: `curl -X POST https://api.pakaiwa.web.id/v1/otp/verify \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "6281234567890",
    "code": "829401"
  }'`,
				nodejs: `import axios from 'axios';

const res = await axios.post('https://api.pakaiwa.web.id/v1/otp/verify', {
  to: '6281234567890',
  code: '829401'
}, {
  headers: { 'Authorization': 'Bearer YOUR_API_KEY' }
});
console.log(res.data);`,
				python: `import requests

res = requests.post(
    "https://api.pakaiwa.web.id/v1/otp/verify",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={"to": "6281234567890", "code": "829401"}
)
print(res.json())`,
				go: `package main

import (
	"bytes"
	"net/http"
)

func main() {
	payload := []byte(\`{"to":"6281234567890","code":"829401"}\`)
	req, _ := http.NewRequest("POST", "https://api.pakaiwa.web.id/v1/otp/verify", bytes.NewBuffer(payload))
	req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
	client := &http.Client{}
	resp, _ := client.Do(req)
	defer resp.Body.Close()
}`
			},
			response: `{
  "success": true,
  "verified": true,
  "data": {
    "to": "6281234567890",
    "verified_at": "2026-11-30T12:01:14Z"
  }
}`
		},
		messages: {
			method: 'POST',
			path: '/v1/messages',
			desc: 'Kirim pesan transaksional teks, link receipt pembayaran, atau dokumen PDF lampiran invoice.',
			snippets: {
				curl: `curl -X POST https://api.pakaiwa.web.id/v1/messages \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "6281234567890",
    "type": "text",
    "body": "Halo! Pesanan #INV-1092 telah terverifikasi via PakaiWA."
  }'`,
				nodejs: `import axios from 'axios';

const res = await axios.post('https://api.pakaiwa.web.id/v1/messages', {
  to: '6281234567890',
  type: 'text',
  body: 'Halo! Pesanan #INV-1092 telah terverifikasi via PakaiWA.'
}, {
  headers: { 'Authorization': 'Bearer YOUR_API_KEY' }
});
console.log(res.data);`,
				python: `import requests

res = requests.post(
    "https://api.pakaiwa.web.id/v1/messages",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={
        "to": "6281234567890",
        "type": "text",
        "body": "Halo! Pesanan #INV-1092 telah terverifikasi."
    }
)
print(res.json())`,
				go: `package main

import (
	"bytes"
	"net/http"
)

func main() {
	payload := []byte(\`{"to":"6281234567890","type":"text","body":"Halo! Pesanan #INV-1092 telah terverifikasi."}\`)
	req, _ := http.NewRequest("POST", "https://api.pakaiwa.web.id/v1/messages", bytes.NewBuffer(payload))
	req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
	client := &http.Client{}
	resp, _ := client.Do(req)
	defer resp.Body.Close()
}`
			},
			response: `{
  "success": true,
  "data": {
    "message_id": "msg_90df21a7",
    "status": "sent",
    "to": "6281234567890",
    "timestamp": "2026-11-30T12:00:00Z"
  }
}`
		},
		webhooks: {
			method: 'EVENT',
			path: 'YOUR_SERVER/webhook/pakaiwa',
			desc: 'Payload inbound webhook yang dikirim PakaiWA ke server aplikasi Anda saat ada pesan masuk atau status update.',
			snippets: {
				curl: `# Webhook listener di server backend Anda
# PakaiWA mengirim payload ini setiap ada pesan masuk atau update deliveri status.`,
				nodejs: `// Handler Express.js
app.post('/webhook/pakaiwa', (req, res) => {
  const signature = req.headers['x-pakaiwa-signature'];
  const event = req.body;

  if (event.event === 'message.received') {
    console.log('Pesan masuk:', event.data.text);
  }
  res.status(200).send({ received: true });
});`,
				python: `# FastAPI Handler
from fastapi import FastAPI, Request

app = FastAPI()

@app.post("/webhook/pakaiwa")
async def handle_webhook(request: Request):
    data = await request.json()
    print("Received event:", data["event"])
    return {"status": "ok"}`,
				go: `// Go Handler
package main

import (
	"encoding/json"
	"net/http"
)

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	var payload map[string]interface{}
	json.NewDecoder(r.Body).Decode(&payload)
	w.WriteHeader(http.StatusOK)
}`
			},
			response: `{
  "event": "message.received",
  "timestamp": "2026-11-30T12:02:15Z",
  "data": {
    "message_id": "in_7a9c14ef",
    "from": "6289876543210",
    "type": "text",
    "text": "Halo CS, pembayaran pesanan #INV-1092 sudah berhasil!"
  }
}`
		}
	};

	function copyActiveCode() {
		navigator.clipboard.writeText(endpointsData[activeEndpoint].snippets[activeSnippet]);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	<title>PakaiWA | Developer-First HTTP WhatsApp Gateway & OTP Service</title>
	<meta name="description" content="Kirim notifikasi WhatsApp transaksional & verifikasi OTP instan via REST API modern. Scan QR sekali, auto-reconnect, smart rate limiting anti-ban, dan tanpa biaya per pesan." />
	<meta property="og:title" content="PakaiWA - Developer-First HTTP WhatsApp Gateway & OTP Service" />
	<meta property="og:description" content="PakaiWA is a developer-first HTTP WhatsApp Gateway and high-reliability OTP delivery service. We provide a simple REST API and real-time webhook infrastructure." />
	<meta property="og:url" content="https://pakaiwa.web.id" />
	<meta property="og:type" content="website" />
</svelte:head>

<!-- Header / Navigation -->
<nav class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-[68px]">
			<!-- Logo -->
			<div class="flex items-center gap-2.5">
				<a href="/" class="flex items-center gap-2.5 group">
					<img src="/logo.png" alt="PakaiWA Logo" class="w-8 h-8 rounded-lg object-cover ring-1 ring-black/5 shadow-xs" />
					<div class="flex items-baseline gap-1">
						<span class="text-[17px] font-bold tracking-tight text-slate-900 group-hover:text-[#0D7A55] transition-colors">
							Pakai<span class="text-[#0D7A55]">WA</span>
						</span>
					</div>
				</a>
				<span class="hidden sm:inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-[10.5px] font-medium text-[#0D7A55] border border-emerald-200/60 tracking-normal">
					Gateway
				</span>
			</div>

			<!-- Desktop Navigation Links -->
			<div class="hidden lg:flex items-center space-x-1 text-[13.5px] font-medium text-slate-600">
				<a href="#features" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">Cara Kerja</a>
				<a href="#use-cases" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">Use Case</a>
				<a href="#api-reference" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">REST API</a>
				<a href="https://pakaiwa.web.id/docs/#introduction" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5">
					<span>Dokumentasi</span>
					<span class="text-[10px] font-mono font-semibold bg-emerald-100 text-[#0D7A55] px-1.5 py-0.5 rounded leading-none">v1</span>
				</a>
				<a href="#comparison" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">Keunggulan</a>
				<a href="#architecture" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">Arsitektur Cloud</a>
				<a href="#pricing" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">Harga</a>
				<a href="#faq" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">FAQ</a>
			</div>

			<!-- Action Buttons -->
			<div class="hidden md:flex items-center space-x-2">
				<a href="https://pakaiwa.web.id/docs/#introduction" class="text-[13px] font-medium text-slate-600 hover:text-slate-900 px-3.5 py-2 rounded-lg hover:bg-slate-50 transition-colors">
					API Docs
				</a>
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20mencoba%20HTTP%20WhatsApp%20Gateway"
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-1.5 rounded-full bg-[#0D7A55] px-4.5 py-2 text-[13px] font-semibold text-white hover:bg-[#0A6242] shadow-xs hover:shadow transition-all"
				>
					<span>Mulai Sekarang</span>
					<ArrowRight class="w-3.5 h-3.5" />
				</a>
			</div>

			<!-- Mobile menu button -->
			<div class="lg:hidden flex items-center">
				<button
					type="button"
					onclick={() => mobileMenuOpen = !mobileMenuOpen}
					class="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
					aria-label="Toggle menu"
				>
					{#if mobileMenuOpen}
						<X class="w-5 h-5" />
					{:else}
						<Menu class="w-5 h-5" />
					{/if}
				</button>
			</div>
		</div>
	</div>

	<!-- Mobile Dropdown -->
	{#if mobileMenuOpen}
		<div class="lg:hidden px-4 pt-2 pb-5 space-y-1 bg-white border-b border-slate-200">
			<a href="#features" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">Cara Kerja</a>
			<a href="#use-cases" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">Use Case</a>
			<a href="#api-reference" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">REST API</a>
			<a href="https://pakaiwa.web.id/docs/#introduction" onclick={() => mobileMenuOpen = false} class="flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">
				<span>Dokumentasi</span>
				<span class="text-[10px] font-mono font-semibold bg-emerald-100 text-[#0D7A55] px-1.5 py-0.5 rounded">v1</span>
			</a>
			<a href="#comparison" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">Keunggulan</a>
			<a href="#architecture" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">Arsitektur Cloud</a>
			<a href="#pricing" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">Harga</a>
			<a href="#faq" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">FAQ</a>
			<div class="pt-2">
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA"
					target="_blank"
					rel="noreferrer"
					class="block w-full text-center py-2.5 rounded-full font-semibold bg-[#0D7A55] text-white text-[13.5px]"
				>
					Mulai Sekarang
				</a>
			</div>
		</div>
	{/if}
</nav>

<!-- Hero Section (Clean Convia Style & Honest Value Prop) -->
<section class="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="max-w-3xl mx-auto text-center">
			<!-- Tag Badge -->
			<span class="inline-flex items-center gap-1.5 rounded-full bg-[#ECF7F2] px-3.5 py-1 text-[12px] font-semibold text-[#0D7A55] mb-6">
				<Sparkles class="w-3.5 h-3.5" />
				Developer-First WhatsApp Gateway &bull; High Reliability
			</span>

			<!-- Main Heading -->
			<h1 class="font-extrabold text-[2.35rem] sm:text-[3.25rem] lg:text-[3.75rem] tracking-[-0.035em] leading-[1.08] text-[#111827] mb-6">
				HTTP WhatsApp API Gateway <br class="hidden sm:inline" />
				<span class="text-[#0D7A55]">Mulai Rp49rb/bulan</span>
			</h1>

			<!-- Subtitle -->
			<p class="text-[1.05rem] sm:text-[1.15rem] text-[#6B7280] leading-relaxed mb-8 max-w-2xl mx-auto">
				Solusi kirim pesan notifikasi transaksional &amp; OTP WhatsApp instan lewat REST API. Cukup scan QR dengan nomor sendiri, bebas biaya per pesan, dan tanpa ribet kelola sesi server.
			</p>

			<!-- Action Buttons -->
			<div class="flex flex-wrap gap-3 justify-center">
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20ingin%20mencoba%20WhatsApp%20Gateway"
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-2 rounded-full bg-[#0D7A55] px-7 h-[48px] text-[15px] font-semibold text-white hover:bg-[#0A6242] shadow-sm transition-all"
				>
					Coba Sekarang
					<ArrowRight class="w-4 h-4" />
				</a>
				<a
					href="#pricing"
					class="inline-flex items-center gap-2 rounded-full border border-black/[0.15] bg-white px-7 h-[48px] text-[15px] font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors"
				>
					Lihat Paket &amp; Harga
				</a>
			</div>

			<!-- Metrics Bar / Stats Row -->
			<div class="mt-14 pt-10 border-t border-black/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">Rp 0</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">Biaya Per Pesan (Pakai Kuota Sendiri)</div>
				</div>
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">&lt; 1.2s</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">Latensi Pengiriman Prioritas OTP</div>
				</div>
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">Auto</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">Auto-Reconnect Sesi Cloud</div>
				</div>
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">99.9%</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">SLA Ketersediaan Multi-Zona</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- 3 Steps Section (Mulai dalam 3 Langkah) -->
<section id="features" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06] scroll-mt-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-12">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Mudah &amp; Cepat</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Mulai dalam 3 Langkah Mudah
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				Automasi pesan WhatsApp dari server aplikasi Anda tanpa harus setup Chrome headless atau library rumit.
			</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">1</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">Daftar &amp; Dapatkan API Key</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					Buat akun di PakaiWA dan generate Bearer API Key Anda secara instan dari dashboard.
				</p>
			</div>

			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">2</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">Scan QR WhatsApp</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					Scan QR code langsung dari aplikasi WhatsApp di HP Anda seperti menghubungkan WhatsApp Web biasa. Selesai dalam 30 detik!
				</p>
			</div>

			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">3</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">Panggil HTTP REST API</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					Kirim pesan, OTP, atau terima balasan chat lewat webhook menggunakan bahasa pemrograman favorit Anda.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Use Cases Section (Cocok untuk Berbagai Kebutuhan Bisnis) -->
<section id="use-cases" class="py-16 md:py-24 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-14">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Solusi Teruji</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Cocok untuk Berbagai Kebutuhan Bisnis
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				Tingkatkan kecepatan verifikasi pelanggan dan automasi sistem internal dengan REST API yang andal.
			</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<KeyRound class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">OTP &amp; Verifikasi Akun</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					Kirim kode OTP login, registrasi, atau reset password dengan latensi sub-detik dan rate limiting proteksi bot fraud.
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<FileText class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">Notifikasi Transaksi</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					Kirim bukti transaksi otomatis, reminder tagihan, resi pengiriman, hingga file invoice PDF langsung ke chat pembeli.
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<Users class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">Customer Service &amp; Alert</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					Kirim alert server internal ke grup WhatsApp atau hubungkan chatbot buatan Anda sendiri via webhook dua arah.
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<Send class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">Pengingat &amp; Broadcast</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					Kirim pengingat jadwal, informasi keanggotaan, atau broadcast pesan dengan fitur delay otomatis (smart pacing) anti-ban.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Interactive API Code Showcase (Kirim Pesan WhatsApp dalam 3 Baris Kode) -->
<section id="api-reference" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-10">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Dibangun untuk Developer</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Kirim Pesan WhatsApp dalam 3 Baris Kode
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				REST API standar dengan autentikasi Bearer token, respon JSON terstruktur, dan dukungan berbagai bahasa pemrograman.
			</p>
		</div>

		<!-- Endpoint Selector Buttons -->
		<div class="flex flex-wrap items-center justify-center gap-2 mb-6">
			<button
				type="button"
				onclick={() => activeEndpoint = 'otp_send'}
				class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 {activeEndpoint === 'otp_send' ? 'bg-[#0D7A55] text-white shadow-sm' : 'bg-white text-[#4B5563] border border-black/[0.08] hover:bg-[#F3F4F6]'}"
			>
				<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded {activeEndpoint === 'otp_send' ? 'bg-white/20 text-white font-bold' : 'bg-[#ECF7F2] text-[#0D7A55]'}">POST</span>
				/v1/otp/send
			</button>

			<button
				type="button"
				onclick={() => activeEndpoint = 'otp_verify'}
				class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 {activeEndpoint === 'otp_verify' ? 'bg-[#0D7A55] text-white shadow-sm' : 'bg-white text-[#4B5563] border border-black/[0.08] hover:bg-[#F3F4F6]'}"
			>
				<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded {activeEndpoint === 'otp_verify' ? 'bg-white/20 text-white font-bold' : 'bg-[#ECF7F2] text-[#0D7A55]'}">POST</span>
				/v1/otp/verify
			</button>

			<button
				type="button"
				onclick={() => activeEndpoint = 'messages'}
				class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 {activeEndpoint === 'messages' ? 'bg-[#0D7A55] text-white shadow-sm' : 'bg-white text-[#4B5563] border border-black/[0.08] hover:bg-[#F3F4F6]'}"
			>
				<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded {activeEndpoint === 'messages' ? 'bg-white/20 text-white font-bold' : 'bg-[#ECF7F2] text-[#0D7A55]'}">POST</span>
				/v1/messages
			</button>

			<button
				type="button"
				onclick={() => activeEndpoint = 'webhooks'}
				class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 {activeEndpoint === 'webhooks' ? 'bg-[#0D7A55] text-white shadow-sm' : 'bg-white text-[#4B5563] border border-black/[0.08] hover:bg-[#F3F4F6]'}"
			>
				<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded {activeEndpoint === 'webhooks' ? 'bg-white/20 text-white font-bold' : 'bg-[#ECF7F2] text-[#0D7A55]'}">EVENT</span>
				Webhook Inbound
			</button>
		</div>

		<!-- Terminal Box with Slate Dark Theme for readability -->
		<div class="rounded-[22px] bg-[#0F172A] border border-slate-800 shadow-xl overflow-hidden max-w-5xl mx-auto">
			<!-- Header Bar -->
			<div class="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 bg-slate-900 border-b border-slate-800 gap-3">
				<div class="flex items-center gap-3">
					<div class="flex gap-1.5">
						<div class="w-3 h-3 rounded-full bg-rose-500/80"></div>
						<div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
						<div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
					</div>
					<div class="flex items-center gap-2 font-mono text-xs sm:text-sm">
						<span class="font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20">{endpointsData[activeEndpoint].method}</span>
						<span class="text-slate-200 font-medium">{endpointsData[activeEndpoint].path}</span>
					</div>
				</div>

				<!-- Language tabs -->
				<div class="flex items-center gap-1">
					{#each (['curl', 'nodejs', 'python', 'go'] as const) as lang}
						<button
							type="button"
							onclick={() => activeSnippet = lang}
							class="px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all {activeSnippet === lang ? 'bg-[#10B981] text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}"
						>
							{lang}
						</button>
					{/each}
				</div>
			</div>

			<!-- Endpoint description bar -->
			<div class="px-6 py-2.5 bg-slate-900/60 border-b border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
				<span>{endpointsData[activeEndpoint].desc}</span>
				<a href="https://pakaiwa.web.id/docs/#introduction" class="text-[#10B981] hover:underline font-medium inline-flex items-center gap-1 shrink-0 ml-4">
					Buka Docs Lengkap &rarr;
				</a>
			</div>

			<!-- Code Grid -->
			<div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
				<!-- Request Snippet -->
				<div class="lg:col-span-7 relative p-5">
					<div class="flex items-center justify-between mb-2 text-xs text-slate-500 font-mono">
						<span>// REQUEST PAYLOAD ({activeSnippet.toUpperCase()})</span>
						<button
							type="button"
							onclick={copyActiveCode}
							class="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
						>
							{#if copied}
								<Check class="w-3.5 h-3.5 text-[#10B981]" />
								<span class="text-[#10B981]">Tersalin</span>
							{:else}
								<Copy class="w-3.5 h-3.5" />
								<span>Salin</span>
							{/if}
						</button>
					</div>
					<pre class="text-xs sm:text-sm font-mono text-[#6EE7B7] overflow-x-auto leading-relaxed py-1"><code>{endpointsData[activeEndpoint].snippets[activeSnippet]}</code></pre>
				</div>

				<!-- Response Snippet -->
				<div class="lg:col-span-5 p-5 bg-slate-950/70">
					<div class="flex items-center justify-between mb-2 text-xs text-slate-500 font-mono">
						<span>// RESPONSE (200 OK)</span>
						<span class="text-[#10B981] text-[11px] font-semibold">&bull; application/json</span>
					</div>
					<pre class="text-xs sm:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed py-1"><code>{endpointsData[activeEndpoint].response}</code></pre>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Comparison Table Section (Keunggulan PakaiWA) -->
<section id="comparison" class="py-16 md:py-24 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-12">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Transparan &amp; Efisien</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Kenapa Memilih PakaiWA?
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				Perbandingan langsung antara HTTP Gateway PakaiWA dengan setup server mandiri atau BSP mahal.
			</p>
		</div>

		<div class="overflow-x-auto rounded-[22px] border border-black/[0.08] bg-white shadow-sm max-w-4xl mx-auto">
			<table class="w-full text-sm text-left border-collapse">
				<thead>
					<tr class="border-b border-black/[0.08] bg-[#F9FAFB] text-xs font-bold uppercase tracking-wider text-[#374151]">
						<th class="px-6 py-4">Fitur &amp; Kriteria</th>
						<th class="px-6 py-4 text-[#0D7A55] bg-[#ECF7F2]/60">PakaiWA Gateway</th>
						<th class="px-6 py-4 text-[#6B7280]">Setup VPS Mandiri (Self-Hosted)</th>
						<th class="px-6 py-4 text-[#6B7280]">Official BSP / Cloud API</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-black/[0.06] text-xs sm:text-sm">
					<tr>
						<td class="px-6 py-4 font-semibold text-[#111827]">Biaya Per Pesan</td>
						<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">Rp 0 (Unlimited Transaksional)</td>
						<td class="px-6 py-4 text-[#374151]">Rp 0 (Namun repot maintain)</td>
						<td class="px-6 py-4 text-[#EF4444]">Rp 400 – Rp 800 per pesan (Mahal)</td>
					</tr>
					<tr>
						<td class="px-6 py-4 font-semibold text-[#111827]">Kemudahan Setup</td>
						<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">Scan QR Langsung Konek (1 Menit)</td>
						<td class="px-6 py-4 text-[#EF4444]">Rumit (Setup Docker, Node, Chrome)</td>
						<td class="px-6 py-4 text-[#EF4444]">Verifikasi Facebook Business rumit</td>
					</tr>
					<tr>
						<td class="px-6 py-4 font-semibold text-[#111827]">Proteksi Sesi &amp; Auto-Reconnect</td>
						<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">Otomatis di Cloud Cluster Terisolasi</td>
						<td class="px-6 py-4 text-[#EF4444]">Sering terputus / butuh restart manual</td>
						<td class="px-6 py-4 text-[#0D7A55]">Otomatis</td>
					</tr>
					<tr>
						<td class="px-6 py-4 font-semibold text-[#111827]">Smart Pacing Anti-Ban</td>
						<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">Tersedia (Rate Limiter Algoritmik)</td>
						<td class="px-6 py-4 text-[#EF4444]">Harus buat algoritma sendiri</td>
						<td class="px-6 py-4 text-[#374151]">Tidak perlu</td>
					</tr>
					<tr>
						<td class="px-6 py-4 font-semibold text-[#111827]">Dedicated OTP Priority Queue</td>
						<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">Ya (Redis Queue &lt; 1.2 Detik)</td>
						<td class="px-6 py-4 text-[#6B7280]">Tergantung spek VPS</td>
						<td class="px-6 py-4 text-[#0D7A55]">Ya (Template khusus)</td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</section>

<!-- Cloud Architecture Section -->
<section id="architecture" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
			<div>
				<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">High Availability Architecture</span>
				<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
					Infrastruktur Cloud Multi-Zona Terisolasi
				</h2>
				<p class="mt-4 text-[#6B7280] text-sm leading-relaxed">
					PakaiWA beroperasi di atas kluster cloud multi-zona yang terisolasi dengan penanganan kegagalan otomatis (*auto-failover*). Menjamin privasi data dan ketersediaan layanan 24/7.
				</p>

				<div class="mt-8 space-y-4">
					<div class="p-4 rounded-xl bg-white border border-black/[0.06] shadow-sm flex items-start gap-3">
						<div class="p-2 rounded-lg bg-[#ECF7F2] text-[#0D7A55]">
							<ShieldCheck class="w-5 h-5" />
						</div>
						<div>
							<h4 class="text-sm font-bold text-[#111827]">Edge Protection &amp; Load Balancing</h4>
							<p class="text-xs text-[#6B7280] mt-1">Proteksi DDoS, mitigasi bot OTP pumping fraud, dan TLS termination otomatis.</p>
						</div>
					</div>

					<div class="p-4 rounded-xl bg-white border border-black/[0.06] shadow-sm flex items-start gap-3">
						<div class="p-2 rounded-lg bg-[#ECF7F2] text-[#0D7A55]">
							<Zap class="w-5 h-5" />
						</div>
						<div>
							<h4 class="text-sm font-bold text-[#111827]">In-Memory Queue (Redis) &amp; Relational Store</h4>
							<p class="text-xs text-[#6B7280] mt-1">Antrean pesan prioritas berlatensi &lt; 10ms untuk kode OTP, serta pencatatan audit log terstruktur.</p>
						</div>
					</div>

					<div class="p-4 rounded-xl bg-white border border-black/[0.06] shadow-sm flex items-start gap-3">
						<div class="p-2 rounded-lg bg-[#ECF7F2] text-[#0D7A55]">
							<Cpu class="w-5 h-5" />
						</div>
						<div>
							<h4 class="text-sm font-bold text-[#111827]">Stateless Containers &amp; Dedicated Workers</h4>
							<p class="text-xs text-[#6B7280] mt-1">Komputasi elastis yang melakukan auto-scaling dinamis sesuai volume pengiriman pesan.</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Topologi Flow Diagram -->
			<div class="p-6 sm:p-8 rounded-[22px] bg-white border border-black/[0.08] shadow-sm">
				<h3 class="text-sm font-bold text-[#111827] mb-5 flex items-center justify-between">
					<span>Topologi Alur Data Pesan</span>
					<span class="text-[11px] font-mono text-[#0D7A55] bg-[#ECF7F2] px-2 py-0.5 rounded font-bold">End-to-End</span>
				</h3>

				<div class="space-y-3 font-mono text-xs">
					<div class="p-3 rounded-xl bg-[#FAFAFB] border border-black/[0.06] flex items-center justify-between">
						<span class="text-[#374151] font-sans font-medium">1. Client / Merchant App</span>
						<span class="text-[#0D7A55] font-bold">HTTPS POST /v1/otp</span>
					</div>
					<div class="flex justify-center text-[#9CA3AF]">↓</div>
					<div class="p-3 rounded-xl bg-[#FAFAFB] border border-black/[0.06] flex items-center justify-between">
						<span class="text-[#374151] font-sans font-medium">2. API Gateway &amp; WAF</span>
						<span class="text-[#0D7A55] font-bold">Rate-Limit &amp; Anti-Bot</span>
					</div>
					<div class="flex justify-center text-[#9CA3AF]">↓</div>
					<div class="p-3 rounded-xl bg-[#FAFAFB] border border-black/[0.06] flex items-center justify-between">
						<span class="text-[#374151] font-sans font-medium">3. Load Balancer</span>
						<span class="text-[#4B5563]">TLS Termination</span>
					</div>
					<div class="flex justify-center text-[#9CA3AF]">↓</div>
					<div class="grid grid-cols-2 gap-2">
						<div class="p-3 rounded-xl bg-[#FAFAFB] border border-black/[0.06] text-center">
							<div class="font-bold text-[#111827] font-sans text-xs">Stateless Gateway</div>
							<div class="text-[10px] text-[#6B7280]">Auto-Scaling API</div>
						</div>
						<div class="p-3 rounded-xl bg-[#FAFAFB] border border-black/[0.06] text-center">
							<div class="font-bold text-[#111827] font-sans text-xs">Redis Cluster</div>
							<div class="text-[10px] text-[#0D7A55] font-bold">Priority Queue</div>
						</div>
					</div>
					<div class="flex justify-center text-[#9CA3AF]">↓</div>
					<div class="p-3 rounded-xl bg-[#ECF7F2] border border-[#0D7A55]/30 flex items-center justify-between">
						<span class="text-[#0D7A55] font-bold font-sans">4. User Device (WhatsApp)</span>
						<span class="text-[#0D7A55] font-bold">&lt; 1.2s Terkirim ✅</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Pricing Section -->
<section id="pricing" class="py-16 md:py-24 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-12">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Harga Terjangkau</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Langganan Flat Bulanan, Tanpa Biaya Per Pesan
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				Semua paket termasuk akses REST API lengkap, webhooks realtime, dan auto-reconnect.
			</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
			<!-- STARTER PLAN -->
			<div class="rounded-[22px] bg-white border border-black/[0.08] p-7 flex flex-col justify-between shadow-sm">
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">STARTER</h3>
					<p class="text-xs text-[#6B7280] mb-4">Untuk startup &amp; pengujian awal</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">Rp49.000</span>
						<span class="text-xs text-[#6B7280]">/bulan</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>1 Nomor WhatsApp terkoneksi</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Akses REST API &amp; Webhook</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Dedicated OTP Engine</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Tanpa Biaya Per Pesan</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Dukungan Komunitas Discord</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Starter"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#ECF7F2] text-[#0D7A55] hover:bg-[#D2EDE0] h-11 px-5 transition-colors"
				>
					Pilih STARTER
				</a>
			</div>

			<!-- PRO PLAN -->
			<div class="rounded-[22px] bg-white ring-2 ring-[#0D7A55] p-7 flex flex-col justify-between shadow-md relative">
				<span class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0D7A55] text-white text-[11px] font-bold uppercase tracking-wider">
					Paling Populer
				</span>
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">PRO</h3>
					<p class="text-xs text-[#6B7280] mb-4">Untuk bisnis &amp; SaaS aktif</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">Rp149.000</span>
						<span class="text-xs text-[#6B7280]">/bulan</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span class="font-semibold text-[#111827]">Unlimited Pesan Transaksional*</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Prioritas Antrean OTP &lt; 1.2 detik</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Webhook Forwarding + Auto-Retry</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Smart Anti-Ban Rate Limiter</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Customer Support WhatsApp 1-on-1</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Pro"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#0D7A55] text-white hover:bg-[#0A6242] h-11 px-5 shadow-sm transition-colors"
				>
					Pilih PRO
				</a>
			</div>

			<!-- BUSINESS PLAN -->
			<div class="rounded-[22px] bg-white border border-black/[0.08] p-7 flex flex-col justify-between shadow-sm">
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">BUSINESS</h3>
					<p class="text-xs text-[#6B7280] mb-4">Untuk enterprise &amp; trafik tinggi</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">Rp299.000</span>
						<span class="text-xs text-[#6B7280]">/bulan</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Semua Fitur di Paket PRO</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Dedicated Worker Cluster</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Garansi SLA Uptime 99.95%</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Multi Nomor &amp; Custom RPS</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>Technical Account Manager 24/7</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Business"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#ECF7F2] text-[#0D7A55] hover:bg-[#D2EDE0] h-11 px-5 transition-colors"
				>
					Pilih BUSINESS
				</a>
			</div>
		</div>

		<p class="text-xs text-[#6B7280] text-center mt-8 max-w-2xl mx-auto leading-relaxed">
			*PakaiWA menerapkan prinsip Fair Usage Policy (FUP) untuk menjaga keandalan antrean dan melindungi nomor Anda dari pelaporan spam berlebihan.
		</p>
	</div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06]">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">Pusat Informasi</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				Pertanyaan yang Sering Ditanyakan
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">Semua hal yang perlu Anda ketahui tentang PakaiWA Gateway.</p>
		</div>

		<div class="space-y-4">
			<div class="p-6 rounded-[18px] bg-white border border-black/[0.06] shadow-sm">
				<h3 class="text-base font-bold text-[#111827]">Bagaimana cara kerja koneksi nomor WhatsApp di PakaiWA?</h3>
				<p class="mt-2 text-sm text-[#4B5563] leading-relaxed">
					Sangat praktis! Anda cukup login ke dashboard PakaiWA, buka menu perangkat, lalu scan QR Code menggunakan aplikasi WhatsApp resmi di ponsel Anda (seperti menyambungkan WhatsApp Web/Multi-Device). Worker kami di cloud cluster akan menjaga koneksi sesi Anda tetap aktif.
				</p>
			</div>

			<div class="p-6 rounded-[18px] bg-white border border-black/[0.06] shadow-sm">
				<h3 class="text-base font-bold text-[#111827]">Apakah ada risiko nomor terblokir (*banned*)?</h3>
				<p class="mt-2 text-sm text-[#4B5563] leading-relaxed">
					Untuk pesan transaksional (seperti kode OTP, konfirmasi pesanan, struk belanja yang memang diminta oleh penerima), risiko sangat minim. PakaiWA juga melengkapi antrean dengan <em>smart pacing rate limiter</em> dan <em>jitter delay</em> otomatis. Kami melarang keras penggunaan layanan untuk broadcast spam ke nomor acak tanpa izin.
				</p>
			</div>

			<div class="p-6 rounded-[18px] bg-white border border-black/[0.06] shadow-sm">
				<h3 class="text-base font-bold text-[#111827]">Apakah server saya harus aktif terus untuk menerima balasan chat?</h3>
				<p class="mt-2 text-sm text-[#4B5563] leading-relaxed">
					Tidak perlu khawatir. Jika server Anda sempat mengalami kendala jaringan, worker webhook PakaiWA memiliki fitur <strong>auto-retry</strong> dengan algoritma <em>exponential backoff</em> sehingga event pesan masuk tidak langsung hilang.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Call to Action Banner (Siap Otomasi Pesan WhatsApp Anda?) -->
<section class="py-16 md:py-20 bg-white">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="p-8 sm:p-12 rounded-[24px] bg-[#ECF7F2] border border-[#D2EDE0] text-center">
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#0D7A55] tracking-tight">
				Siap Otomasi Pesan WhatsApp Anda?
			</h2>
			<p class="text-sm sm:text-base text-[#374151] mt-3 max-w-xl mx-auto leading-relaxed">
				Tinggalkan setup server headless yang rumit dan mudah putus. Gunakan PakaiWA Gateway sekarang juga &mdash; cukup scan QR dan kirim pesan via REST API dalam hitungan menit.
			</p>
			<div class="mt-8 flex flex-wrap gap-3 justify-center">
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20siap%20mencoba%20WhatsApp%20Gateway"
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-2 rounded-full bg-[#0D7A55] px-8 h-[46px] text-sm font-semibold text-white hover:bg-[#0A6242] shadow-sm transition-all"
				>
					Mulai Sekarang &mdash; Mulai Rp49rb
					<ArrowRight class="w-4 h-4" />
				</a>
				<a
					href="https://pakaiwa.web.id/docs/#introduction"
					class="inline-flex items-center gap-2 rounded-full border border-black/[0.15] bg-white px-7 h-[46px] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors"
				>
					Pelajari Dokumentasi API
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Footer -->
<footer class="bg-white border-t border-black/[0.08] py-12 text-[#6B7280] text-xs">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
			<div class="space-y-3">
				<div class="flex items-center gap-2.5">
					<img src="/logo.png" alt="PakaiWA Logo" class="w-7 h-7 rounded-lg object-cover shadow-sm" />
					<span class="text-base font-extrabold text-[#111827]">Pakai<span class="text-[#0D7A55]">WA</span></span>
				</div>
				<p class="text-xs leading-relaxed text-[#6B7280]">
					Developer-first HTTP WhatsApp Gateway &bull; High-throughput &amp; low-latency OTP delivery service untuk bisnis dan developer Indonesia.
				</p>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">Produk</h4>
				<ul class="flex flex-col gap-2">
					<li><a href="#features" class="hover:text-[#0D7A55] transition-colors">HTTP WhatsApp Gateway</a></li>
					<li><a href="#use-cases" class="hover:text-[#0D7A55] transition-colors">One-Time Password (OTP)</a></li>
					<li><a href="#features" class="hover:text-[#0D7A55] transition-colors">Auto-Reconnect Sesi</a></li>
					<li><a href="#pricing" class="hover:text-[#0D7A55] transition-colors">Paket &amp; Harga</a></li>
				</ul>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">Developer &amp; Legal</h4>
				<ul class="flex flex-col gap-2">
					<li><a href="https://pakaiwa.web.id/docs/#introduction" class="hover:text-[#0D7A55] transition-colors font-medium text-[#0D7A55]">Dokumentasi REST API</a></li>
					<li><a href="/privacy" class="hover:text-[#0D7A55] transition-colors">Kebijakan Privasi</a></li>
					<li><a href="/terms" class="hover:text-[#0D7A55] transition-colors">Syarat &amp; Ketentuan</a></li>
					<li><a href="/anti-spam" class="hover:text-[#0D7A55] transition-colors">Kebijakan Anti-Spam</a></li>
				</ul>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">Kontak &amp; Dukungan</h4>
				<ul class="flex flex-col gap-2">
					<li>Email: <a href="mailto:founder@pakaiwa.web.id" class="text-[#0D7A55] hover:underline">founder@pakaiwa.web.id</a></li>
					<li>Support: <a href="mailto:support@pakaiwa.web.id" class="text-[#0D7A55] hover:underline">support@pakaiwa.web.id</a></li>
					<li>WhatsApp: <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" class="text-[#0D7A55] hover:underline">+62 812-3456-7890</a></li>
					<li>Domain: <span class="text-[#374151]">pakaiwa.web.id</span></li>
				</ul>
			</div>
		</div>

		<div class="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#6B7280]">
			<p>&copy; {new Date().getFullYear()} PakaiWA. Seluruh hak cipta dilindungi.</p>
			<span>Developer-First HTTP WhatsApp Gateway &bull; High Reliability Architecture</span>
		</div>
	</div>
</footer>
