export const translations = {
	ID: {
		nav: {
			features: 'Cara Kerja',
			useCases: 'Use Case',
			api: 'REST API',
			docs: 'Dokumentasi',
			advantages: 'Keunggulan',
			pricing: 'Harga',
			community: 'Diskusi & Roadmap',
			faq: 'FAQ',
			login: 'Login',
			gatewayBadge: 'Gateway'
		},
		hero: {
			title1: 'HTTP WhatsApp API Gateway',
			titlePrice: 'Mulai Rp49rb/bulan',
			subtitle: 'Solusi kirim pesan notifikasi transaksional & OTP WhatsApp instan lewat REST API. Cukup scan QR dengan nomor sendiri, bebas biaya per pesan, dan tanpa ribet kelola sesi server.',
			ctaTry: 'Coba Sekarang',
			ctaPricing: 'Lihat Paket & Harga',
			highlight1: 'Tanpa Biaya Per Pesan',
			highlight2: 'Scan QR Sekali Konek',
			highlight3: 'Auto-Reconnect Sesi'
		},
		features: {
			badge: 'Fitur Utama',
			title: 'Solusi WhatsApp Gateway yang Dibuat Khusus Developer',
			desc: 'Dibangun dengan arsitektur cloud performa tinggi untuk memastikan pesan notifikasi dan token OTP sampai ke pelanggan tanpa hambatan.',
			cards: [
				{
					title: '1. Scan QR Langsung Aktif',
					desc: 'Tautkan nomor WhatsApp Anda sendiri dalam hitungan detik via Webhook QR code atau dashboard intuitif. Multi-device siap pakai.'
				},
				{
					title: '2. Dedicated OTP Engine (< 1.2s)',
					desc: 'Antrean terisolasi dengan prioritas tertinggi untuk OTP, verifikasi login, dan password reset dengan rate delivery konsisten di bawah 1.2 detik.'
				},
				{
					title: '3. Webhook Realtime & Auto-Retry',
					desc: 'Terima event status pesan (sent, delivered, read, failed) dan pesan balasan masuk secara instan via HTTPS Webhook dengan mekanisme auto-retry.'
				},
				{
					title: '4. Session Self-Healing & Anti-Ban',
					desc: 'Algoritma smart rate-limiter dan auto-reconnect engine menjaga nomor tetap terhubung tanpa perlu repot scan QR berulang kali.'
				}
			]
		},
		useCases: {
			badge: 'Use Cases Populer',
			title: 'Didesain untuk Berbagai Kebutuhan Transaksional Bisnis Anda',
			desc: 'Dari verifikasi login aplikasi hingga otomasi notifikasi e-commerce, semua dapat dijalankan dengan REST API yang mudah dan konsisten.',
			items: [
				{
					title: 'One-Time Password (OTP)',
					desc: 'Kirim kode OTP autentikasi 2 faktor secara instan untuk verifikasi registrasi atau transaksi finansial.',
					tag: 'High Priority'
				},
				{
					title: 'Notifikasi Tagihan & Invoice',
					desc: 'Kirim pengingat pembayaran otomatis lengkap dengan link invoice instan atau tautan QRIS.',
					tag: 'Automated'
				},
				{
					title: 'Pembaruan Status Pengiriman',
					desc: 'Beri kabar pelanggan seketika nomor resi kurir diperbarui dari sistem gudang Anda.',
					tag: 'Real-time'
				},
				{
					title: 'Two-Way Interactive Chatbot',
					desc: 'Hubungkan endpoint webhook ke backend AI (OpenAI / Claude) untuk chatbot otomatis 24/7.',
					tag: 'Webhook'
				}
			]
		},
		apiSection: {
			badge: 'Interactive REST API Preview',
			title: 'API Sederhana, Standar REST, Siap Produksi',
			desc: 'Format JSON standar dengan header otentikasi Bearer Token, didukung Idempotency-Key untuk proteksi pesan duplikat.',
			endpoints: {
				otp_send: {
					name: 'Kirim OTP Instan',
					desc: 'Kirim kode OTP instan dengan antrean prioritas tinggi dan proteksi Idempotency-Key.'
				},
				messages_send: {
					name: 'Kirim Pesan Teks & Media',
					desc: 'Kirim pesan teks kustom, dokumen PDF, atau gambar secara transaksional ke kontak pengguna.'
				},
				webhook_incoming: {
					name: 'Menerima Pesan Masuk (Webhook)',
					desc: 'Contoh payload webhook yang diterima server Anda ketika pelanggan mengirim pesan ke nomor WhatsApp gateway.'
				}
			},
			copyCode: 'Salin Kode',
			copied: 'Tersalin!',
			requestTitle: 'Request Payload',
			responseTitle: 'Expected Response'
		},
		comparison: {
			badge: 'Mengapa PakaiWA',
			title: 'Bandingkan: PakaiWA vs Self-Hosted Headless vs SMS Gateway',
			desc: 'Efisiensi biaya dan kemudahan integrasi tanpa kerumitan memelihara infrastruktur server sendiri.',
			table: {
				colFeature: 'Fitur & Kemampuan',
				colPakaiwa: 'PakaiWA Gateway',
				colSelfhosted: 'Self-Hosted Headless (Node/Go)',
				colSms: 'SMS Gateway / OTP Tradisional',
				rows: [
					{
						feature: 'Biaya Per Pesan',
						pakaiwa: 'Rp0 (Bebas Biaya Per Pesan)',
						selfhosted: 'Rp0 (Biaya server sendiri)',
						sms: 'Rp400 - Rp800 / SMS'
					},
					{
						feature: 'Waktu Pengiriman OTP',
						pakaiwa: '< 1.2 detik (Dedicated Queue)',
						selfhosted: 'Tergantung latency & CPU server',
						sms: '5 - 30 detik (Tergantung sinyal GSM)'
					},
					{
						feature: 'Pemeliharaan Sesi & QR',
						pakaiwa: 'Auto-Reconnect Cloud Cluster',
						selfhosted: 'Sering putus & wajib re-scan QR manual',
						sms: 'Tidak berlaku (SIM-card/Telco)'
					},
					{
						feature: 'Setup & Integrasi',
						pakaiwa: 'Scan QR & REST API (< 5 menit)',
						selfhosted: 'Setup kompleks, Docker, RAM 1GB+/nomor',
						sms: 'Registrasi badan hukum & deposit mahal'
					},
					{
						feature: 'Proteksi Anti-Spam / Rate-Limit',
						pakaiwa: 'Smart Token Bucket Bawaan',
						selfhosted: 'Perlu coding sendiri',
						sms: 'Bawaan telco'
					}
				]
			}
		},
		pricing: {
			badge: 'Harga Terjangkau',
			title: 'Langganan Fleksibel, Tanpa Biaya Per Pesan',
			desc: 'Pilih siklus pembayaran yang sesuai kebutuhan bisnis Anda. Makin panjang periode, makin hemat.',
			billingCycles: {
				monthly: 'Bulanan',
				semiAnnual: '6 Bulan',
				annual: 'Tahunan',
				save10: 'Hemat 10%',
				save20: 'Hemat 20%'
			},
			freeTier: {
				title: 'FREE TIER',
				tag: 'Gratis',
				sub: 'Uji coba developer & integrasi lokal',
				price: 'Rp0',
				period: '/selamanya',
				f1: '100 Pesan / hari',
				f2: '1 Nomor WhatsApp',
				f3: 'Akses REST API & Webhook',
				f4: 'Auto-Reconnect Sesi',
				f5: 'Dukungan Komunitas Discord',
				btn: 'Mulai Gratis'
			},
			starter: {
				title: 'STARTER',
				sub: 'Untuk startup & pengujian awal',
				price: 'Rp49.000',
				period: '/bulan',
				f1: '500 Pesan / hari',
				f2: '2 Nomor / Device WhatsApp berbeda',
				f3: 'Akses REST API & Webhook',
				f4: 'Dedicated OTP Engine',
				f5: 'Auto-Reconnect Sesi',
				btn: 'Pilih STARTER'
			},
			pro: {
				badge: 'Paling Populer',
				title: 'PRO',
				sub: 'Untuk bisnis & SaaS aktif',
				price: 'Rp149.000',
				period: '/bulan',
				f1: 'Unlimited Pesan Transaksional*',
				f2: 'Prioritas Antrean OTP < 1.2 detik',
				f3: 'Webhook Forwarding + Auto-Retry',
				f4: 'Smart Anti-Ban Rate Limiter',
				f5: 'Customer Support WhatsApp 1-on-1',
				btn: 'Pilih PRO'
			},
			business: {
				title: 'BUSINESS',
				sub: 'Untuk enterprise & trafik tinggi',
				price: 'Rp299.000',
				period: '/bulan',
				f1: 'Semua Fitur di Paket PRO',
				f2: 'Dedicated Worker Cluster',
				f3: 'Garansi SLA Uptime 99.95%',
				f4: 'Multi Nomor & Custom RPS',
				f5: 'Technical Account Manager 24/7',
				btn: 'Pilih BUSINESS'
			},
			fupNote: '*PakaiWA menerapkan prinsip Fair Usage Policy (FUP) untuk menjaga keandalan antrean dan melindungi nomor Anda dari pelaporan spam berlebihan.'
		},
		faq: {
			badge: 'FAQ',
			title: 'Pertanyaan yang Sering Diajukan',
			desc: 'Informasi penting mengenai legalitas, kepatuhan privasi, dan batasan operasional gateway.',
			items: [
				{
					q: 'Apakah PakaiWA adalah partner resmi WhatsApp / Meta?',
					a: 'Bukan. PakaiWA adalah layanan HTTP WhatsApp Gateway independen (Unofficial WhatsApp API Gateway). Kami tidak terafiliasi secara resmi dengan WhatsApp LLC atau Meta Platforms, Inc. Seluruh merek dagang WhatsApp adalah hak milik masing-masing pemiliknya.'
				},
				{
					q: 'Apakah nomor WhatsApp saya berisiko terkena blokir (banned)?',
					a: 'Risiko pemblokiran dari Meta selalu ada pada Unofficial API jika nomor digunakan untuk spam, blast massal ke kontak asing, atau melanggar Syarat Layanan WhatsApp. Namun, PakaiWA telah dilengkapi algoritma Smart Rate Limiting dan interval adaptif untuk menjaga keamanan nomor selama digunakan untuk pesan transaksional yang wajar.'
				},
				{
					q: 'Apa perbedaan pesan transaksional dan pesan promosi blast?',
					a: 'Pesan transaksional adalah pesan yang dinanti oleh pengguna, seperti kode OTP, notifikasi tagihan, konfirmasi pembayaran, dan update resi pengiriman. Kami melarang keras penggunaan gateway untuk broadcast spam ke nomor acak tanpa izin.'
				},
				{
					q: 'Apakah server saya harus aktif terus untuk menerima balasan chat?',
					a: 'Tidak perlu khawatir. Jika server Anda sempat mengalami kendala jaringan, worker webhook PakaiWA memiliki fitur auto-retry dengan algoritma exponential backoff sehingga event pesan masuk tidak langsung hilang.'
				}
			]
		},
		cta: {
			title: 'Siap Otomasi Pesan WhatsApp Anda?',
			desc: 'Tinggalkan setup server headless yang rumit dan mudah putus. Gunakan PakaiWA Gateway sekarang juga — cukup scan QR dan kirim pesan via REST API dalam hitungan menit.',
			btnPrimary: 'Mulai Sekarang — Mulai Rp49rb',
			btnDocs: 'Pelajari Dokumentasi API'
		},
		footer: {
			desc: 'Developer-first HTTP WhatsApp Gateway • High-throughput & low-latency OTP delivery service untuk bisnis dan developer.',
			productsTitle: 'Produk',
			prod1: 'HTTP WhatsApp Gateway',
			prod2: 'One-Time Password (OTP)',
			prod3: 'Auto-Reconnect Sesi',
			prod4: 'Paket & Harga',
			legalTitle: 'Developer & Legal',
			legDocs: 'Dokumentasi REST API',
			legPrivacy: 'Kebijakan Privasi',
			legTerms: 'Syarat & Ketentuan',
			legSpam: 'Kebijakan Anti-Spam',
			communityTitle: 'Komunitas & Kontribusi',
			disOverview: 'GitHub Discussions',
			disRoadmap: 'Roadmap & Development',
			disFeatures: 'Request Fitur',
			disBugs: 'Lapor Bug',
			contactTitle: 'Kontak & Dukungan',
			copyright: `© ${new Date().getFullYear()} PakaiWA. Seluruh hak cipta dilindungi.`,
			tagline: 'Developer-First HTTP WhatsApp Gateway'
		}
	},
	EN: {
		nav: {
			features: 'How It Works',
			useCases: 'Use Cases',
			api: 'REST API',
			docs: 'Documentation',
			advantages: 'Advantages',
			pricing: 'Pricing',
			community: 'Discussions & Roadmap',
			faq: 'FAQ',
			login: 'Login',
			gatewayBadge: 'Gateway'
		},
		hero: {
			title1: 'HTTP WhatsApp API Gateway',
			titlePrice: 'Starting at Rp49k/mo',
			subtitle: 'Instant transactional notifications and WhatsApp OTP delivery via modern REST API. Scan QR once with your own phone number, zero per-message fees, and no session management headache.',
			ctaTry: 'Try Now',
			ctaPricing: 'View Plans & Pricing',
			highlight1: 'Zero Per-Message Fees',
			highlight2: 'Scan QR Once to Connect',
			highlight3: 'Auto-Reconnecting Session'
		},
		features: {
			badge: 'Key Features',
			title: 'WhatsApp Gateway Engineered Specifically for Developers',
			desc: 'Built on high-performance cloud architecture ensuring transactional alerts and OTP tokens arrive reliably at your users devices.',
			cards: [
				{
					title: '1. Instant QR Scan Activation',
					desc: 'Pair your own WhatsApp number in seconds via QR code Webhook or intuitive dashboard. Ready for multi-device usage.'
				},
				{
					title: '2. Dedicated OTP Engine (< 1.2s)',
					desc: 'Isolated highest-priority delivery queue for login OTPs and password resets with consistent sub-1.2s delivery speed.'
				},
				{
					title: '3. Real-Time Webhooks & Auto-Retry',
					desc: 'Receive message status updates (sent, delivered, read, failed) and incoming message webhooks instantly via HTTPS with built-in retry mechanisms.'
				},
				{
					title: '4. Session Self-Healing & Anti-Ban',
					desc: 'Smart rate-limiting algorithms and auto-reconnect session engines keep your number connected without tedious manual re-scans.'
				}
			]
		},
		useCases: {
			badge: 'Popular Use Cases',
			title: 'Built for Diverse Business Transactional Needs',
			desc: 'From user authentication to automated e-commerce updates, easily accomplished with clean, predictable REST APIs.',
			items: [
				{
					title: 'One-Time Password (OTP)',
					desc: 'Deliver 2FA verification codes instantly for onboarding, sign-in, or payment authorisations.',
					tag: 'High Priority'
				},
				{
					title: 'Billing & Invoice Reminders',
					desc: 'Trigger automatic payment notices complete with instant invoice links or QRIS payment codes.',
					tag: 'Automated'
				},
				{
					title: 'Order & Shipping Tracking',
					desc: 'Keep buyers informed the second shipping tracking codes are updated from your warehouse.',
					tag: 'Real-time'
				},
				{
					title: 'Two-Way Interactive Chatbots',
					desc: 'Forward webhook events to AI backends (OpenAI / Claude) for automated 24/7 customer support.',
					tag: 'Webhook'
				}
			]
		},
		apiSection: {
			badge: 'Interactive REST API Preview',
			title: 'Simple, Standard REST API, Production-Ready',
			desc: 'Standard JSON schemas with Bearer Token auth and Idempotency-Key support to eliminate duplicate message dispatches.',
			endpoints: {
				otp_send: {
					name: 'Send Instant OTP',
					desc: 'Dispatch high-priority OTP code with sub-second delivery queue and Idempotency-Key protection.'
				},
				messages_send: {
					name: 'Send Text & Media Message',
					desc: 'Send custom text, PDF documents, or images transactionally to any WhatsApp contact.'
				},
				webhook_incoming: {
					name: 'Receive Inbound Message (Webhook)',
					desc: 'Sample webhook payload delivered to your server when a customer messages your WhatsApp gateway number.'
				}
			},
			copyCode: 'Copy Code',
			copied: 'Copied!',
			requestTitle: 'Request Payload',
			responseTitle: 'Expected Response'
		},
		comparison: {
			badge: 'Why PakaiWA',
			title: 'Comparison: PakaiWA vs Self-Hosted Headless vs SMS Gateway',
			desc: 'Cost efficiency and developer agility without the burden of maintaining headless browser infrastructure.',
			table: {
				colFeature: 'Feature & Capability',
				colPakaiwa: 'PakaiWA Gateway',
				colSelfhosted: 'Self-Hosted Headless (Node/Go)',
				colSms: 'Traditional SMS / OTP Gateway',
				rows: [
					{
						feature: 'Per-Message Fees',
						pakaiwa: 'Rp0 (Zero Per-Message Fee)',
						selfhosted: 'Rp0 (Self-hosted server costs)',
						sms: 'Rp400 - Rp800 / SMS'
					},
					{
						feature: 'OTP Delivery Speed',
						pakaiwa: '< 1.2s (Dedicated Priority Queue)',
						selfhosted: 'Depends on server CPU & latency',
						sms: '5 - 30 seconds (Telco network dependent)'
					},
					{
						feature: 'Session & QR Maintenance',
						pakaiwa: 'Auto-Reconnect Cloud Cluster',
						selfhosted: 'Frequent drops, requires manual re-scans',
						sms: 'N/A (Telco carrier based)'
					},
					{
						feature: 'Setup & Integration',
						pakaiwa: 'Scan QR & REST API (< 5 minutes)',
						selfhosted: 'Complex setup, Docker, 1GB+ RAM/number',
						sms: 'Cumbersome legal entity signup & big deposit'
					},
					{
						feature: 'Anti-Spam / Rate-Limiting Protection',
						pakaiwa: 'Built-in Smart Token Bucket',
						selfhosted: 'Must implement from scratch',
						sms: 'Carrier provided'
					}
				]
			}
		},
		pricing: {
			badge: 'Affordable Pricing',
			title: 'Flexible Subscriptions, Zero Per-Message Fees',
			desc: 'Choose the billing frequency that best fits your scale. Save more with longer commitments.',
			billingCycles: {
				monthly: 'Monthly',
				semiAnnual: '6 Months',
				annual: 'Annually',
				save10: 'Save 10%',
				save20: 'Save 20%'
			},
			freeTier: {
				title: 'FREE TIER',
				tag: 'Free',
				sub: 'Developer sandbox & local test integration',
				price: 'Rp0',
				period: '/forever',
				f1: '100 Messages / day',
				f2: '1 WhatsApp Number',
				f3: 'REST API & Webhook Access',
				f4: 'Auto-Reconnect Session',
				f5: 'Community Discord Support',
				btn: 'Start for Free'
			},
			starter: {
				title: 'STARTER',
				sub: 'For startups & initial stage apps',
				price: 'Rp49,000',
				period: '/month',
				f1: '500 Messages / day',
				f2: '2 WhatsApp Numbers / Devices',
				f3: 'REST API & Webhook Access',
				f4: 'Dedicated OTP Engine',
				f5: 'Auto-Reconnect Session',
				btn: 'Choose STARTER'
			},
			pro: {
				badge: 'Most Popular',
				title: 'PRO',
				sub: 'For growing businesses & active SaaS',
				price: 'Rp149,000',
				period: '/month',
				f1: 'Unlimited Transactional Messages*',
				f2: 'Priority OTP Queue < 1.2 seconds',
				f3: 'Webhook Forwarding + Auto-Retry',
				f4: 'Smart Anti-Ban Rate Limiter',
				f5: '1-on-1 WhatsApp Support',
				btn: 'Choose PRO'
			},
			business: {
				title: 'BUSINESS',
				sub: 'For enterprises & high throughput',
				price: 'Rp299,000',
				period: '/month',
				f1: 'Everything in PRO Plan',
				f2: 'Dedicated Worker Cluster',
				f3: '99.95% Uptime SLA Guarantee',
				f4: 'Multi Number & Custom RPS',
				f5: '24/7 Technical Account Manager',
				btn: 'Choose BUSINESS'
			},
			fupNote: '*PakaiWA applies Fair Usage Policy (FUP) to maintain queue reliability and protect your phone numbers from spam reports.'
		},
		faq: {
			badge: 'FAQ',
			title: 'Frequently Asked Questions',
			desc: 'Essential details regarding legality, privacy compliance, and gateway operational policies.',
			items: [
				{
					q: 'Is PakaiWA an official WhatsApp / Meta partner?',
					a: 'No. PakaiWA is an independent HTTP WhatsApp Gateway service (Unofficial WhatsApp API Gateway). We are not officially affiliated with WhatsApp LLC or Meta Platforms, Inc. All WhatsApp trademarks belong to their respective owners.'
				},
				{
					q: 'Is there a risk of my WhatsApp number getting banned?',
					a: 'With any unofficial API, ban risks exist if the number is abused for spam, cold broadcast messages, or terms violation. PakaiWA incorporates Smart Rate Limiting and adaptive pacing to minimize ban risks when used responsibly for legitimate transactional notifications.'
				},
				{
					q: 'What is the difference between transactional messages and promotional blasts?',
					a: 'Transactional messages are expected by users (e.g., OTP tokens, invoice reminders, checkout confirmations, delivery updates). We strictly forbid using our gateway for unsolicited mass marketing or unsolicited spam.'
				},
				{
					q: 'Does my server need to be online 24/7 to receive inbound chats?',
					a: 'Not to worry. If your server experiences brief network downtime, PakaiWA webhook workers feature automatic exponential backoff retries so incoming events are preserved.'
				}
			]
		},
		cta: {
			title: 'Ready to Automate Your WhatsApp Messaging?',
			desc: 'Say goodbye to flaky self-hosted headless server setups. Get started with PakaiWA Gateway today — scan your QR code and dispatch messages via REST API within minutes.',
			btnPrimary: 'Get Started — From Rp49k',
			btnDocs: 'Read API Documentation'
		},
		footer: {
			desc: 'Developer-first HTTP WhatsApp Gateway • High-throughput & low-latency OTP delivery service for developers and businesses.',
			productsTitle: 'Products',
			prod1: 'HTTP WhatsApp Gateway',
			prod2: 'One-Time Password (OTP)',
			prod3: 'Auto-Reconnect Sessions',
			prod4: 'Plans & Pricing',
			legalTitle: 'Developer & Legal',
			legDocs: 'REST API Documentation',
			legPrivacy: 'Privacy Policy',
			legTerms: 'Terms of Service',
			legSpam: 'Anti-Spam Policy',
			communityTitle: 'Community & Contribution',
			disOverview: 'GitHub Discussions',
			disRoadmap: 'Roadmap & Development',
			disFeatures: 'Feature Requests',
			disBugs: 'Report Bugs',
			contactTitle: 'Contact & Support',
			copyright: `© ${new Date().getFullYear()} PakaiWA. All rights reserved.`,
			tagline: 'Developer-First HTTP WhatsApp Gateway'
		}
	}
};
