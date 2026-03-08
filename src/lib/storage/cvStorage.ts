// ==================== CV DATA STORAGE UTILITY ====================
// File ini handle semua operasi localStorage untuk CV data
// Digunakan oleh CVContext dan route handlers
//
// ALASAN MENGGUNAKAN localStorage (bukan backend):
// - MVP SaaS tanpa authentication
// - Data user tidak perlu disimpan di server
// - Lebih cepat, offline-capable
// - Browser native API, no dependency
// - Data hanya di-share antar pages, bukan cross-device
//
// SAFETY CONSIDERATIONS:
// - Try-catch untuk prevent crash jika localStorage corrupt
// - JSON parse/stringify error handling
// - Graceful fallback ke empty object

// ==================== TEMPLATE MODE ====================
// templateMode menentukan tampilan CV yang dihasilkan:
// - "ats": Klasik hitam-putih, paling aman untuk semua ATS
// - "modern": Sedikit lebih rapi (garis pemisah, spacing lebih lega), tetap ATS-safe
//
// KENAPA ATS MODE DEFAULT:
// Mayoritas pelamar kerja online diproses lewat ATS. Mode ATS menjamin
// format paling sederhana yang bisa dibaca oleh semua parser.
//
// KENAPA MODERN MODE TETAP TERBATAS:
// Ikon, kolom ganda, tabel, progress bar, dan foto DILARANG di kedua mode
// karena elemen-elemen tersebut sering gagal di-parse ATS.

export type TemplateMode = "ats" | "modern";

interface CVData {
	basics: {
		fullName: string;
		jobTitle?: string;
		email: string;
		phone: string;
		city: string;
		linkedin?: string;
		summary?: string;
	};
	education: Array<{
		id: string;
		school: string;
		major: string;
		yearStart: string;
		yearEnd: string;
	}>;
	experience: Array<{
		id: string;
		company: string;
		position: string;
		yearStart: string;
		yearEnd: string;
		description: string;
	}>;
	skills: string[];
	// Default: "ats" — lihat komentar di atas
	templateMode?: TemplateMode;
}

const STORAGE_KEY = "cvData";
const LEGACY_STORAGE_KEYS = ["cv-data"];

// ==================== HELPER: DEFAULT CV DATA ====================
// Struktur default jika user baru atau localStorage kosong

function getDefaultCVData(): CVData {
	return {
		basics: {
			fullName: "",
			email: "",
			phone: "",
			city: "",
			summary: "",
		},
		education: [],
		experience: [],
		skills: [],
		templateMode: "ats",
	};
}

// ==================== SAVE CV DATA ====================
// Simpan CV data ke localStorage
// Dipanggil dari CVContext setiap ada perubahan data
//
// PARAMETER:
// - data: CVData object yang akan disimpan
//
// RETURNS:
// - true jika berhasil, false jika error
//
// ERROR HANDLING:
// - Jika localStorage penuh atau error -> return false
// - Caller harus handle error (show toast, retry, etc)

export function saveCvData(data: CVData): boolean {
	try {
		const jsonString = JSON.stringify(data);
		localStorage.setItem(STORAGE_KEY, jsonString);
		// Cleanup old key to keep source of truth single-key.
		for (const legacyKey of LEGACY_STORAGE_KEYS) {
			localStorage.removeItem(legacyKey);
		}
		console.log("[CVStorage] Data saved successfully");
		return true;
	} catch (error) {
		console.error("[CVStorage] Error saving data:", error);
		// Possible errors:
		// - QuotaExceededError: localStorage penuh
		// - SecurityError: localStorage diblock (incognito mode)
		return false;
	}
}

// ==================== LOAD CV DATA ====================
// Muat CV data dari localStorage
// Dipanggil saat aplikasi pertama kali mount (di CVProvider)
//
// RETURNS:
// - CVData jika ada di localStorage
// - Default empty CVData jika kosong atau error
//
// ERROR HANDLING:
// - JSON.parse error -> return default data
// - localStorage kosong -> return default data
// - Tidak akan crash, selalu return valid CVData

export function loadCvData(): CVData {
	try {
		const stored =
			localStorage.getItem(STORAGE_KEY) ??
			LEGACY_STORAGE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean) ??
			null;

		// Jika tidak ada data di localStorage
		if (!stored) {
			console.log("[CVStorage] No data in localStorage, using default");
			return getDefaultCVData();
		}

		// Parse JSON string
		const data = JSON.parse(stored) as CVData;

		// Validasi struktur data (basic check)
		if (
			!data.basics ||
			!Array.isArray(data.education) ||
			!Array.isArray(data.experience)
		) {
			console.warn("[CVStorage] Invalid data structure, using default");
			return getDefaultCVData();
		}

		// Backward compatibility: data lama tanpa templateMode default ke "ats"
		if (!data.templateMode) {
			data.templateMode = "ats";
		}

		console.log("[CVStorage] Data loaded successfully");
		return data;
	} catch (error) {
		console.error("[CVStorage] Error loading data:", error);
		// Possible errors:
		// - JSON.parse error: data corrupt
		// - TypeError: invalid data structure
		// Fallback ke default data agar tidak crash
		return getDefaultCVData();
	}
}

// ==================== CLEAR CV DATA ====================
// Hapus CV data dari localStorage
// Dipanggil saat user reset/clear data
//
// RETURNS:
// - true jika berhasil, false jika error

export function clearCvData(): boolean {
	try {
		localStorage.removeItem(STORAGE_KEY);
		for (const legacyKey of LEGACY_STORAGE_KEYS) {
			localStorage.removeItem(legacyKey);
		}
		console.log("[CVStorage] Data cleared successfully");
		return true;
	} catch (error) {
		console.error("[CVStorage] Error clearing data:", error);
		return false;
	}
}

// ==================== CHECK DATA EXISTS ====================
// Check apakah ada data CV di localStorage
// Useful untuk redirect logic (preview/download page)
//
// RETURNS:
// - true jika ada data meaningful
// - false jika kosong atau invalid

export function hasCvData(): boolean {
	try {
		const stored =
			localStorage.getItem(STORAGE_KEY) ??
			LEGACY_STORAGE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean) ??
			null;
		if (!stored) return false;

		const data = JSON.parse(stored) as CVData;

		// Check apakah ada minimal data
		const hasBasics = !!data.basics?.fullName?.trim();
		const hasEducation =
			Array.isArray(data.education) && data.education.length > 0;
		const hasExperience =
			Array.isArray(data.experience) && data.experience.length > 0;

		return hasBasics || hasEducation || hasExperience;
	} catch (error) {
		return false;
	}
}

// ==================== EXPORT TYPES ====================
// Export type agar bisa digunakan di component lain

export type { CVData };
// TemplateMode juga di-export dari atas untuk kemudahan import
