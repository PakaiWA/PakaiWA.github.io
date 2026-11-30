<svelte:head>
	<title>Kebijakan Privasi (Privacy Policy) - PakaiWA</title>
</svelte:head>

<div class="bg-white min-h-screen">
	<div class="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
		<a href="/" class="text-xs font-semibold text-[#0D7A55] hover:underline mb-8 inline-block">&larr; Kembali ke Beranda</a>
		
		<h1 class="text-3xl font-extrabold text-[#111827] mb-2">Kebijakan Privasi</h1>
		<p class="text-xs text-[#6B7280] mb-8">Terakhir diperbarui: 30 November 2026</p>

		<div class="space-y-6 text-sm text-[#4B5563] leading-relaxed">
			<section>
				<h2 class="text-base font-bold text-[#111827] mb-2">1. Pengantar</h2>
				<p>PakaiWA ("kami") berkomitmen melindungi privasi data developer, bisnis, dan pengguna akhir. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi saat Anda menggunakan gateway API dan layanan pengiriman pesan kami.</p>
			</section>

			<section>
				<h2 class="text-base font-bold text-[#111827] mb-2">2. Data yang Kami Kumpulkan</h2>
				<ul class="list-disc pl-5 space-y-1">
					<li><strong>Informasi Akun:</strong> Nama pengembang, alamat email resmi, detail otentikasi API key.</li>
					<li><strong>Metadata Transaksional:</strong> Nomor tujuan pengiriman pesan, timestamp pengiriman, status pengiriman (terkirim, dibaca, gagal).</li>
					<li><strong>Konten Pesan:</strong> Pesan diproses secara transien (*in-transit*) untuk dialirkan ke protokol pesan WhatsApp dan tidak disimpan secara permanen di basis data kami kecuali log sementara untuk keperluan retry delivery (maksimal 72 jam).</li>
				</ul>
			</section>

			<section>
				<h2 class="text-base font-bold text-[#111827] mb-2">3. Penggunaan Informasi</h2>
				<p>Data yang dikumpulkan hanya digunakan untuk mengalirkan pesan notifikasi dan verifikasi OTP ke penerima yang sah, menyediakan analitik pengiriman, dan mencegah penipuan/spam.</p>
			</section>

			<section>
				<h2 class="text-base font-bold text-[#111827] mb-2">4. Keamanan Data</h2>
				<p>Seluruh komunikasi API diamankan dengan enkripsi TLS/HTTPS tingkat tinggi. Kunci otentikasi disimpan dengan hashing aman dan transmisi pesan dilindungi kepatuhan standar industri cloud enterprise terisolasi.</p>
			</section>

			<section>
				<h2 class="text-base font-bold text-[#111827] mb-2">5. Hubungi Kami</h2>
				<p>Jika ada pertanyaan mengenai kebijakan privasi ini, silakan hubungi kami di <a href="mailto:support@pakaiwa.web.id" class="text-[#0D7A55] hover:underline">support@pakaiwa.web.id</a>.</p>
			</section>
		</div>
	</div>
</div>
