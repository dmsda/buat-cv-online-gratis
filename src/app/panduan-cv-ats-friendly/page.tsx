export default function PanduanCvAtsFriendlyPage() {
	return (
		<main className='min-h-screen bg-white px-4 sm:px-6 py-14 md:py-20'>
			<div className='max-w-4xl mx-auto'>
				<header className='mb-12 md:mb-14'>
					<h1 className='text-3xl md:text-5xl font-bold text-gray-900 mb-4'>
						Apa Itu CV ATS-Friendly dan Cara Membuatnya
					</h1>
					<p className='text-lg text-gray-600 max-w-3xl leading-relaxed'>
						Panduan ini menjelaskan konsep CV ATS-friendly dengan bahasa
						sederhana agar kamu bisa menyiapkan CV yang lebih mudah dibaca saat
						proses seleksi awal.
					</p>
				</header>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Pengantar
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Saat melamar kerja, CV sering melewati tahap penyaringan awal. Pada
						tahap ini, format yang terlalu rumit bisa membuat informasi penting
						sulit dibaca.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Karena itu, memahami cara membuat CV ATS-friendly dapat membantu CV
						kamu tampil lebih jelas dan rapi.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Apa Itu ATS
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						ATS adalah sistem penyaring lamaran yang dipakai banyak perusahaan
						untuk membantu proses seleksi.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Sistem ini membaca isi CV lalu membantu tim rekrutmen meninjau
						kandidat secara lebih terstruktur.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Kesalahan Umum CV
					</h2>
					<ul className='list-disc pl-5 text-gray-700 leading-relaxed space-y-2'>
						<li>CV terlalu ramai dan sulit dibaca cepat.</li>
						<li>Menggunakan tabel atau ikon berlebihan.</li>
						<li>Terlalu panjang tanpa fokus yang jelas.</li>
						<li>Struktur bagian tidak konsisten.</li>
						<li>Informasi penting tersembunyi di bagian yang tidak tepat.</li>
					</ul>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Ciri-Ciri CV ATS-Friendly
					</h2>
					<ul className='list-disc pl-5 text-gray-700 leading-relaxed space-y-2'>
						<li>Menggunakan layout satu kolom.</li>
						<li>Teks sederhana dan mudah dipahami.</li>
						<li>Struktur jelas: data diri, ringkasan, pendidikan, pengalaman, keahlian.</li>
						<li>Menggunakan font standar yang rapi.</li>
						<li>Penulisan tanggal dan jabatan konsisten.</li>
					</ul>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Tips Agar CV Lebih Mudah Dibaca
					</h2>
					<ul className='list-disc pl-5 text-gray-700 leading-relaxed space-y-2'>
						<li>Gunakan kata kerja aktif, seperti “mengelola” atau “menyusun”.</li>
						<li>Gunakan bullet sederhana untuk menjelaskan tanggung jawab kerja.</li>
						<li>Fokus pada pengalaman yang relevan dengan posisi tujuan.</li>
						<li>Jaga panjang CV tetap ringkas dan terarah.</li>
						<li>Periksa kembali ejaan dan data kontak sebelum mengirim.</li>
					</ul>
				</section>

				<section className='bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Coba Buat CV ATS-Friendly
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kamu bisa langsung membuat CV ATS-friendly secara gratis di
						buatcvgratis.com dengan proses yang sederhana.
					</p>
					<a
						href='/buat-cv'
						className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors'>
						Buat CV Gratis Sekarang
					</a>
				</section>
			</div>
		</main>
	);
}
