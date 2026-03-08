// ==================== UX HELPERS & PLACEHOLDERS ====================
// Utility untuk konsisten UX messaging di seluruh aplikasi
// Memastikan tone, formatting, dan clarity sama di mana-mana
//
// Tujuan:
// 1. Provide helpful examples (placeholders)
// 2. Helper text yang educate user
// 3. Error messages yang friendly
// 4. Progress messaging yang jelas
//
// TONE & PRINSIP:
// ✅ Ngebantu, bukan ngatur
// ✅ Jangan menyalahkan user
// ✅ Jangan pakai istilah teknis
// ✅ Jangan terlalu panjang

// ==================== BUTTON COPY (CTA) ====================
// Main action buttons yang digunakan di seluruh app

export const BUTTON_COPY = {
	// Primary CTAs
	makeCvNow: "Buat CV Sekarang",
	startFree: "Mulai Gratis",
	continue: "Lanjut",
	back: "Kembali",
	
	// Form action buttons
	addEducation: "Tambah Pendidikan",
	addExperience: "Tambah Pengalaman",
	previewCv: "Preview CV",
	
	// Preview page buttons
	backToEdit: "Kembali Edit",
	downloadPdf: "Download PDF",
	reset: "Reset",
	startNewCv: "Mulai CV Baru",
	
	// Reset confirmation
	confirmReset: "Ya, Mulai Baru",
	cancelReset: "Batal",
	
	// Download states
	tryAgain: "Coba Lagi",
	okay: "OK",
	refresh: "Refresh",
};

// ==================== INPUT HELPER TEXT ====================
// Helper text yang muncul di bawah input fields
// Format: helpful, encouraging, jangan judgmental

export const INPUT_HELP_TEXT = {
	// Data Diri
	fullName: {
		placeholder: "Contoh: Budi Santoso",
		helpText: "Gunakan nama lengkap sesuai identitas.",
	},
	email: {
		placeholder: "Contoh: budi.santoso@email.com",
		helpText: "Pastikan email aktif dan mudah dibaca HR.",
	},
	phone: {
		placeholder: "Contoh: 08123456789",
		helpText: "Sertakan nomor yang bisa dihubungi lewat WhatsApp.",
	},
	city: {
		placeholder: "Contoh: Jakarta, Bandung, Surabaya",
		helpText: "Domisili saat ini.",
	},
	linkedin: {
		placeholder: "Contoh: linkedin.com/in/budi-santoso",
		helpText: "Opsional. Masukkan URL profil LinkedIn kamu.",
	},
	summary: {
		placeholder: "Contoh: Senior Software Engineer dengan 5+ tahun pengalaman...",
		helpText: "Ringkasan singkat tentang diri kamu (2–3 kalimat).",
	},

	// Pendidikan
	school: {
		placeholder: "Contoh: Universitas Indonesia",
		helpText: "Nama institusi pendidikan.",
	},
	major: {
		placeholder: "Contoh: Teknik Informatika",
		helpText: "Jurusan atau program studi.",
	},
	yearStart: {
		placeholder: "2019",
		helpText: "Tahun mulai.",
	},
	yearEnd: {
		placeholder: "2023",
		helpText: "Tahun lulus (kosongkan jika masih belajar).",
	},

	// Pengalaman Kerja
	position: {
		placeholder: "Contoh: Senior Software Engineer",
		helpText: "Jabatan yang kamu pegang.",
	},
	company: {
		placeholder: "Contoh: PT Teknologi Digital Indonesia",
		helpText: "Nama perusahaan atau organisasi.",
	},
	description: {
		placeholder: "Contoh:\n- Develop mobile app dengan React Native\n- Lead team 5 engineers",
		helpText: "Fokus pada hal yang kamu kerjakan dan hasilnya.",
	},

	// Keahlian
	skill: {
		placeholder: "Contoh: Microsoft Excel, Public Speaking",
		helpText: "Pisahkan dengan koma. Pilih skill yang paling relevan.",
	},
};

// ==================== PROGRESS MESSAGING ====================
// Messages untuk show progress dan guide user through CV builder

export const PROGRESS_MESSAGES = {
	step1: {
		title: "Data Diri",
		subtitle: "Langkah 1 dari 5",
		description: "Informasi kontak dan ringkasan profesional kamu",
		ctaText: "Lanjut",
	},
	step2: {
		title: "Pendidikan",
		subtitle: "Langkah 2 dari 5",
		description: "Riwayat pendidikan formal",
		ctaText: "Lanjut",
	},
	step3: {
		title: "Pengalaman Kerja",
		subtitle: "Langkah 3 dari 5",
		description: "Riwayat pekerjaan dan pencapaian",
		ctaText: "Lanjut",
	},
	step4: {
		title: "Keahlian",
		subtitle: "Langkah 4 dari 5",
		description: "Skills yang relevan dengan bidang pekerjaan kamu",
		ctaText: "Lanjut",
	},
	step5: {
		title: "Preview CV",
		subtitle: "Langkah 5 dari 5",
		description: "Periksa CV kamu sebelum diunduh.",
		ctaText: "Download PDF",
		stepComplete: "Sedikit lagi! Setelah ini kamu bisa download CV.",
	},
};

// ==================== SOFT GUARDRAILS (WARNING MESSAGES) ====================
// Gentle warnings untuk guide user tanpa blame
// Muncul ketika ada content yang bisa improve

export const SOFT_WARNINGS = {
	summaryTooLong: {
		title: "Ringkasan Terlalu Panjang",
		message: "Ringkasan sebaiknya singkat agar mudah dibaca.",
	},
	experienceTooLong: {
		title: "Pengalaman Terlalu Panjang",
		message: "Gunakan poin singkat supaya CV lebih jelas.",
	},
	tooManySkills: {
		title: "Skill Terlalu Banyak",
		message: "Pilih skill yang paling relevan dengan pekerjaan.",
	},
	containsEmoji: {
		title: "Menggunakan Emoji / Simbol",
		message: "Beberapa sistem rekrutmen tidak membaca simbol dengan baik.",
	},
};

// ==================== EMPTY & ERROR STATES ====================
// Messages untuk various error conditions dan empty states
// Helpful tone, jangan blame user

export const EMPTY_STATES = {
	// Saat user buka preview tanpa data
	previewNoData: {
		title: "Belum ada CV yang dibuat",
		description: "Mulai buat CV dengan mengisi data diri, pendidikan, pengalaman, dan keahlian kamu.",
		ctaText: "Mulai Buat CV",
		ctaUrl: "/buat-cv",
	},

	// Education section kosong
	noEducation: {
		title: "Belum Ada Riwayat Pendidikan",
		description: "Tambahkan minimal satu riwayat pendidikan (universitas, sekolah, atau kursus).",
		ctaText: "Kembali Edit",
	},

	// Experience section kosong
	noExperience: {
		title: "Belum Ada Riwayat Pengalaman",
		description: "Tambahkan minimal satu pengalaman kerja atau magang.",
		ctaText: "Kembali Edit",
	},

	// Skills section kosong
	noSkills: {
		title: "Belum Ada Keahlian",
		description: "Tambahkan beberapa skill yang relevan dengan bidang pekerjaan kamu.",
		ctaText: "Kembali Edit",
	},

	// Download without data
	downloadNoData: {
		title: "Data CV tidak ditemukan",
		description: "Silakan buat CV terlebih dahulu.",
		ctaText: "Mulai Buat CV",
	},
};

// ==================== ERROR MESSAGES ====================
// Error messages untuk various failure scenarios
// Helpful, constructive, jangan tech jargon

export const ERROR_MESSAGES = {
	// PDF generation failure
	pdfGenerationFailed: {
		title: "Gagal membuat CV",
		message: "Silakan coba lagi.",
		ctaText: "Coba Lagi",
		actionType: "retry",
	},

	// localStorage error
	localStorageError: {
		title: "Data tidak bisa disimpan",
		message: "Coba buka halaman ini di mode normal (bukan incognito).",
		ctaText: "Refresh Halaman",
		actionType: "refresh",
	},

	// Data loading error
	dataLoadingError: {
		title: "Gagal memuat data",
		message: "Silakan refresh halaman.",
		ctaText: "Refresh",
		actionType: "refresh",
	},

	// Network error
	networkError: {
		title: "Koneksi internet terputus",
		message: "Periksa koneksi internet kamu dan coba lagi. Data akan tersimpan di perangkat ini.",
		ctaText: "Coba Lagi",
		actionType: "retry",
	},
};

// ==================== DOWNLOAD FLOW ====================
// Messages dalam proses download PDF

export const DOWNLOAD_MESSAGES = {
	// Saat user klik download
	processing: {
		title: "CV kamu sedang diproses…",
		subtitle: "Tunggu sebentar...",
	},

	// Saat download berhasil
	success: {
		title: "CV berhasil diunduh",
		description: "File sudah tersimpan di folder Downloads kamu.",
		ctaText: "Buat CV Baru",
	},

	// Saat download gagal
	failed: {
		title: "Gagal membuat CV",
		description: "Silakan coba lagi.",
		ctaText: "Coba Lagi",
	},
};

// ==================== RESET FLOW ====================
// Messages untuk reset/clear data flow

export const RESET_MESSAGES = {
	confirmation: {
		title: "CV sebelumnya akan dihapus",
		description: "Kamu yakin?",
		ctaConfirm: "Ya, Mulai Baru",
		ctaCancel: "Batal",
	},
};

// ==================== PREVIEW PAGE ====================
// Copy untuk preview/review page

export const PREVIEW_PAGE = {
	title: "Preview CV",
	subtitle: "Periksa CV kamu sebelum diunduh.",
	info: "Pastikan semua data sudah benar dan rapi.",
};

// ==================== VALIDATION MESSAGES ====================
// Messages untuk field validation errors
// Helpful tone, specify exactly apa yang salah

export const VALIDATION_MESSAGES = {
	required: {
		fullName: "Nama lengkap harus diisi",
		email: "Email harus diisi dan valid",
		phone: "Nomor HP harus diisi",
		city: "Kota harus diisi",
		school: "Nama sekolah/universitas harus diisi",
		company: "Nama perusahaan harus diisi",
		position: "Jabatan/posisi harus diisi",
	},
	format: {
		email: "Email tidak valid. Contoh: nama@email.com",
		year: "Tahun harus 4 digit (contoh: 2023)",
		phone: "Nomor HP tidak valid. Gunakan angka dan tanda (+) saja",
	},
	minLength: {
		email: "Email terlalu pendek",
	},
	maxLength: {
		fullName: "Nama terlalu panjang (max 100 karakter)",
		school: "Nama terlalu panjang (max 100 karakter)",
		position: "Jabatan terlalu panjang (max 100 karakter)",
	},
	email: {
		required: "Email tidak boleh kosong",
		invalid: "Format email tidak valid (contoh: nama@gmail.com)",
		tooLong: "Email terlalu panjang (max 100 karakter)",
	},
	phone: {
		required: "Nomor HP tidak boleh kosong",
		invalid: "Nomor HP hanya boleh berisi angka (contoh: 08123456789)",
		tooShort: "Nomor HP minimal 10 digit",
	},
	fullName: {
		required: "Nama lengkap tidak boleh kosong",
		tooShort: "Nama minimal 3 karakter",
		invalidChars: "Nama hanya boleh berisi huruf dan spasi",
	},
	year: {
		invalid: "Tahun harus berupa angka 4 digit (contoh: 2023)",
		outOfRange: "Tahun harus antara 1980-2100",
		endBeforeStart: "Tahun selesai tidak boleh lebih awal dari tahun mulai",
	},
	summary: {
		tooLong: "Ringkasan terlalu panjang. Batas maksimal 500 karakter.",
		recommended: "Ringkasan sebaiknya 100-300 karakter agar mudah dibaca recruiter.",
	},
	skill: {
		empty: "Skill tidak boleh kosong",
		duplicate: "Skill ini sudah ditambahkan",
		tooMany: "Skill sebaiknya tidak lebih dari 15 agar CV tidak terlalu panjang",
	},
};

// ==================== CONFIRMATION MESSAGES ====================
// Messages untuk confirmation dialogs

export const CONFIRMATION_MESSAGES = {
	deleteEducation: {
		title: "Hapus Pendidikan?",
		description: "Tindakan ini tidak dapat dibatalkan. Data pendidikan akan dihapus secara permanen.",
		confirmText: "Ya, Hapus",
		cancelText: "Batal",
	},
	deleteExperience: {
		title: "Hapus Pengalaman Kerja?",
		description: "Tindakan ini tidak dapat dibatalkan. Data pengalaman akan dihapus secara permanen.",
		confirmText: "Ya, Hapus",
		cancelText: "Batal",
	},
	deleteSkill: {
		title: "Hapus Skill?",
		description: "Skill akan dihapus dari daftar Anda.",
		confirmText: "Ya, Hapus",
		cancelText: "Batal",
	},
	resetForm: {
		title: "Reset Semua Data?",
		description: "Ini akan menghapus semua data CV yang sudah Anda isi. Tindakan ini tidak dapat dibatalkan.",
		confirmText: "Ya, Hapus Semua",
		cancelText: "Batal",
	},
	leaveWithUnsavedChanges: {
		title: "Data Belum Disimpan",
		description: "Anda memiliki perubahan yang belum disimpan. Apakah Anda ingin meninggalkan halaman ini?",
		confirmText: "Ya, Tinggalkan",
		cancelText: "Batal",
	},
};

// ==================== SUCCESS MESSAGES ====================
// Messages untuk user feedback yang positif

export const SUCCESS_MESSAGES = {
	skillAdded: "Skill berhasil ditambahkan!",
	skillRemoved: "Skill berhasil dihapus",
	educationAdded: "Pendidikan berhasil ditambahkan!",
	educationRemoved: "Pendidikan berhasil dihapus",
	experienceAdded: "Pengalaman kerja berhasil ditambahkan!",
	experienceRemoved: "Pengalaman kerja berhasil dihapus",
	dataSaved: "Data tersimpan otomatis ✓",
	allDataReset: "Semua data CV berhasil direset",
};

// ==================== ACCESSIBILITY HELPERS ====================
// Helper functions untuk meningkatkan aksesibilitas

export const getAriaLabel = (fieldName: string, index?: number): string => {
	const baseLabel = fieldName;
	if (index !== undefined) {
		return `${baseLabel} ${index + 1}`;
	}
	return baseLabel;
};

export const announceToScreenReader = (message: string) => {
	const announcement = document.createElement("div");
	announcement.setAttribute("role", "status");
	announcement.setAttribute("aria-live", "polite");
	announcement.setAttribute("aria-atomic", "true");
	announcement.className = "sr-only";
	announcement.textContent = message;
	document.body.appendChild(announcement);
	
	setTimeout(() => {
		document.body.removeChild(announcement);
	}, 1000);
};

// ==================== REAL-TIME VALIDATION FUNCTIONS ====================
// Fungsi untuk validate input secara real-time

export const validateEmail = (email: string): { valid: boolean; message?: string } => {
	if (!email) return { valid: false, message: VALIDATION_MESSAGES.email.required };
	
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
		return { valid: false, message: VALIDATION_MESSAGES.email.invalid };
	}
	
	if (email.length > 100) {
		return { valid: false, message: VALIDATION_MESSAGES.email.tooLong };
	}
	
	return { valid: true };
};

export const validatePhone = (phone: string): { valid: boolean; message?: string } => {
	if (!phone) return { valid: false, message: VALIDATION_MESSAGES.phone.required };
	
	const phoneRegex = /^\d{10,15}$/;
	if (!phoneRegex.test(phone.replace(/\D/g, ""))) {
		return { valid: false, message: VALIDATION_MESSAGES.phone.invalid };
	}
	
	const digitsOnly = phone.replace(/\D/g, "");
	if (digitsOnly.length < 10) {
		return { valid: false, message: VALIDATION_MESSAGES.phone.tooShort };
	}
	
	return { valid: true };
};

export const validateFullName = (name: string): { valid: boolean; message?: string } => {
	if (!name) return { valid: false, message: VALIDATION_MESSAGES.fullName.required };
	
	if (name.length < 3) {
		return { valid: false, message: VALIDATION_MESSAGES.fullName.tooShort };
	}
	
	const nameRegex = /^[a-zA-Z\s'-]+$/;
	if (!nameRegex.test(name)) {
		return { valid: false, message: VALIDATION_MESSAGES.fullName.invalidChars };
	}
	
	return { valid: true };
};

export const validateYear = (year: string): { valid: boolean; message?: string } => {
	if (!year) return { valid: true }; // Optional field
	
	const yearRegex = /^\d{4}$/;
	if (!yearRegex.test(year)) {
		return { valid: false, message: VALIDATION_MESSAGES.year.invalid };
	}
	
	const yearNum = parseInt(year, 10);
	if (yearNum < 1980 || yearNum > 2100) {
		return { valid: false, message: VALIDATION_MESSAGES.year.outOfRange };
	}
	
	return { valid: true };
};

export const validateYearRange = (
	startYear: string,
	endYear: string
): { valid: boolean; message?: string } => {
	if (!startYear || !endYear) return { valid: true }; // Both optional
	
	const start = parseInt(startYear, 10);
	const end = parseInt(endYear, 10);
	
	if (end < start) {
		return { valid: false, message: VALIDATION_MESSAGES.year.endBeforeStart };
	}
	
	return { valid: true };
};

export const validateSummary = (summary: string): { valid: boolean; message?: string; warning?: string } => {
	if (!summary) return { valid: false };
	
	if (summary.length > 500) {
		return { valid: false, message: VALIDATION_MESSAGES.summary.tooLong };
	}
	
	// Warning jika terlalu pendek atau terlalu panjang
	if (summary.length < 100 || summary.length > 300) {
		return {
			valid: true,
			warning: VALIDATION_MESSAGES.summary.recommended,
		};
	}
	
	return { valid: true };
};

export const validateSkill = (
	skill: string,
	existingSkills: string[]
): { valid: boolean; message?: string } => {
	if (!skill.trim()) {
		return { valid: false, message: VALIDATION_MESSAGES.skill.empty };
	}
	
	if (existingSkills.some(s => s.toLowerCase() === skill.toLowerCase())) {
		return { valid: false, message: VALIDATION_MESSAGES.skill.duplicate };
	}
	
	if (existingSkills.length >= 15) {
		return { valid: false, message: VALIDATION_MESSAGES.skill.tooMany };
	}
	
	return { valid: true };
};

// ==================== FORMATTING HELPERS ====================
// Fungsi untuk format input user

export const formatPhoneNumber = (phone: string): string => {
	const cleaned = phone.replace(/\D/g, "");
	return cleaned;
};

export const capitalizeFullName = (name: string): string => {
	return name
		.trim()
		.split(" ")
		.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(" ");
};

// ==================== MOBILE UX CONSTANTS ====================
// Constants untuk mobile-optimized UX
// Jangan ubah - ini based on Apple/Google HIG standards

export const MOBILE_UX = {
	minTouchTargetSize: "44px", // Apple/Google standard
	buttonMinHeight: "44px",
	inputMinHeight: "44px",
	spacingBetweenInputs: "16px",
};

// ==================== STEP VALIDATION RULES ====================
// Rules untuk validate sebelum user bisa move ke step berikutnya
// Soft validation (not blocking, tapi encourage user)

export const STEP_VALIDATION = {
	step1: {
		required: ["fullName", "email", "phone", "city"],
		optional: ["summary"],
	},
	step2: {
		required: ["education"], // minimal 1 entry
		optional: [],
	},
	step3: {
		required: ["experience"], // minimal 1 entry
		optional: [],
	},
	step4: {
		required: ["skills"], // minimal 1 skill
		optional: [],
	},
	step5: {
		required: [],
		optional: [],
	},
};

// ==================== HELPFUL TIPS ====================
// Tips untuk educate user about CV best practices

export const HELPFUL_TIPS = {
	summaryLength:
		"💡 Ringkasan terbaik adalah 2-3 kalimat singkat yang menonjolkan achievement utama kamu",
	descriptionBullets:
		"💡 Gunakan bullet points pendek (max 150 karakter per baris) untuk deskripsi pekerjaan agar mudah dibaca",
	dateFormat:
		'💡 Gunakan format tahun yang konsisten (contoh: 2019 - 2023, bukan "Jun 2019 - Mar 2023")',
	skillsFormat:
		"💡 Sebutkan skills yang paling relevan dengan pekerjaan yang kamu tuju. Pisahkan dengan koma.",
	noEmojis:
		"💡 Hindari emoji dan simbol khusus di CV - beberapa sistem ATS tidak bisa membacanya",
	atsOptimized:
		"✨ Semakin simple dan clean format CV kamu, semakin mudah dibaca oleh sistem ATS (Applicant Tracking System)",
};

// ==================== EXPORT TYPES ====================
export type InputHelpText = typeof INPUT_HELP_TEXT;
export type ErrorMessage = typeof ERROR_MESSAGES;
export type ButtonCopy = typeof BUTTON_COPY;
export type SoftWarning = typeof SOFT_WARNINGS;
export type DownloadMessage = typeof DOWNLOAD_MESSAGES;
export type ResetMessage = typeof RESET_MESSAGES;
