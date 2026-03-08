export default function TentangPage() {
	return (
		<main className='min-h-screen bg-white px-4 sm:px-6 py-14 md:py-20'>
			<div className='max-w-4xl mx-auto'>
				<header className='mb-12 md:mb-14'>
					<h1 className='text-3xl md:text-5xl font-bold text-gray-900 mb-4'>
						Tentang Buat CV Gratis
					</h1>
					<p className='text-lg text-gray-600 max-w-3xl leading-relaxed'>
						Kami hadir untuk membantu pencari kerja di Indonesia membuat CV yang
						rapi, jelas, dan siap kirim, tanpa biaya.
					</p>
				</header>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Latar Belakang
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Banyak orang kesulitan saat membuat CV online. Tidak sedikit layanan
						yang terlihat gratis di awal, tetapi meminta pembayaran di langkah
						akhir.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Situasi ini membuat pencari kerja membuang waktu, tenaga, dan
						terkadang kehilangan kesempatan melamar tepat waktu.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Misi Kami
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						buatcvgratis.com dibuat karena kami percaya membuat CV yang layak
						tidak seharusnya mahal atau rumit.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Fokus kami sederhana: mudah dipakai, jujur dari awal, dan tetap
						gratis.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Kami ingin membantu pencari kerja tanpa memanfaatkan kondisi mereka.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Cara Kami Membantu
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kami menyediakan format CV ATS-friendly agar isi CV lebih mudah
						dibaca.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Prosesnya dibuat singkat dan jelas, sehingga pengguna tidak bingung
						saat mengisi data.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Platform ini bisa dipakai siapa saja, tanpa dipaksa login.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Setelah selesai, hasil CV bisa langsung diunduh tanpa ditahan di
						tahap akhir.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Privasi & Keamanan
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Data CV adalah milik pengguna.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kami tidak menjual data pribadi pengguna.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kami juga tidak memaksa kamu membuat akun untuk menggunakan layanan
						ini.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Kamu bebas menghapus data dan memulai ulang kapan saja.
					</p>
				</section>

				<section className='mb-10 md:mb-12'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Untuk Siapa Platform Ini
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Buat CV Gratis dirancang untuk fresh graduate yang baru mulai
						melamar kerja.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Cocok juga untuk pencari kerja berpengalaman yang ingin memperbarui
						CV.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Bisa digunakan untuk pelamar BUMN maupun perusahaan swasta.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Platform ini juga pas untuk siapa saja yang ingin membuat CV cepat,
						rapi, dan siap kirim.
					</p>
				</section>

				<section className='bg-gray-50 border border-gray-200 rounded-xl p-6 md:p-8'>
					<h2 className='text-2xl md:text-3xl font-semibold text-gray-900 mb-4'>
						Penutup
					</h2>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kami membuat Buat CV Gratis agar proses melamar kerja terasa lebih
						ringan.
					</p>
					<p className='text-gray-700 leading-relaxed mb-4'>
						Kalau kamu butuh CV yang jelas dan siap digunakan, kamu bisa mulai
						sekarang dengan tenang.
					</p>
					<p className='text-gray-700 leading-relaxed'>
						Kami berkomitmen menjaga layanan ini tetap jujur, sederhana, dan
						bermanfaat.
					</p>
				</section>

				<section className='mt-8 pt-6 border-t border-gray-200'>
					<h2 className='text-xl font-semibold text-gray-900 mb-3'>
						Jelajahi Halaman Lain
					</h2>
					<div className='flex flex-wrap gap-4 text-sm'>
						<a href='/kebijakan-privasi' className='text-blue-700 hover:text-blue-800'>
							Kebijakan Privasi
						</a>
						<a
							href='/syarat-dan-ketentuan'
							className='text-blue-700 hover:text-blue-800'>
							Syarat dan Ketentuan
						</a>
						<a href='/contoh-cv-profesional' className='text-blue-700 hover:text-blue-800'>
							Contoh CV Profesional
						</a>
						<a
							href='/panduan-cv-ats-friendly'
							className='text-blue-700 hover:text-blue-800'>
							Panduan CV ATS-Friendly
						</a>
					</div>
				</section>
			</div>
		</main>
	);
}
