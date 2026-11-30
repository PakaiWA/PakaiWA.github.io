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
		Globe,
		RefreshCw,
		Sun,
		Moon
	} from 'lucide-svelte';
	import { translations } from '../lib/translations';
	import { onMount } from 'svelte';

	let activeEndpoint = $state<'otp_send' | 'otp_verify' | 'messages' | 'webhooks'>('otp_send');
	let activeSnippet = $state<'curl' | 'nodejs' | 'python' | 'go'>('curl');
	let copied = $state(false);
	let mobileMenuOpen = $state(false);
	let currentLang = $state<'ID' | 'EN'>('ID');
	let billingCycle = $state<'monthly' | 'semiAnnual' | 'annual'>('monthly');
	let isDark = $state(false);

	onMount(() => {
		if (typeof window !== 'undefined') {
			const saved = localStorage.getItem('theme');
			if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
				isDark = true;
				document.documentElement.classList.add('dark');
			}
		}
	});

	function toggleTheme() {
		isDark = !isDark;
		if (typeof document !== 'undefined') {
			if (isDark) {
				document.documentElement.classList.add('dark');
				localStorage.setItem('theme', 'dark');
			} else {
				document.documentElement.classList.remove('dark');
				localStorage.setItem('theme', 'light');
			}
		}
	}

	let t = $derived(translations[currentLang]);

	// Pricing calculation helper
	const planPrices = {
		starter: { monthly: 49000, semiAnnual: 264000, annual: 470000 },
		pro: { monthly: 149000, semiAnnual: 804000, annual: 1430000 },
		business: { monthly: 299000, semiAnnual: 1614000, annual: 2870000 }
	};

	function formatRupiah(num: number): string {
		return 'Rp' + num.toLocaleString('id-ID');
	}

	function getPeriodSuffix(cycle: 'monthly' | 'semiAnnual' | 'annual', lang: 'ID' | 'EN'): string {
		if (cycle === 'monthly') return lang === 'ID' ? '/bulan' : '/month';
		if (cycle === 'semiAnnual') return lang === 'ID' ? '/6 bulan' : '/6 months';
		return lang === 'ID' ? '/tahun' : '/year';
	}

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
	<title>PakaiWA | HTTP WhatsApp Gateway</title>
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
				<a href="#features" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.features}</a>
				<a href="#use-cases" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.useCases}</a>
				<a href="#api-reference" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.api}</a>
				<a href="https://pakaiwa.web.id/docs/#introduction" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5">
					<span>{t.nav.docs}</span>
					<span class="text-[10px] font-mono font-semibold bg-emerald-100 text-[#0D7A55] px-1.5 py-0.5 rounded leading-none">v1</span>
				</a>
				<a href="#comparison" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.advantages}</a>
				<a href="#pricing" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.pricing}</a>
				<a href="#faq" class="px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors">{t.nav.faq}</a>
			</div>

			<!-- Action Buttons & Language Switcher -->
			<div class="hidden md:flex items-center space-x-3">
				<!-- Language Switcher ID/EN -->
				<div class="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[11px] font-semibold text-slate-600">
					<button
						type="button"
						onclick={() => currentLang = 'ID'}
						class={`px-2.5 py-1 rounded-full transition-all ${currentLang === 'ID' ? 'bg-white text-[#0D7A55] shadow-xs' : 'hover:text-slate-900'}`}
						aria-label="Bahasa Indonesia"
					>
						ID
					</button>
					<button
						type="button"
						onclick={() => currentLang = 'EN'}
						class={`px-2.5 py-1 rounded-full transition-all ${currentLang === 'EN' ? 'bg-white text-[#0D7A55] shadow-xs' : 'hover:text-slate-900'}`}
						aria-label="English"
					>
						EN
					</button>
				</div>

				<a
					href="https://app.pakaiwa.web.id"
					class="inline-flex items-center rounded-full bg-[#0D7A55] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#0A6242] shadow-xs hover:shadow transition-all"
				>
					<span>{t.nav.login}</span>
				</a>

				<!-- Dark Mode Toggle (Sebelah Kanan Login) -->
				<button
					type="button"
					onclick={toggleTheme}
					class="p-2 rounded-full border border-slate-200/80 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
					aria-label="Toggle Dark Mode"
				>
					{#if isDark}
						<Sun class="w-4 h-4 text-amber-400" />
					{:else}
						<Moon class="w-4 h-4 text-slate-600" />
					{/if}
				</button>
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
			<a href="#features" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.features}</a>
			<a href="#use-cases" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.useCases}</a>
			<a href="#api-reference" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.api}</a>
			<a href="https://pakaiwa.web.id/docs/#introduction" onclick={() => mobileMenuOpen = false} class="flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">
				<span>{t.nav.docs}</span>
				<span class="text-[10px] font-mono font-semibold bg-emerald-100 text-[#0D7A55] px-1.5 py-0.5 rounded">v1</span>
			</a>
			<a href="#comparison" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.advantages}</a>
			<a href="#pricing" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.pricing}</a>
			<a href="#faq" onclick={() => mobileMenuOpen = false} class="block px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-700 hover:bg-slate-50">{t.nav.faq}</a>
			<div class="pt-2 flex items-center gap-2">
				<!-- Language Switcher ID/EN (Mobile) -->
				<div class="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[11.5px] font-semibold text-slate-600 shrink-0">
					<button
						type="button"
						onclick={() => currentLang = 'ID'}
						class={`px-3 py-1.5 rounded-full transition-all ${currentLang === 'ID' ? 'bg-white text-[#0D7A55] shadow-xs' : 'hover:text-slate-900'}`}
					>
						ID
					</button>
					<button
						type="button"
						onclick={() => currentLang = 'EN'}
						class={`px-3 py-1.5 rounded-full transition-all ${currentLang === 'EN' ? 'bg-white text-[#0D7A55] shadow-xs' : 'hover:text-slate-900'}`}
					>
						EN
					</button>
				</div>
				<a
					href="https://app.pakaiwa.web.id"
					class="block flex-1 text-center py-2 rounded-full font-semibold bg-[#0D7A55] text-white text-[13.5px]"
				>
					Login
				</a>
				<button
					type="button"
					onclick={toggleTheme}
					class="p-2 rounded-full border border-slate-200 bg-slate-50 text-slate-600 shrink-0"
					aria-label="Toggle Dark Mode"
				>
					{#if isDark}
						<Sun class="w-4 h-4 text-amber-400" />
					{:else}
						<Moon class="w-4 h-4 text-slate-600" />
					{/if}
				</button>
			</div>
		</div>
	{/if}
</nav>

<!-- Hero Section (Clean Convia Style & Honest Value Prop) -->
<section class="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="max-w-3xl mx-auto text-center">
			<!-- Main Heading -->
			<h1 class="font-extrabold text-[2.35rem] sm:text-[3.25rem] lg:text-[3.75rem] tracking-[-0.035em] leading-[1.08] text-[#111827] mb-6">
				{t.hero.title1} <br class="hidden sm:inline" />
				<span class="text-[#0D7A55]">{t.hero.titlePrice}</span>
			</h1>

			<!-- Subtitle -->
			<p class="text-[1.05rem] sm:text-[1.15rem] text-[#6B7280] leading-relaxed mb-8 max-w-2xl mx-auto">
				{t.hero.subtitle}
			</p>

			<!-- Action Buttons -->
			<div class="flex flex-wrap gap-3 justify-center">
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20ingin%20mencoba%20WhatsApp%20Gateway"
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center justify-center rounded-full bg-[#0D7A55] px-7 h-[48px] text-[15px] font-semibold text-white hover:bg-[#0A6242] shadow-sm transition-all"
				>
					Coba Sekarang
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
					<div class="text-xs text-[#6B7280] mt-1 font-medium">{t.hero.highlight1}</div>
				</div>
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">&lt; 1.2s</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">{t.hero.highlight2}</div>
				</div>
				<div>
					<div class="text-3xl font-extrabold text-[#0D7A55] tracking-tight">Auto</div>
					<div class="text-xs text-[#6B7280] mt-1 font-medium">{t.hero.highlight3}</div>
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
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.features.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.features.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				{t.features.desc}
			</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">1</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">{t.features.cards[0].title}</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					{t.features.cards[0].desc}
				</p>
			</div>

			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">2</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">{t.features.cards[1].title}</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					{t.features.cards[1].desc}
				</p>
			</div>

			<div class="p-8 rounded-[22px] bg-white border border-black/[0.06] shadow-sm">
				<span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#ECF7F2] text-[#0D7A55] text-sm font-bold mb-4">3</span>
				<h3 class="font-bold text-lg text-[#111827] mb-2">{t.features.cards[2].title}</h3>
				<p class="text-sm text-[#6B7280] leading-relaxed">
					{t.features.cards[2].desc}
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Use Cases Section ({t.useCases.title}) -->
<section id="use-cases" class="py-16 md:py-24 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-14">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.useCases.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.useCases.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				{t.useCases.desc}
			</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<KeyRound class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">{t.useCases.items[0].title}</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					{t.useCases.items[0].desc}
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<FileText class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">{t.useCases.items[1].title}</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					{t.useCases.items[1].desc}
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<Users class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">{t.useCases.items[2].title}</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					{t.useCases.items[2].desc}
				</p>
			</div>

			<div class="p-6 rounded-[22px] bg-[#FAFAFB] border border-black/[0.06] hover:border-[#0D7A55]/30 transition-all">
				<div class="w-10 h-10 rounded-xl bg-[#ECF7F2] text-[#0D7A55] flex items-center justify-center mb-4 font-bold">
					<Send class="w-5 h-5" />
				</div>
				<h3 class="font-bold text-base text-[#111827] mb-2">{t.useCases.items[3].title}</h3>
				<p class="text-xs text-[#6B7280] leading-relaxed">
					{t.useCases.items[3].desc}
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Interactive API Code Showcase ({t.apiSection.title}) -->
<section id="api-reference" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-10">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.apiSection.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.apiSection.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				{t.apiSection.desc}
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
								<span>{t.apiSection.copyCode}</span>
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
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.comparison.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.comparison.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				{t.comparison.desc}
			</p>
		</div>

		<div class="overflow-x-auto rounded-[22px] border border-black/[0.08] bg-white shadow-sm max-w-4xl mx-auto">
			<table class="w-full text-sm text-left border-collapse">
				<thead>
					<tr class="border-b border-black/[0.08] bg-[#F9FAFB] text-xs font-bold uppercase tracking-wider text-[#374151]">
						<th class="px-6 py-4">{t.comparison.table.colFeature}</th>
						<th class="px-6 py-4 text-[#0D7A55] bg-[#ECF7F2]/60">{t.comparison.table.colPakaiwa}</th>
						<th class="px-6 py-4 text-[#6B7280]">{t.comparison.table.colSelfhosted}</th>
						<th class="px-6 py-4 text-[#6B7280]">{t.comparison.table.colSms}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-black/[0.06] text-xs sm:text-sm">
					{#each t.comparison.table.rows as row}
						<tr>
							<td class="px-6 py-4 font-semibold text-[#111827]">{row.feature}</td>
							<td class="px-6 py-4 font-bold text-[#0D7A55] bg-[#ECF7F2]/40">{row.pakaiwa}</td>
							<td class="px-6 py-4 text-[#374151]">{row.selfhosted}</td>
							<td class="px-6 py-4 text-[#4B5563]">{row.sms}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</section>

<!-- Pricing Section -->
<section id="pricing" class="py-16 md:py-24 bg-white border-b border-black/[0.06]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-2xl mx-auto mb-10">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.pricing.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.pricing.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">
				{t.pricing.desc}
			</p>

			<!-- Billing Cycle Toggle (Bulanan, 6 Bulan, Tahunan) -->
			<div class="mt-7 inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-semibold">
				<button
					type="button"
					onclick={() => billingCycle = 'monthly'}
					class={`px-4 py-2 rounded-full transition-all ${billingCycle === 'monthly' ? 'bg-white text-[#0D7A55] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
				>
					{t.pricing.billingCycles.monthly}
				</button>

				<button
					type="button"
					onclick={() => billingCycle = 'semiAnnual'}
					class={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 ${billingCycle === 'semiAnnual' ? 'bg-white text-[#0D7A55] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
				>
					<span>{t.pricing.billingCycles.semiAnnual}</span>
					<span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-[#0D7A55] leading-none">
						{t.pricing.billingCycles.save10}
					</span>
				</button>

				<button
					type="button"
					onclick={() => billingCycle = 'annual'}
					class={`px-4 py-2 rounded-full transition-all flex items-center gap-1.5 ${billingCycle === 'annual' ? 'bg-white text-[#0D7A55] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
				>
					<span>{t.pricing.billingCycles.annual}</span>
					<span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#0D7A55] text-white leading-none">
						{t.pricing.billingCycles.save20}
					</span>
				</button>
			</div>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
			<!-- {t.pricing.freeTier.title} -->
			<div class="rounded-[22px] bg-white border border-black/[0.08] p-6 flex flex-col justify-between shadow-sm">
				<div>
					<div class="flex items-center justify-between mb-1">
						<h3 class="font-bold text-lg text-[#111827]">{t.pricing.freeTier.title}</h3>
						<span class="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">{t.pricing.freeTier.tag}</span>
					</div>
					<p class="text-xs text-[#6B7280] mb-4">{t.pricing.freeTier.sub}</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">{t.pricing.freeTier.price}</span>
						<span class="text-xs text-[#6B7280]">{t.pricing.freeTier.period}</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span class="font-semibold text-[#111827]">{t.pricing.freeTier.f1}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f2}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f3}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f4}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f5}</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Free%20Tier"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#FAFAFB] border border-black/[0.08] text-[#111827] hover:bg-slate-100 h-11 px-5 transition-colors"
				>
					{t.pricing.freeTier.btn}
				</a>
			</div>

			<!-- {t.pricing.starter.title} PLAN -->
			<div class="rounded-[22px] bg-white border border-black/[0.08] p-6 flex flex-col justify-between shadow-sm">
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">{t.pricing.starter.title}</h3>
					<p class="text-xs text-[#6B7280] mb-4">{t.pricing.starter.sub}</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">{formatRupiah(planPrices.starter[billingCycle])}</span>
						<span class="text-xs text-[#6B7280]">{getPeriodSuffix(billingCycle, currentLang)}</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span class="font-semibold text-[#111827]">{t.pricing.starter.f1}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.starter.f2}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f3}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.starter.f4}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.freeTier.f4}</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Starter"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#ECF7F2] text-[#0D7A55] hover:bg-[#D2EDE0] h-11 px-5 transition-colors"
				>
					{t.pricing.starter.btn}
				</a>
			</div>

			<!-- {t.pricing.pro.title} PLAN -->
			<div class="rounded-[22px] bg-white ring-2 ring-[#0D7A55] p-6 flex flex-col justify-between shadow-md relative">
				<span class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0D7A55] text-white text-[11px] font-bold uppercase tracking-wider">
					{t.pricing.pro.badge}
				</span>
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">{t.pricing.pro.title}</h3>
					<p class="text-xs text-[#6B7280] mb-4">{t.pricing.pro.sub}</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">{formatRupiah(planPrices.pro[billingCycle])}</span>
						<span class="text-xs text-[#6B7280]">{getPeriodSuffix(billingCycle, currentLang)}</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span class="font-semibold text-[#111827]">{t.pricing.pro.f1}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.pro.f2}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.pro.f3}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.pro.f4}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.pro.f5}</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Pro"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#0D7A55] text-white hover:bg-[#0A6242] h-11 px-5 shadow-sm transition-colors"
				>
					{t.pricing.pro.btn}
				</a>
			</div>

			<!-- {t.pricing.business.title} PLAN -->
			<div class="rounded-[22px] bg-white border border-black/[0.08] p-6 flex flex-col justify-between shadow-sm">
				<div>
					<h3 class="font-bold text-lg text-[#111827] mb-1">{t.pricing.business.title}</h3>
					<p class="text-xs text-[#6B7280] mb-4">{t.pricing.business.sub}</p>
					<div class="mb-6">
						<span class="text-3xl font-extrabold text-[#111827]">{formatRupiah(planPrices.business[billingCycle])}</span>
						<span class="text-xs text-[#6B7280]">{getPeriodSuffix(billingCycle, currentLang)}</span>
					</div>

					<div class="space-y-3 text-xs text-[#374151]">
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.business.f1}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.business.f2}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.business.f3}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.business.f4}</span>
						</div>
						<div class="flex items-center gap-2">
							<Check class="w-4 h-4 text-[#0D7A55] shrink-0" />
							<span>{t.pricing.business.f5}</span>
						</div>
					</div>
				</div>

				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20tertarik%20paket%20Business"
					target="_blank"
					rel="noreferrer"
					class="mt-8 inline-flex items-center justify-center rounded-full text-xs font-semibold bg-[#ECF7F2] text-[#0D7A55] hover:bg-[#D2EDE0] h-11 px-5 transition-colors"
				>
					{t.pricing.business.btn}
				</a>
			</div>
		</div>

		<p class="text-xs text-[#6B7280] text-center mt-8 max-w-2xl mx-auto leading-relaxed">
			{t.pricing.fupNote}
		</p>
	</div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-16 md:py-24 bg-[#FAFAFB] border-b border-black/[0.06]">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<span class="text-xs font-bold uppercase tracking-wider text-[#0D7A55]">{t.faq.badge}</span>
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1 tracking-tight">
				{t.faq.title}
			</h2>
			<p class="text-sm text-[#6B7280] mt-2">{t.faq.desc}</p>
		</div>

		<div class="space-y-4">
			{#each t.faq.items as item}
				<div class="p-6 rounded-[18px] bg-white border border-black/[0.06] shadow-sm">
					<h3 class="text-base font-bold text-[#111827]">{item.q}</h3>
					<p class="mt-2 text-sm text-[#4B5563] leading-relaxed">
						{item.a}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Call to Action Banner ({t.cta.title}) -->
<section class="py-16 md:py-20 bg-white">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="p-8 sm:p-12 rounded-[24px] bg-[#ECF7F2] border border-[#D2EDE0] text-center">
			<h2 class="text-2xl sm:text-3xl font-extrabold text-[#0D7A55] tracking-tight">
				{t.cta.title}
			</h2>
			<p class="text-sm sm:text-base text-[#374151] mt-3 max-w-xl mx-auto leading-relaxed">
				{t.cta.desc}
			</p>
			<div class="mt-8 flex flex-wrap gap-3 justify-center">
				<a
					href="https://wa.me/6281234567890?text=Halo%20PakaiWA,%20saya%20siap%20mencoba%20WhatsApp%20Gateway"
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-2 rounded-full bg-[#0D7A55] px-8 h-[46px] text-sm font-semibold text-white hover:bg-[#0A6242] shadow-sm transition-all"
				>
					{t.cta.btnPrimary}
					<ArrowRight class="w-4 h-4" />
				</a>
				<a
					href="https://pakaiwa.web.id/docs/#introduction"
					class="inline-flex items-center gap-2 rounded-full border border-black/[0.15] bg-white px-7 h-[46px] text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors"
				>
					{t.cta.btnDocs}
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Footer -->
<footer class="bg-white border-t border-black/[0.08] py-12 text-[#6B7280] text-xs">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-8">
			<div class="space-y-3 sm:col-span-2 md:col-span-1">
				<div class="flex items-center gap-2.5">
					<img src="/logo.png" alt="PakaiWA Logo" class="w-7 h-7 rounded-lg object-cover shadow-sm" />
					<span class="text-base font-extrabold text-[#111827]">Pakai<span class="text-[#0D7A55]">WA</span></span>
				</div>
				<p class="text-xs leading-relaxed text-[#6B7280]">
					{t.footer.desc}
				</p>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">{t.footer.productsTitle}</h4>
				<ul class="flex flex-col gap-2">
					<li><a href="#features" class="hover:text-[#0D7A55] transition-colors">{t.footer.prod1}</a></li>
					<li><a href="#use-cases" class="hover:text-[#0D7A55] transition-colors">{t.footer.prod2}</a></li>
					<li><a href="#features" class="hover:text-[#0D7A55] transition-colors">{t.footer.prod3}</a></li>
					<li><a href="#pricing" class="hover:text-[#0D7A55] transition-colors">{t.footer.prod4}</a></li>
				</ul>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">{t.footer.communityTitle}</h4>
				<ul class="flex flex-col gap-2">
					<li>
						<a
							href="https://github.com/orgs/PakaiWA/discussions"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[#0D7A55] transition-colors inline-flex items-center gap-1 font-medium text-[#0D7A55]"
						>
							<span>{t.footer.disOverview}</span>
							<ExternalLink class="w-3 h-3" />
						</a>
					</li>
					<li>
						<a
							href="https://github.com/orgs/PakaiWA/discussions/categories/announcements"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[#0D7A55] transition-colors"
						>
							{t.footer.disRoadmap}
						</a>
					</li>
					<li>
						<a
							href="https://github.com/orgs/PakaiWA/discussions/categories/ideas"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[#0D7A55] transition-colors"
						>
							{t.footer.disFeatures}
						</a>
					</li>
					<li>
						<a
							href="https://github.com/orgs/PakaiWA/discussions/categories/q-a"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[#0D7A55] transition-colors"
						>
							{t.footer.disBugs}
						</a>
					</li>
				</ul>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">{t.footer.legalTitle}</h4>
				<ul class="flex flex-col gap-2">
					<li><a href="https://pakaiwa.web.id/docs/#introduction" class="hover:text-[#0D7A55] transition-colors font-medium text-[#0D7A55]">{t.footer.legDocs}</a></li>
					<li><a href="/privacy" class="hover:text-[#0D7A55] transition-colors">{t.footer.legPrivacy}</a></li>
					<li><a href="/terms" class="hover:text-[#0D7A55] transition-colors">{t.footer.legTerms}</a></li>
					<li><a href="/anti-spam" class="hover:text-[#0D7A55] transition-colors">{t.footer.legSpam}</a></li>
				</ul>
			</div>

			<div>
				<h4 class="text-[13px] font-semibold text-[#111827] mb-3">{t.footer.contactTitle}</h4>
				<ul class="flex flex-col gap-2">
					<li>Email: <a href="mailto:founder@pakaiwa.web.id" class="text-[#0D7A55] hover:underline">founder@pakaiwa.web.id</a></li>
					<li>Support: <a href="mailto:support@pakaiwa.web.id" class="text-[#0D7A55] hover:underline">support@pakaiwa.web.id</a></li>
					<li>Domain: <span class="text-[#374151]">pakaiwa.web.id</span></li>
				</ul>
			</div>
		</div>

		<div class="pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#6B7280]">
			<p>&copy; {new Date().getFullYear()} PakaiWA. Seluruh hak cipta dilindungi.</p>
			<span>{t.footer.tagline}</span>
		</div>
	</div>
</footer>
