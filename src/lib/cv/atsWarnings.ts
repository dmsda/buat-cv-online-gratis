// ==================== ATS WARNINGS & UX GUARDRAILS ====================
// Utility untuk provide soft warnings kepada user tentang ATS best practices
// PENTING: Warnings ini INFORMATIF, bukan BLOCKING
// User tetap bisa lanjut meskipun ada warning
//
// Tujuan:
// 1. Educate user tentang ATS best practices
// 2. Prevent common mistakes tanpa be annoying
// 3. Improve CV quality secara natural
//
// Strategy:
// - Light touch, friendly tone
// - Suggest improvements, bukan demand
// - Show warning hanya saat user sudah input sesuatu
// - Make it easy untuk dismiss/ignore

interface CVData {
	basics: {
		fullName: string;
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
}

export interface ATSWarning {
	id: string;
	severity: "info" | "warning"; // info = friendly tip, warning = important
	message: string;
	field?: string; // field yang bermasalah
	suggestion: string; // actionable suggestion
}

// ==================== CHECK: SUMMARY LENGTH ====================
// Ringkasan yang terlalu panjang sulit dibaca oleh ATS
// Ideal: 2-3 kalimat (100-200 characters)

function checkSummaryLength(summary: string): ATSWarning | null {
	if (!summary || summary.trim().length === 0) return null;

	const wordCount = summary.trim().split(/\s+/).length;

	// Jika summary > 100 words, itu terlalu panjang
	if (wordCount > 100) {
		return {
			id: "summary-too-long",
			severity: "info",
			message: `Ringkasan kamu cukup panjang (${wordCount} kata)`,
			field: "summary",
			suggestion:
				"Usahakan 2-3 kalimat singkat agar lebih mudah dibaca oleh sistem ATS. Fokus pada achievement utama kamu.",
		};
	}

	return null;
}

// ==================== CHECK: EXPERIENCE DESCRIPTION FORMAT ====================
// Description yang panjang dan tanpa struktur sulit dibaca ATS
// Ideal: bullet points (dengan dash/hyphen) atau paragraf singkat

function checkExperienceDescription(description: string): ATSWarning | null {
	if (!description || description.trim().length === 0) return null;

	const lines = description
		.split("\n")
		.filter((line) => line.trim().length > 0);
	const hasLongLine = lines.some((line) => line.trim().length > 150);

	if (hasLongLine) {
		return {
			id: "exp-description-long-lines",
			severity: "info",
			message: "Ada baris yang sangat panjang di deskripsi pekerjaan",
			suggestion:
				"Pecah menjadi beberapa poin singkat (max 150 karakter per baris). Gunakan dash (-) atau bullet points.",
		};
	}

	return null;
}

// ==================== CHECK: SPECIAL CHARACTERS & EMOJIS ====================
// Emojis dan special characters bisa tidak terbaca di ATS systems
// Warning user tentang ini, tapi jangan block

function checkSpecialCharacters(text: string): ATSWarning | null {
	if (!text) return null;

	// Regex untuk detect emojis dan unusual symbols
	const emojiRegex =
		/(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff])/g;
	const hasEmoji = emojiRegex.test(text);

	if (hasEmoji) {
		return {
			id: "special-characters-emoji",
			severity: "info",
			message: "Ditemukan emoji atau simbol khusus di CV kamu",
			suggestion:
				"Beberapa sistem ATS mungkin tidak bisa membaca emoji/simbol. Pertimbangkan menggunakan text biasa.",
		};
	}

	return null;
}

// ==================== CHECK: SKILL FORMAT ====================
// Skills harus comma-separated, tidak ada tags atau emojis

function checkSkillsFormat(skills: string[]): ATSWarning | null {
	if (!skills || skills.length === 0) return null;

	const problematicSkills = skills.filter((skill) => {
		// Check untuk emojis, special symbols
		const hasSpecialChar = /[^\w\s\-\+\#]/g.test(skill);
		const isTooLong = skill.length > 50;

		return hasSpecialChar || isTooLong;
	});

	if (problematicSkills.length > 0) {
		return {
			id: "skills-format-issue",
			severity: "info",
			message: `${problematicSkills.length} skill punya format yang mungkin tidak dibaca ATS`,
			suggestion:
				"Gunakan text biasa tanpa emoji atau simbol khusus. Contoh: 'Java', 'Project Management', bukan 'Java ⭐' atau 'PM/Team Lead'",
		};
	}

	return null;
}

// ==================== CHECK: MISSING IMPORTANT SECTIONS ====================
// Soft warning jika ada section yang kosong (tapi user sudah mulai input di section lain)

function checkMissingSection(cvData: CVData): ATSWarning | null {
	const hasBasics = !!cvData.basics.fullName?.trim();
	const hasEducation = cvData.education && cvData.education.length > 0;
	const hasExperience = cvData.experience && cvData.experience.length > 0;
	const hasSkills = cvData.skills && cvData.skills.length > 0;

	// Jika user sudah input experience tapi belum ada education, warn
	if (hasExperience && !hasEducation) {
		return {
			id: "missing-education",
			severity: "info",
			message: "Riwayat pendidikan kosong",
			suggestion:
				"Tambahkan minimal satu riwayat pendidikan (sekolah, universitas, atau kursus). ATS systems biasanya expect ini.",
		};
	}

	// Jika user input experience dan education tapi belum skills
	if ((hasExperience || hasEducation) && !hasSkills) {
		return {
			id: "missing-skills",
			severity: "info",
			message: "Belum ada keahlian yang ditambahkan",
			suggestion:
				"Tambahkan beberapa skill (bahasa pemrograman, tools, soft skills). Ini membantu ATS match dengan job posting.",
		};
	}

	return null;
}

// ==================== CHECK: DATE FORMAT CONSISTENCY ====================
// Dates harus consistent (YYYY format)

function checkDateFormats(cvData: CVData): ATSWarning | null {
	const invalidDates: string[] = [];

	// Check education dates
	cvData.education.forEach((edu) => {
		if (edu.yearStart && !/^\d{4}$/.test(edu.yearStart)) {
			invalidDates.push(
				`Pendidikan: tahun mulai tidak valid (${edu.yearStart})`
			);
		}
		if (edu.yearEnd && !/^\d{4}$/.test(edu.yearEnd)) {
			invalidDates.push(
				`Pendidikan: tahun selesai tidak valid (${edu.yearEnd})`
			);
		}
	});

	// Check experience dates
	cvData.experience.forEach((exp) => {
		if (exp.yearStart && !/^\d{4}$/.test(exp.yearStart)) {
			invalidDates.push(
				`Pengalaman: tahun mulai tidak valid (${exp.yearStart})`
			);
		}
		if (exp.yearEnd && !/^\d{4}$/.test(exp.yearEnd)) {
			invalidDates.push(
				`Pengalaman: tahun selesai tidak valid (${exp.yearEnd})`
			);
		}
	});

	if (invalidDates.length > 0) {
		return {
			id: "invalid-date-format",
			severity: "warning",
			message: "Ada tahun yang tidak valid",
			suggestion: `Gunakan format tahun 4 digit (contoh: 2023). Format tidak valid: ${invalidDates.join(
				"; "
			)}`,
		};
	}

	return null;
}

// ==================== MAIN FUNCTION: GET ALL ATS WARNINGS ====================
// Scan seluruh CV data dan return array of warnings
// User bisa see semua warnings dan decide mana yang ingin di-fix
//
// RETURNS:
// - Array of ATSWarning
// - Empty array jika tidak ada warning

export function getATSWarnings(cvData: CVData): ATSWarning[] {
	const warnings: ATSWarning[] = [];

	// Check summary length
	const summaryWarning = checkSummaryLength(cvData.basics.summary || "");
	if (summaryWarning) warnings.push(summaryWarning);

	// Check date formats
	const dateWarning = checkDateFormats(cvData);
	if (dateWarning) warnings.push(dateWarning);

	// Check skills format
	const skillsWarning = checkSkillsFormat(cvData.skills);
	if (skillsWarning) warnings.push(skillsWarning);

	// Check missing sections
	const missingWarning = checkMissingSection(cvData);
	if (missingWarning) warnings.push(missingWarning);

	// Check for special characters di semua text fields
	const allText = [
		cvData.basics.fullName,
		cvData.basics.summary,
		cvData.education.map((e) => e.school).join(" "),
		cvData.experience.map((e) => e.description).join(" "),
	].join(" ");

	const specialCharWarning = checkSpecialCharacters(allText);
	if (specialCharWarning) warnings.push(specialCharWarning);

	// Check experience descriptions
	if (cvData.experience.length > 0) {
		const expDescWarnings = cvData.experience
			.map((exp) => checkExperienceDescription(exp.description))
			.filter((w) => w !== null) as ATSWarning[];

		// Hanya warning pertama, bukan semua
		if (expDescWarnings.length > 0) {
			warnings.push(expDescWarnings[0]);
		}
	}

	return warnings;
}

// ==================== HELPER: GET WARNING BY ID ====================
// Get specific warning dari list

export function findWarningById(
	warnings: ATSWarning[],
	id: string
): ATSWarning | undefined {
	return warnings.find((w) => w.id === id);
}

// ==================== HELPER: DISMISS WARNING ====================
// User bisa dismiss warning (track di localStorage)

const DISMISSED_WARNINGS_KEY = "dismissed-ats-warnings";

export function dismissWarning(warningId: string): void {
	try {
		const dismissed = JSON.parse(
			localStorage.getItem(DISMISSED_WARNINGS_KEY) || "[]"
		) as string[];

		if (!dismissed.includes(warningId)) {
			dismissed.push(warningId);
			localStorage.setItem(DISMISSED_WARNINGS_KEY, JSON.stringify(dismissed));
		}
	} catch (error) {
		console.error("Error dismissing warning:", error);
	}
}

// ==================== HELPER: GET VISIBLE WARNINGS ====================
// Return warnings yang belum di-dismiss user

export function getVisibleWarnings(warnings: ATSWarning[]): ATSWarning[] {
	try {
		const dismissed = JSON.parse(
			localStorage.getItem(DISMISSED_WARNINGS_KEY) || "[]"
		) as string[];

		return warnings.filter((w) => !dismissed.includes(w.id));
	} catch (error) {
		return warnings;
	}
}

// ==================== HELPER: CLEAR DISMISSED WARNINGS ====================
// Reset dismissed warnings (for testing or reset CV)

export function clearDismissedWarnings(): void {
	try {
		localStorage.removeItem(DISMISSED_WARNINGS_KEY);
	} catch (error) {
		console.error("Error clearing dismissed warnings:", error);
	}
}
