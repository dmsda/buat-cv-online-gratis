// ==================== KEYWORD AUDIT & AUTO-SUGGEST ENGINE ====================
// File ini menganalisis Job Description (JD) dan membandingkannya dengan CV user
// untuk mengidentifikasi keyword yang cocok dan memberikan saran penyesuaian.
//
// DIGUNAKAN OLEH:
// - /buat-cv/keyword-audit page
//
// ARSITEKTUR:
// 1. extractKeywords() — Ekstrak dan kategorisasi keyword dari JD
// 2. auditKeywords() — Bandingkan keyword dengan isi CV
// 3. generateSuggestions() — Buat saran penyesuaian yang aman dan jujur
//
// PRINSIP ETIKA:
// - JANGAN PERNAH menyarankan menambahkan skill/pengalaman yang tidak dimiliki
// - Saran hanya berupa perbaikan wording, bukan fabrication
// - Jika keyword tidak ada di CV, label sebagai "Belum ada"
// - Tone: membantu, netral, profesional (Bahasa Indonesia), pakai "kamu"
//
// IMPLEMENTASI:
// 100% client-side — tidak ada API call, tidak ada LLM.
// Menggunakan string matching + heuristik keyword dictionary.

// ==================== TYPES ====================

export type KeywordCategory =
	| "hardSkill"
	| "softSkill"
	| "roleTerm"
	| "industryTerm"
	| "certification";

export type KeywordStatus = "present" | "partial" | "missing";

export interface ExtractedKeyword {
	text: string;
	category: KeywordCategory;
}

export interface AuditedKeyword extends ExtractedKeyword {
	status: KeywordStatus;
	foundIn?: string; // "summary" | "experience" | "skills" | "education"
}

export interface Suggestion {
	section: "summary" | "experience" | "skills";
	message: string;
}

export interface KeywordResult {
	keywords: ExtractedKeyword[];
}

export interface AuditResult {
	auditedKeywords: AuditedKeyword[];
	presentCount: number;
	partialCount: number;
	missingCount: number;
}

export interface FullAuditResult {
	extraction: KeywordResult;
	audit: AuditResult;
	suggestions: Suggestion[];
}

// ==================== CVDATA INTERFACE (LOCAL) ====================
// Duplikasi minimal dari cvStorage.ts agar tidak circular dependency.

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
	summary?: string;
}

// ==================== STOP WORDS ====================
// Kata-kata yang diabaikan saat ekstraksi keyword.
// Gabungan English dan Bahasa Indonesia.

const STOP_WORDS = new Set([
	// English
	"a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
	"of", "with", "by", "from", "as", "is", "was", "are", "were", "be",
	"been", "being", "have", "has", "had", "do", "does", "did", "will",
	"would", "could", "should", "may", "might", "shall", "can", "need",
	"must", "it", "its", "this", "that", "these", "those", "i", "we",
	"you", "he", "she", "they", "me", "us", "him", "her", "them", "my",
	"our", "your", "his", "their", "what", "which", "who", "whom",
	"when", "where", "why", "how", "all", "each", "every", "both",
	"few", "more", "most", "other", "some", "such", "no", "not", "only",
	"own", "same", "so", "than", "too", "very", "just", "if", "then",
	"also", "about", "up", "out", "into", "over", "after", "before",
	"between", "under", "above", "below", "any", "through",
	"during", "etc", "e.g", "i.e",
	// Bahasa Indonesia
	"dan", "atau", "di", "ke", "dari", "yang", "untuk", "dengan",
	"pada", "dalam", "ini", "itu", "akan", "telah", "sudah", "belum",
	"tidak", "bukan", "ada", "adalah", "kami", "kita", "anda", "mereka",
	"saya", "dia", "nya", "jika", "maka", "agar", "supaya", "serta",
	"juga", "saat", "ketika", "setelah", "sebelum", "antara", "oleh",
	"seperti", "tentang", "lebih", "sangat", "harus", "bisa", "dapat",
	"perlu", "baik", "secara", "setiap", "semua", "hingga", "maupun",
	"sebagai", "terhadap", "melalui", "beserta", "sehingga", "ataupun",
	"meliputi", "minimal", "minimum", "tahun", "bulan",
]);

// ==================== KEYWORD DICTIONARIES ====================
// Kamus untuk mengkategorikan keyword berdasarkan domain.
// Disimpan sebagai lowercase Set untuk O(1) lookup.
//
// KENAPA PENDEKATAN DICTIONARY (bukan NLP):
// - Tidak butuh API atau model ML
// - Deterministik dan predictable
// - Performa instan (client-side)
// - Cukup akurat untuk use case ini

const HARD_SKILL_KEYWORDS = new Set([
	// Programming Languages
	"javascript", "typescript", "python", "java", "c#", "c++", "ruby",
	"go", "golang", "rust", "php", "swift", "kotlin", "scala", "r",
	"dart", "lua", "perl", "haskell", "elixir", "clojure",
	// Frontend
	"react", "reactjs", "react.js", "angular", "angularjs", "vue",
	"vuejs", "vue.js", "svelte", "next.js", "nextjs", "nuxt",
	"nuxtjs", "gatsby", "html", "html5", "css", "css3", "sass",
	"scss", "less", "tailwind", "tailwindcss", "bootstrap",
	"material ui", "mui", "chakra ui", "styled-components",
	// Backend
	"node.js", "nodejs", "express", "expressjs", "fastify", "nestjs",
	"django", "flask", "fastapi", "spring", "spring boot",
	"laravel", "rails", "ruby on rails", "asp.net", ".net",
	// Database
	"sql", "mysql", "postgresql", "postgres", "mongodb", "redis",
	"elasticsearch", "dynamodb", "firebase", "supabase", "prisma",
	"sequelize", "typeorm", "graphql", "oracle", "cassandra",
	// Cloud & DevOps
	"aws", "azure", "gcp", "google cloud", "docker", "kubernetes",
	"k8s", "terraform", "ansible", "jenkins", "ci/cd", "cicd",
	"github actions", "gitlab ci", "circleci", "nginx", "apache",
	"linux", "unix", "bash", "shell scripting",
	// Mobile
	"react native", "flutter", "android", "ios", "swift",
	"kotlin", "xamarin", "ionic",
	// Data & ML
	"machine learning", "deep learning", "artificial intelligence",
	"ai", "data science", "data analysis", "data analytics",
	"data engineering", "pandas", "numpy", "scikit-learn",
	"tensorflow", "pytorch", "keras", "spark", "hadoop",
	"tableau", "power bi", "looker", "metabase",
	// Design
	"figma", "sketch", "adobe xd", "photoshop", "illustrator",
	"invision", "zeplin", "ui design", "ux design", "ui/ux",
	// Testing
	"jest", "mocha", "cypress", "selenium", "playwright",
	"unit testing", "integration testing", "e2e testing",
	"test-driven development", "tdd", "bdd",
	// Tools
	"git", "github", "gitlab", "bitbucket", "jira", "confluence",
	"trello", "asana", "slack", "postman", "swagger",
	"visual studio code", "intellij", "webpack", "vite", "babel",
	// General Tech
	"api", "rest", "restful", "microservices", "soa",
	"agile", "scrum", "kanban", "devops", "sre",
	"system design", "architecture", "cloud computing",
	"cybersecurity", "information security", "networking",
	"blockchain", "web3", "cryptocurrency",
	// Marketing & Analytics
	"google analytics", "google ads", "facebook ads",
	"seo", "search engine optimization", "sem",
	"social media marketing", "content marketing",
	"email marketing", "crm", "salesforce", "hubspot",
	"mailchimp", "google tag manager", "gtm",
	// Finance & Accounting
	"excel", "microsoft excel", "power query", "pivot table",
	"vlookup", "sap", "erp", "quickbooks", "xero",
	"financial modeling", "budgeting", "forecasting",
	// Office
	"microsoft office", "powerpoint", "word", "outlook",
	"google workspace", "google sheets", "google docs",
]);

const SOFT_SKILL_KEYWORDS = new Set([
	"communication", "komunikasi", "teamwork", "kerja tim",
	"leadership", "kepemimpinan", "problem solving", "pemecahan masalah",
	"critical thinking", "berpikir kritis", "time management",
	"manajemen waktu", "adaptability", "adaptasi", "creativity",
	"kreativitas", "collaboration", "kolaborasi", "attention to detail",
	"detail oriented", "detail-oriented", "analytical", "analitis",
	"interpersonal", "negotiation", "negosiasi", "presentation",
	"presentasi", "public speaking", "decision making",
	"pengambilan keputusan", "conflict resolution",
	"emotional intelligence", "mentoring", "coaching",
	"self-motivated", "proactive", "proaktif", "initiative",
	"inisiatif", "multitasking", "organizational",
	"customer service", "customer-oriented",
	"strategic thinking", "berpikir strategis",
	"work under pressure", "bekerja di bawah tekanan",
]);

const ROLE_KEYWORDS = new Set([
	// Tech Roles
	"software engineer", "software developer", "web developer",
	"frontend developer", "frontend engineer", "backend developer",
	"backend engineer", "full stack developer", "fullstack developer",
	"full-stack developer", "mobile developer", "devops engineer",
	"data engineer", "data scientist", "data analyst",
	"machine learning engineer", "ml engineer", "qa engineer",
	"quality assurance", "test engineer", "sre",
	"site reliability engineer", "cloud engineer", "cloud architect",
	"solution architect", "tech lead", "technical lead",
	"engineering manager", "cto", "vp engineering",
	"product manager", "product owner", "scrum master",
	"project manager", "program manager",
	"ui designer", "ux designer", "ux researcher",
	"product designer", "graphic designer",
	// Business Roles
	"business analyst", "business development",
	"account manager", "sales manager", "marketing manager",
	"digital marketing", "content writer", "copywriter",
	"social media manager", "brand manager",
	"human resources", "hr manager", "recruiter",
	"talent acquisition", "operations manager",
	"financial analyst", "accountant", "auditor",
	"consultant", "administrator",
	// Responsibilities
	"team management", "team lead", "people management",
	"stakeholder management", "client management",
	"cross-functional", "cross functional",
	"strategic planning", "budgeting", "reporting",
	"process improvement", "continuous improvement",
	"requirements gathering", "code review",
	"system integration", "deployment", "monitoring",
	"troubleshooting", "debugging", "documentation",
	"onboarding", "training", "mentoring",
]);

const INDUSTRY_KEYWORDS = new Set([
	"fintech", "e-commerce", "ecommerce", "healthtech", "edtech",
	"saas", "b2b", "b2c", "startup", "enterprise",
	"banking", "insurance", "logistics", "supply chain",
	"manufacturing", "retail", "hospitality", "real estate",
	"telecommunications", "media", "advertising",
	"government", "public sector", "non-profit",
	"automotive", "energy", "oil and gas", "mining",
	"agriculture", "food and beverage", "fmcg",
	"pharmaceutical", "biotechnology", "construction",
]);

const CERTIFICATION_KEYWORDS = new Set([
	// Tech Certifications
	"aws certified", "azure certified", "gcp certified",
	"pmp", "prince2", "itil", "cissp", "cism",
	"comptia", "ccna", "ccnp", "oracle certified",
	"scrum certified", "csm", "psm",
	"google certified", "meta certified", "hubspot certified",
	// Degrees
	"bachelor", "sarjana", "s1", "master", "magister", "s2",
	"phd", "doktor", "s3", "diploma", "d3", "d4",
	// Professional
	"cpa", "cfa", "cia", "acca", "ca",
	"certified public accountant",
	"chartered financial analyst",
	// General academic terms
	"degree", "gelar", "sertifikasi", "certification", "certified",
	"licensed", "accredited", "terakreditasi",
]);

// ==================== HELPERS ====================

function normalizeText(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^\w\s/.#+\-]/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

// Ekstrak n-grams (1 sampai 4 kata) dari teks untuk matching phrase
function extractNgrams(text: string): string[] {
	const words = normalizeText(text).split(" ").filter(Boolean);
	const ngrams: string[] = [];

	for (let n = 1; n <= Math.min(4, words.length); n++) {
		for (let i = 0; i <= words.length - n; i++) {
			const gram = words.slice(i, i + n).join(" ");
			ngrams.push(gram);
		}
	}

	return ngrams;
}

// Cek apakah token adalah kata bermakna (bukan stop word, bukan terlalu pendek)
function isMeaningfulToken(token: string): boolean {
	if (token.length < 2) return false;
	if (STOP_WORDS.has(token)) return false;
	if (/^\d+$/.test(token)) return false;
	return true;
}

// Kategorisasi satu keyword
function categorizeKeyword(keyword: string): KeywordCategory | null {
	const lower = keyword.toLowerCase();

	if (CERTIFICATION_KEYWORDS.has(lower)) return "certification";
	if (HARD_SKILL_KEYWORDS.has(lower)) return "hardSkill";
	if (SOFT_SKILL_KEYWORDS.has(lower)) return "softSkill";
	if (ROLE_KEYWORDS.has(lower)) return "roleTerm";
	if (INDUSTRY_KEYWORDS.has(lower)) return "industryTerm";

	return null;
}

// Ambil label kategori dalam Bahasa Indonesia
export function getCategoryLabel(category: KeywordCategory): string {
	const labels: Record<KeywordCategory, string> = {
		hardSkill: "Keahlian Teknis",
		softSkill: "Keahlian Non-Teknis",
		roleTerm: "Peran & Tanggung Jawab",
		industryTerm: "Istilah Industri",
		certification: "Sertifikasi & Pendidikan",
	};
	return labels[category];
}

// Ambil label status dalam Bahasa Indonesia
export function getStatusLabel(status: KeywordStatus): string {
	const labels: Record<KeywordStatus, string> = {
		present: "Sudah ada",
		partial: "Perlu diperjelas",
		missing: "Belum ada",
	};
	return labels[status];
}

// ==================== 1. KEYWORD EXTRACTION ====================
// Ekstrak keyword dari teks Job Description.
// Menggunakan n-gram matching terhadap dictionary.
//
// KENAPA N-GRAM:
// Banyak keyword penting berupa phrase (2-4 kata), misalnya:
// "machine learning", "react native", "project manager"
// Single-word tokenization akan kehilangan makna phrase ini.

export function extractKeywords(jdText: string): KeywordResult {
	if (!jdText || !jdText.trim()) {
		return { keywords: [] };
	}

	const ngrams = extractNgrams(jdText);
	const seen = new Set<string>(); // Hindari duplikat
	const keywords: ExtractedKeyword[] = [];

	// Prioritas: phrase lebih panjang dulu (4-gram → 1-gram)
	// Ini mencegah "machine" dan "learning" diekstrak terpisah
	// ketika "machine learning" sudah ditemukan sebagai satu phrase.
	const sortedNgrams = ngrams.sort((a, b) => {
		const aWords = a.split(" ").length;
		const bWords = b.split(" ").length;
		return bWords - aWords; // Longer first
	});

	for (const gram of sortedNgrams) {
		if (seen.has(gram)) continue;

		const category = categorizeKeyword(gram);
		if (category) {
			// Cek apakah gram ini sudah tercakup oleh phrase lebih panjang
			const isSubstringOfExisting = keywords.some(
				(k) => k.text !== gram && k.text.includes(gram)
			);
			if (isSubstringOfExisting) continue;

			seen.add(gram);
			keywords.push({ text: gram, category });
		}
	}

	// Juga cek single meaningful words yang belum tercakup
	const words = normalizeText(jdText).split(" ").filter(isMeaningfulToken);
	for (const word of words) {
		if (seen.has(word)) continue;

		const category = categorizeKeyword(word);
		if (category) {
			seen.add(word);
			keywords.push({ text: word, category });
		}
	}

	return { keywords };
}

// ==================== 2. KEYWORD AUDIT ====================
// Bandingkan keyword yang diekstrak dengan isi CV user.
// Setiap keyword diklasifikasikan:
// - PRESENT: Ditemukan persis di CV
// - PARTIAL: Kata kunci sebagian cocok (misal: "data" ada tapi "data analysis" belum)
// - MISSING: Tidak ditemukan sama sekali
//
// Matching dilakukan terhadap semua section CV:
// summary, experience descriptions, skills, education

export function auditKeywords(
	extraction: KeywordResult,
	cvData: CVData
): AuditResult {
	// Gabungkan semua teks CV menjadi satu corpus untuk matching
	const summary = normalizeText(
		cvData.basics?.summary || cvData.summary || ""
	);

	const experienceText = normalizeText(
		(cvData.experience || [])
			.map((exp) => `${exp.position} ${exp.company} ${exp.description}`)
			.join(" ")
	);

	const skillsText = normalizeText((cvData.skills || []).join(" "));

	const educationText = normalizeText(
		(cvData.education || [])
			.map((edu) => `${edu.school} ${edu.major}`)
			.join(" ")
	);

	// Map section label untuk hasil "foundIn"
	const sections: Array<{ name: string; text: string }> = [
		{ name: "summary", text: summary },
		{ name: "experience", text: experienceText },
		{ name: "skills", text: skillsText },
		{ name: "education", text: educationText },
	];

	const auditedKeywords: AuditedKeyword[] = extraction.keywords.map(
		(keyword) => {
			const lower = keyword.text.toLowerCase();

			// Cek exact match di setiap section
			for (const section of sections) {
				if (section.text.includes(lower)) {
					return {
						...keyword,
						status: "present" as KeywordStatus,
						foundIn: section.name,
					};
				}
			}

			// Cek partial match — jika keyword multi-word, cek per kata
			const keywordWords = lower.split(" ").filter(isMeaningfulToken);
			if (keywordWords.length > 1) {
				const fullText = sections.map((s) => s.text).join(" ");
				const matchCount = keywordWords.filter((w) =>
					fullText.includes(w)
				).length;

				if (matchCount > 0 && matchCount < keywordWords.length) {
					return {
						...keyword,
						status: "partial" as KeywordStatus,
					};
				}

				// Jika semua kata ditemukan (tapi bukan sebagai phrase utuh)
				if (matchCount === keywordWords.length) {
					return {
						...keyword,
						status: "partial" as KeywordStatus,
					};
				}
			}

			return {
				...keyword,
				status: "missing" as KeywordStatus,
			};
		}
	);

	return {
		auditedKeywords,
		presentCount: auditedKeywords.filter((k) => k.status === "present")
			.length,
		partialCount: auditedKeywords.filter((k) => k.status === "partial")
			.length,
		missingCount: auditedKeywords.filter((k) => k.status === "missing")
			.length,
	};
}

// ==================== 3. SUGGESTION GENERATION ====================
// Buat saran penyesuaian yang AMAN dan JUJUR.
//
// PRINSIP UTAMA:
// - Saran hanya berupa perbaikan wording, BUKAN fabrication
// - JANGAN PERNAH menyuruh user menambahkan skill yang tidak dimiliki
// - Jika keyword missing → sarankan hanya jika masuk akal
// - Tone: membantu, bukan menghakimi
//
// CONTOH BURUK (DILARANG):
// ❌ "Tambahkan Kubernetes ke CV kamu"
//
// CONTOH BAIK:
// ✅ "Jika kamu pernah menggunakan container orchestration,
//     pertimbangkan menyebutkannya secara spesifik."

export function generateSuggestions(
	audit: AuditResult,
	cvData: CVData
): Suggestion[] {
	const suggestions: Suggestion[] = [];
	const summary = (cvData.basics?.summary || cvData.summary || "").trim();
	const skills = cvData.skills || [];
	const experience = cvData.experience || [];

	// ---- SARAN UNTUK RINGKASAN PROFESIONAL ----
	const missingRoleTerms = audit.auditedKeywords.filter(
		(k) => k.category === "roleTerm" && k.status !== "present"
	);

	if (missingRoleTerms.length > 0 && summary.length > 0) {
		const terms = missingRoleTerms
			.slice(0, 3)
			.map((k) => `"${k.text}"`)
			.join(", ");
		suggestions.push({
			section: "summary",
			message: `Pertimbangkan menyebutkan istilah terkait peran seperti ${terms} di ringkasan profesional kamu, jika memang relevan dengan pengalaman kamu.`,
		});
	}

	if (summary.length === 0) {
		suggestions.push({
			section: "summary",
			message:
				"Kamu belum menulis ringkasan profesional. Ringkasan yang baik membantu perekrut memahami profil kamu dengan cepat.",
		});
	}

	if (summary.length > 0 && summary.length < 80) {
		suggestions.push({
			section: "summary",
			message:
				"Ringkasan profesional kamu cukup singkat. Pertimbangkan menambahkan istilah yang relevan dari lowongan ini, jika memang sesuai pengalaman kamu.",
		});
	}

	// ---- SARAN UNTUK PENGALAMAN KERJA ----
	const missingHardSkills = audit.auditedKeywords.filter(
		(k) => k.category === "hardSkill" && k.status === "missing"
	);

	const partialHardSkills = audit.auditedKeywords.filter(
		(k) => k.category === "hardSkill" && k.status === "partial"
	);

	if (partialHardSkills.length > 0 && experience.length > 0) {
		const terms = partialHardSkills
			.slice(0, 3)
			.map((k) => `"${k.text}"`)
			.join(", ");
		suggestions.push({
			section: "experience",
			message: `Beberapa keahlian teknis sebagian cocok: ${terms}. Pertimbangkan menuliskan istilah lengkapnya di deskripsi pengalaman kerja kamu.`,
		});
	}

	if (experience.length > 0) {
		// Cek apakah deskripsi pengalaman menggunakan action verbs
		const hasShortDescriptions = experience.some(
			(exp) => exp.description && exp.description.length < 50
		);
		if (hasShortDescriptions) {
			suggestions.push({
				section: "experience",
				message:
					"Beberapa deskripsi pengalaman kerja kamu cukup singkat. Coba jelaskan pencapaian kamu dengan lebih detail.",
			});
		}
	}

	if (experience.length === 0) {
		suggestions.push({
			section: "experience",
			message:
				"Kamu belum menambahkan pengalaman kerja. Bagian ini penting agar kata kunci dari lowongan bisa lebih mudah ditemukan.",
		});
	}

	// ---- SARAN UNTUK KEAHLIAN ----
	const presentSkillKeywords = audit.auditedKeywords.filter(
		(k) =>
			k.category === "hardSkill" &&
			k.status === "present" &&
			k.foundIn === "skills"
	);

	// Sarankan ekspansi singkatan
	const abbreviationPairs: Array<[string, string]> = [
		["seo", "Search Engine Optimization (SEO)"],
		["sem", "Search Engine Marketing (SEM)"],
		["crm", "Customer Relationship Management (CRM)"],
		["erp", "Enterprise Resource Planning (ERP)"],
		["ui/ux", "UI/UX Design"],
		["ci/cd", "Continuous Integration/Continuous Deployment (CI/CD)"],
		["ai", "Artificial Intelligence (AI)"],
		["ml", "Machine Learning (ML)"],
	];

	for (const [abbr, full] of abbreviationPairs) {
		const hasAbbr = skills.some(
			(s) => s.toLowerCase() === abbr || s.toLowerCase().includes(abbr)
		);
		const hasFull = skills.some((s) =>
			s.toLowerCase().includes(full.toLowerCase())
		);

		if (hasAbbr && !hasFull) {
			suggestions.push({
				section: "skills",
				message: `Kamu menulis "${abbr.toUpperCase()}" di keahlian. Pertimbangkan menulis versi lengkapnya: "${full}" agar lebih mudah dibaca sistem rekrutmen.`,
			});
		}
	}

	if (skills.length === 0) {
		suggestions.push({
			section: "skills",
			message:
				"Kamu belum menambahkan keahlian. Bagian ini penting karena sistem rekrutmen sering mencocokkan kata kunci dari lowongan dengan daftar keahlian kamu.",
		});
	}

	// Saran umum jika ada banyak missing keywords
	if (missingHardSkills.length > 5 && skills.length > 0) {
		suggestions.push({
			section: "skills",
			message:
				"Beberapa keahlian teknis dari lowongan belum ditemukan di CV kamu. Tambahkan hanya jika kamu memang memiliki pengalaman menggunakannya.",
		});
	}

	return suggestions;
}

// ==================== MAIN ENTRY POINT ====================
// Fungsi utama yang menjalankan seluruh pipeline:
// Extraction → Audit → Suggestions
//
// Dipanggil oleh keyword-audit page setelah user submit JD.

export function runFullAudit(
	jdText: string,
	cvData: CVData
): FullAuditResult {
	const extraction = extractKeywords(jdText);
	const audit = auditKeywords(extraction, cvData);
	const suggestions = generateSuggestions(audit, cvData);

	return { extraction, audit, suggestions };
}
