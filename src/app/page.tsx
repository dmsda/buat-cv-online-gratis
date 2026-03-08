export default function Home() {
	const faqItems = [
		{
			question: "Apakah benar-benar gratis?",
			answer:
				"Ya. Buat CV Gratis bisa digunakan tanpa biaya. Kamu bisa membuat dan mengunduh CV tanpa bayar.",
		},
		{
			question: "Apakah perlu login atau daftar?",
			answer:
				"Tidak perlu. Kamu bisa langsung isi data dan membuat CV tanpa membuat akun.",
		},
		{
			question: "Apakah CV yang dibuat bisa lolos ATS?",
			answer:
				"Format CV kami dibuat rapi dan mudah dibaca sistem rekrutmen. Tetap penting untuk menyesuaikan isi CV dengan posisi yang kamu lamar.",
		},
		{
			question: "Apakah aman memasukkan data pribadi?",
			answer:
				"Kami memahami data CV itu sensitif. Kamu tetap memegang kendali atas data yang kamu isi, dan kami tidak menjual data pengguna.",
		},
		{
			question: "Apakah CV bisa diunduh dalam bentuk PDF?",
			answer:
				"Bisa. Setelah selesai, kamu dapat mengunduh CV dalam format PDF agar siap dipakai untuk melamar.",
		},
		{
			question: "Apakah bisa digunakan di HP?",
			answer:
				"Bisa. Buat CV Gratis dapat digunakan di HP maupun laptop, jadi kamu bisa membuat CV dari mana saja.",
		},
		{
			question: "Apakah cocok untuk fresh graduate?",
			answer:
				"Cocok. Struktur CV kami membantu fresh graduate menampilkan pendidikan, pengalaman magang, organisasi, dan keahlian secara rapi.",
		},
		{
			question: "Apakah bisa untuk BUMN atau perusahaan swasta?",
			answer:
				"Bisa. Format CV yang sederhana dan profesional cocok untuk berbagai kebutuhan lamaran, termasuk BUMN dan perusahaan swasta.",
		},
		{
			question: "Apakah data saya disimpan?",
			answer:
				"Data yang kamu isi tetap dalam kendali kamu. Kamu bisa menghapus data dan memulai ulang kapan saja.",
		},
		{
			question: "Apakah ada biaya tersembunyi?",
			answer: "Tidak ada. Tidak ada biaya tersembunyi untuk membuat maupun mengunduh CV.",
		},
	];

	return (
		<div className='flex flex-col w-full'>
			{/* ==================== HERO SECTION ==================== */}
			{/* Bagian utama landing page dengan headline, subheadline, dan tombol CTA */}
			<header className='w-full bg-gradient-to-b from-blue-50 to-white py-16 md:py-24 px-4 sm:px-6'>
				<div className='max-w-4xl mx-auto text-center'>
					{/* H1 - Main Headline */}
					<h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight'>
						Buat CV Profesional Gratis, Siap Kirim Lamaran
					</h1>

					{/* Subheadline */}
					<p className='text-lg md:text-xl text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed'>
						Bikin CV ATS-friendly dalam hitungan menit. Tanpa login. Tanpa
						ribet.
					</p>

					{/* Primary CTA Button */}
					<a
						href='/buat-cv'
						className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg'>
						Buat CV Sekarang
					</a>
				</div>
			</header>

			{/* ==================== TRUST INDICATORS ==================== */}
			{/* Menampilkan 3 poin kepercayaan dalam satu baris (stack di mobile) */}
			<section className='w-full bg-white py-12 md:py-16 px-4 sm:px-6 border-t border-gray-200'>
				<div className='max-w-4xl mx-auto'>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12'>
						{/* Trust Point 1: 100% Gratis */}
						<div className='text-center'>
							<div className='text-4xl mb-3'>🎉</div>
							<h3 className='text-lg font-semibold text-gray-900 mb-2'>
								100% Gratis
							</h3>
							<p className='text-gray-600 text-sm'>
								Tidak ada biaya tersembunyi. Semua fitur bisa digunakan gratis.
							</p>
						</div>

						{/* Trust Point 2: ATS Friendly */}
						<div className='text-center'>
							<div className='text-4xl mb-3'>✅</div>
							<h3 className='text-lg font-semibold text-gray-900 mb-2'>
								ATS Friendly
							</h3>
							<p className='text-gray-600 text-sm'>
								CV Anda akan lolos sistem pemindai ATS dari perusahaan.
							</p>
						</div>

						{/* Trust Point 3: Tanpa Login */}
						<div className='text-center'>
							<div className='text-4xl mb-3'>🚀</div>
							<h3 className='text-lg font-semibold text-gray-900 mb-2'>
								Tanpa Login
							</h3>
							<p className='text-gray-600 text-sm'>
								Langsung bisa membuat CV tanpa perlu daftar akun.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* ==================== HOW IT WORKS ==================== */}
			{/* Menjelaskan proses membuat CV dalam 3 langkah sederhana */}
			<section className='w-full bg-gray-50 py-16 md:py-24 px-4 sm:px-6'>
				<div className='max-w-4xl mx-auto'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12 md:mb-16'>
						Cara Membuat CV Hanya dalam 3 Langkah
					</h2>

					<div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6'>
						{/* Langkah 1 */}
						<div className='text-center'>
							<div className='flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full font-bold text-lg mx-auto mb-4'>
								1
							</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Isi Data Diri
							</h3>
							<p className='text-gray-600'>
								Masukkan informasi pribadi, pengalaman kerja, dan pendidikan
								Anda.
							</p>
						</div>

						{/* Langkah 2 */}
						<div className='text-center'>
							<div className='flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full font-bold text-lg mx-auto mb-4'>
								2
							</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Preview CV Otomatis
							</h3>
							<p className='text-gray-600'>
								Lihat hasil CV Anda secara real-time saat Anda mengisi data.
							</p>
						</div>

						{/* Langkah 3 */}
						<div className='text-center'>
							<div className='flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full font-bold text-lg mx-auto mb-4'>
								3
							</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Download PDF
							</h3>
							<p className='text-gray-600'>
								Unduh CV Anda dalam format PDF siap dikirim ke perusahaan.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* ==================== FEATURE HIGHLIGHTS ==================== */}
			{/* Menampilkan 4 fitur utama dari aplikasi */}
			<section className='w-full bg-white py-16 md:py-24 px-4 sm:px-6'>
				<div className='max-w-4xl mx-auto'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12 md:mb-16'>
						Fitur-Fitur Unggulan
					</h2>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12'>
						{/* Feature 1: Template Profesional */}
						<div className='p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors'>
							<div className='text-3xl mb-4'>🎨</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Template Profesional
							</h3>
							<p className='text-gray-600'>
								Pilih dari berbagai template CV yang sudah dirancang oleh para
								profesional.
							</p>
						</div>

						{/* Feature 2: Cocok untuk Fresh Graduate & Profesional */}
						<div className='p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors'>
							<div className='text-3xl mb-4'>👥</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Cocok untuk Fresh Graduate & Profesional
							</h3>
							<p className='text-gray-600'>
								Baik Anda baru lulus atau sudah berpengalaman, ada template yang
								sesuai.
							</p>
						</div>

						{/* Feature 3: Cocok untuk Berbagai Industri */}
						<div className='p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors'>
							<div className='text-3xl mb-4'>🏢</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Cocok untuk BUMN, Startup, dan Kantoran
							</h3>
							<p className='text-gray-600'>
								Format CV kami diterima di semua jenis perusahaan dan industri.
							</p>
						</div>

						{/* Feature 4: Aksesibel dari HP */}
						<div className='p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors'>
							<div className='text-3xl mb-4'>📱</div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>
								Bisa Diakses dari HP
							</h3>
							<p className='text-gray-600'>
								Buat CV dari mana saja, kapan saja, menggunakan smartphone atau
								komputer.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* ==================== FAQ SECTION ==================== */}
			{/* FAQ diletakkan di bawah fitur untuk mengurangi keraguan user sebelum CTA */}
			<section className='w-full bg-gray-50 py-16 md:py-24 px-4 sm:px-6 border-t border-gray-200'>
				<div className='max-w-4xl mx-auto'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4'>
						Pertanyaan yang Sering Ditanyakan
					</h2>
					<p className='text-gray-600 text-center max-w-2xl mx-auto mb-10 md:mb-12'>
						Kami merangkum pertanyaan yang paling sering ditanyakan agar kamu
						bisa membuat CV dengan lebih tenang.
					</p>

					<div className='space-y-4'>
						{faqItems.map((item) => (
							<details
								key={item.question}
								className='bg-white border border-gray-200 rounded-lg p-5'>
								<summary className='font-semibold text-gray-900 cursor-pointer list-none pr-6'>
									{item.question}
								</summary>
								<p className='text-gray-600 mt-3 leading-relaxed'>{item.answer}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			{/* ==================== FINAL CTA ==================== */}
			{/* Menampilkan CTA terakhir untuk mendorong pengguna membuat CV */}
			<section className='w-full bg-gradient-to-r from-blue-600 to-blue-700 py-16 md:py-20 px-4 sm:px-6'>
				<div className='max-w-4xl mx-auto text-center'>
					<h2 className='text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6'>
						Bikin CV Kamu Sekarang — Gratis
					</h2>
					<p className='text-lg text-blue-100 mb-8'>
						Jangan tunda lagi! Mulai buat CV profesional Anda hari ini.
					</p>
					<a
						href='/buat-cv'
						className='inline-block bg-white hover:bg-gray-100 text-blue-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg'>
						Buat CV Sekarang
					</a>
				</div>
			</section>

			{/* ==================== FOOTER ==================== */}
			{/* Footer minimal dengan copyright dan disclaimer */}
			<footer className='w-full bg-gray-900 text-gray-400 py-8 px-4 sm:px-6'>
				<div className='max-w-4xl mx-auto text-center'>
					<div className='flex flex-wrap items-center justify-center gap-4 text-sm mb-4'>
						<a
							href='/tentang'
							className='text-gray-300 hover:text-white transition-colors'>
							Tentang Buat CV Gratis
						</a>
						<a
							href='/kebijakan-privasi'
							className='text-gray-300 hover:text-white transition-colors'>
							Kebijakan Privasi
						</a>
						<a
							href='/syarat-dan-ketentuan'
							className='text-gray-300 hover:text-white transition-colors'>
							Syarat dan Ketentuan
						</a>
						<a
							href='/contoh-cv-profesional'
							className='text-gray-300 hover:text-white transition-colors'>
							Contoh CV Profesional
						</a>
						<a
							href='/panduan-cv-ats-friendly'
							className='text-gray-300 hover:text-white transition-colors'>
							Panduan CV ATS-Friendly
						</a>
					</div>
					<p className='text-sm mb-2'>
						© 2026 buatcvgratis.com. Semua hak dilindungi.
					</p>
					<p className='text-xs text-gray-500'>
						Kami tidak berafiliasi dengan perusahaan manapun. CV Anda adalah
						milik pribadi Anda.
					</p>
				</div>
			</footer>
		</div>
	);
}
