export default function ContohCVProfesionalPage() {
	return (
		<main className='min-h-screen bg-white px-4 sm:px-6 py-14 md:py-20'>
			<div className='max-w-4xl mx-auto'>
				<header className='mb-12 md:mb-14'>
					<h1 className='text-3xl md:text-5xl font-bold text-gray-900 mb-4'>
						Contoh CV Profesional yang Baik dan Benar
					</h1>
					<p className='text-lg text-gray-600 max-w-3xl leading-relaxed'>
						Panduan ini membantu kamu memahami isi CV yang rapi, jelas, dan
						mudah dibaca sebelum mulai membuat CV sendiri.
					</p>
				</header>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Pengantar
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Banyak pencari kerja bingung saat mulai menulis CV. Ada yang tidak
						yakin harus menulis apa, ada juga yang takut CV terlihat kurang
						meyakinkan.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Sebenarnya, CV yang baik tidak harus rumit. Yang penting adalah isi
						yang relevan, susunan yang rapi, dan bahasa yang jelas.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-6'>
						Struktur CV yang Baik
					</h2>

					<div className='space-y-6'>
						<div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>1. Data Diri</h3>
							<ul className='list-disc pl-5 text-gray-700 leading-relaxed space-y-1'>
								<li>Nama lengkap</li>
								<li>Nomor HP aktif</li>
								<li>Email profesional</li>
								<li>Domisili</li>
							</ul>
						</div>

						<div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>2. Ringkasan</h3>
							<p className='text-gray-700 leading-relaxed'>
								Tulis 2-3 kalimat yang menjelaskan latar belakang, minat kerja,
								dan nilai utama yang kamu bawa.
							</p>
						</div>

						<div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>3. Pendidikan</h3>
							<p className='text-gray-700 leading-relaxed'>
								Cantumkan nama institusi, jurusan, dan tahun masuk-lulus dengan
								format yang konsisten.
							</p>
						</div>

						<div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>4. Pengalaman</h3>
							<p className='text-gray-700 leading-relaxed'>
								Jelaskan pengalaman kerja, magang, atau organisasi yang paling
								relevan dengan posisi yang dituju.
							</p>
						</div>

						<div>
							<h3 className='text-xl font-semibold text-gray-900 mb-2'>5. Keahlian</h3>
							<p className='text-gray-700 leading-relaxed'>
								Tampilkan skill teknis dan non-teknis yang benar-benar kamu
								kuasai.
							</p>
						</div>
					</div>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Contoh Isi CV (Teks Saja)
					</h2>
					<div className='bg-gray-50 border border-gray-200 rounded-xl p-6 md:p-8 text-gray-700 leading-relaxed space-y-4'>
						<p>
							<strong>Nama:</strong> Andi Pratama
						</p>
						<p>
							<strong>Nomor HP:</strong> 0812-3456-7890
						</p>
						<p>
							<strong>Email:</strong> andipratama@email.com
						</p>
						<p>
							<strong>Domisili:</strong> Bandung
						</p>
						<p>
							<strong>Ringkasan:</strong> Fresh graduate Manajemen dengan
							pengalaman magang di bidang administrasi. Terbiasa menyusun data
							dan laporan sederhana. Tertarik berkarier sebagai staf
							administrasi.
						</p>
						<p>
							<strong>Pendidikan:</strong> S1 Manajemen, Universitas Negeri
							Bandung (2019 - 2023)
						</p>
						<p>
							<strong>Pengalaman:</strong> Magang Administrasi, PT Maju Bersama
							(Jan 2023 - Apr 2023). Membantu input data dokumen, menyiapkan
							laporan mingguan, dan koordinasi kebutuhan arsip.
						</p>
						<p>
							<strong>Keahlian:</strong> Microsoft Excel, Microsoft Word,
							Administrasi Dokumen, Komunikasi Tim, Manajemen Waktu
						</p>
					</div>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Tips Membuat CV Lebih Menarik
					</h2>
					<ul className='list-disc pl-5 text-gray-700 leading-relaxed space-y-2'>
						<li>Gunakan kalimat singkat dan langsung ke inti.</li>
						<li>Fokus pada pengalaman yang relevan dengan lowongan.</li>
						<li>Hindari informasi yang tidak mendukung posisi yang dilamar.</li>
						<li>Pastikan format penulisan konsisten dari awal sampai akhir.</li>
						<li>Cek ulang ejaan, email, dan nomor kontak sebelum mengirim.</li>
					</ul>
				</section>

				<section className='bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Mulai Buat CV
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Jika kamu ingin langsung praktik membuat CV dengan format rapi, kamu
						bisa mulai di buatcvgratis.com.
					</p>
					<a
						href='/buat-cv'
						className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors'>
						Coba Buat CV di Sini
					</a>
				</section>
			</div>
		</main>
	);
}
