// ==================== CV TEMPLATE — SINGLE SOURCE OF TRUTH ====================
// File ini menghasilkan HTML string untuk CV. Digunakan oleh:
// - Preview page (iframe srcDoc)
// - Download route (Puppeteer PDF generation)
//
// ARSITEKTUR TEMPLATE MODE:
// - generateCVHtml() adalah SATU-SATUNYA entry point
// - Dua mode tersedia: "ats" (default) dan "modern"
// - Kedua mode menggunakan HTML YANG SAMA — hanya CSS yang berbeda
// - Ini menjamin tidak ada duplikasi logika rendering
//
// ==================== STANDAR ATS INTERNASIONAL ====================
//
// KENAPA FORMAT INI:
// ATS (Applicant Tracking System) digunakan oleh 90%+ perusahaan besar
// (LinkedIn, Jobstreet, Workday, Greenhouse, dll.) untuk menyaring lamaran.
// Parser ATS bekerja paling baik dengan format berikut:
//
// 1. SINGLE-COLUMN LAYOUT — Parser membaca top-to-bottom, kiri-ke-kanan.
//    Multi-column membingungkan parsing order.
//
// 2. TANPA ELEMEN VISUAL — Ikon, grafis, progress bar, tabel, foto
//    TIDAK terbaca oleh ATS dan sering memecah struktur parsing.
//
// 3. SEMANTIC HTML — h1, h2, p, ul, li. ATS parser mengandalkan
//    tag semantik untuk mengidentifikasi section.
//
// 4. URUTAN SECTION INTERNASIONAL:
//    Contact → Professional Summary → Work Experience → Skills → Education
//    Ini adalah urutan yang diharapkan oleh recruiter dan ATS global.
//    Work Experience HARUS sebelum Education karena:
//    - Recruiter paling tertarik dengan pengalaman kerja
//    - ATS memberikan bobot lebih tinggi pada section awal
//    - Standar ini digunakan di US, UK, EU, dan ASEAN
//
// 5. EXPERIENCE FORMAT — Job Title PERTAMA (bold), lalu Company + dates.
//    Ini memungkinkan ATS dan recruiter langsung melihat role.
//
// 6. FONT LIGATURE DISABLED — Ligature bisa membuat karakter gabungan
//    yang tidak terbaca oleh text extraction ATS.
//
// 7. SECTION KOSONG TIDAK DIRENDER — ATS bingung dengan heading
//    tanpa konten di bawahnya. Jangan tampilkan placeholder "N/A".
//
// PERBEDAAN ATS vs MODERN MODE:
// - ATS: Hitam-putih murni, tanpa dekorasi, menyerupai resume Word klasik
// - Modern: Garis pemisah abu-abu tipis di bawah heading section,
//   nama sedikit lebih besar, spacing lebih lega
//
// YANG TETAP DILARANG DI MODERN MODE:
// Ikon, progress bar, tabel, kolom ganda, foto, skill rating
// Elemen-elemen ini sering gagal di-parse banyak ATS

import type { TemplateMode } from "@/lib/storage/cvStorage";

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
	summary?: string;
	templateMode?: TemplateMode;
}

// ==================== HELPERS ====================

function escapeHtml(text: string): string {
	const map: Record<string, string> = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#039;",
	};
	return text.replace(/[&<>"']/g, (char) => map[char]);
}

function normalizeContent(text: string): string {
	if (!text) return "";
	return text
		.replace(/\r\n/g, "\n")
		.replace(/\t/g, " ")
		.replace(/\s{2,}/g, " ")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

function formatDateRange(startYear: string, endYear: string): string {
	const start = normalizeContent(startYear || "");
	const end = normalizeContent(endYear || "");

	if (start && end) return `${start} – ${end}`;
	return start || end || "";
}

// Pecah deskripsi menjadi bullet points.
// ATS lebih mudah parsing bullet points dibanding paragraf panjang.
// Bullet points juga membantu recruiter scan CV lebih cepat.
function splitDescriptionToBullets(description: string): string[] {
	const normalized = normalizeContent(description);
	if (!normalized) return [];

	const lines = normalized
		.split("\n")
		.map((line) => line.replace(/^[-*•]\s*/, "").trim())
		.filter(Boolean);

	if (lines.length > 1) return lines;

	// Jika user menulis satu paragraf panjang, pecah ringan agar jadi poin yang mudah dibaca.
	const bySemicolon = normalized
		.split(";")
		.map((item) => item.trim())
		.filter(Boolean);
	if (bySemicolon.length > 1) return bySemicolon;

	return [normalized];
}

// ==================== CSS: ATS MODE ====================
// Desain sengaja KLASIK hitam-putih:
// - ATS membaca text lebih konsisten pada layout sederhana
// - Tidak ada elemen visual dekoratif yang bisa mengganggu parsing
// - Tampilan menyerupai resume tradisional dokumen cetak
// - Fokus pada hierarki konten, bukan elemen visual
//
// Font stack: Arial → Calibri → Times New Roman → Garamond
// Semua font ini terbukti kompatibel dengan ATS major.
// JANGAN gunakan font dekoratif atau custom web fonts.

function getATSStyles(): string {
	return `
		@page {
			size: A4;
			margin: 20mm;
		}

		html,
		body {
			background: #fff;
			color: #000;
			margin: 0;
			padding: 0;
			font-family: Arial, Calibri, "Times New Roman", Garamond, system-ui, sans-serif;
			font-size: 11pt;
			line-height: 1.45;
			font-variant-ligatures: none;
			font-feature-settings: "liga" 0;
		}

		body {
			max-width: 100%;
			text-align: left;
			box-sizing: border-box;
			overflow-wrap: break-word;
			word-break: break-word;
		}

		/* Padding hanya untuk preview di browser.
		   PDF menggunakan @page margin, DOCX menggunakan document margin. */
		@media screen {
			body {
				padding: 24pt 28pt;
			}
		}

		/* Nama kandidat — elemen terbesar di halaman.
		   UPPERCASE sesuai standar Glints-style ATS resume.
		   ATS mengandalkan h1 untuk identifikasi nama.
		   Centered — preferensi user. */
		h1 {
			margin: 0 0 2pt 0;
			font-size: 18pt;
			line-height: 1.15;
			font-weight: 700;
			text-align: center;
			letter-spacing: 0.4pt;
			text-transform: uppercase;
		}

		/* Job title saat ini — di bawah nama.
		   Centered — preferensi user. */
		.current-title {
			margin: 0 0 4pt 0;
			font-size: 11.5pt;
			text-align: center;
			font-weight: 400;
		}

		/* Section headings — bold, sedikit lebih besar dari body.
		   UPPERCASE agar ATS parser mudah mengenali section boundaries.
		   Border-bottom hitam 1pt — membantu recruiter scanning cepat.
		   Hanya bottom border — bersih, profesional, ATS-safe.
		   Border ini HARUS konsisten di Preview, PDF, dan DOCX.

		   SPACING RATIONALE:
		   - margin-top 18pt — cukup jelas memisahkan section, tapi
		     tidak terlalu besar agar CV tetap kompak (1 halaman).
		   - padding-bottom 3pt — border menempel dekat teks heading.
		   - margin-bottom 6pt — konten dimulai cepat setelah border.
		   CV yang terlalu longgar membuang ruang dan mengurangi
		   jumlah informasi yang muat di satu halaman. */
		h2 {
			margin: 18pt 0 6pt 0;
			font-size: 12.5pt;
			font-weight: 700;
			text-transform: uppercase;
			letter-spacing: 0.4pt;
			padding-bottom: 3pt;
			border-bottom: 1pt solid #000;
		}

		p {
			margin: 0 0 4pt 0;
		}

		/* Ringkasan profesional — text-align justify untuk kesan rapi.
		   Konten harus keyword-rich dan relevan dengan target pekerjaan. */
		.summary-text {
			margin: 0 0 8pt 0;
			text-align: justify;
			overflow-wrap: break-word;
			word-break: break-word;
		}

		/* Job title line — bold, jelas terpisah dari company info */
		.job-title {
			margin: 0 0 2pt 0;
			font-size: 11.2pt;
			font-weight: 700;
			line-height: 1.35;
		}

		/* Company + date line — di bawah job title */
		.job-company {
			margin: 0 0 4pt 0;
			font-size: 11pt;
			line-height: 1.35;
		}

		/* Date range di sisi kanan baris company.
		   Float right agar tidak memakan space baris baru. */
		.date-inline {
			float: right;
			font-weight: 400;
		}

		/* Education entry — degree bold, institution + tahun di baris kedua */
		.edu-degree {
			margin: 0 0 2pt 0;
			font-size: 11pt;
			font-weight: 700;
		}

		.edu-detail {
			margin: 0 0 9pt 0;
			font-size: 11pt;
		}

		/* Bullet points — standar ATS menggunakan ul/li.
		   Hindari simbol custom atau karakter unicode aneh.
		   Margin bawah ul dikurangi agar tidak ada gap
		   berlebihan sebelum entry berikutnya. */
		ul {
			margin: 0 0 4pt 18pt;
			padding: 0;
		}

		li {
			margin: 0 0 3pt 0;
			line-height: 1.35;
		}

		/* Contact info — plain text, inline, centered, tanpa ikon.
		   TIDAK boleh di header/footer karena banyak ATS skip area itu.
		   Format: City | Phone | Email | LinkedIn.
		   Margin-bottom 12pt — compact gap ke section pertama. */
		.contact-line {
			margin: 0 0 12pt 0;
			font-size: 10.8pt;
			text-align: center;
		}

		/* Skills sebagai comma-separated atau bullet list sederhana.
		   Tanpa rating, tanpa progress bar, tanpa ikon. */
		.skills-list li {
			margin: 0 0 2pt 0;
		}

		/* Separator antar job entries.
		   12pt memberikan separasi visual yang cukup antara
		   role satu dengan role berikutnya tanpa terlalu lebar.
		   Recruiter harus bisa distinguish antar pengalaman
		   tanpa harus membaca detail. */
		.job-entry {
			margin: 0 0 12pt 0;
		}

		@media print {
			html,
			body {
				-webkit-print-color-adjust: exact;
				print-color-adjust: exact;
			}

			/* Jangan pecah job entry di tengah halaman.
			   Satu entry harus utuh di satu halaman. */
			.job-entry {
				break-inside: avoid;
				page-break-inside: avoid;
			}

			h2,
			p,
			ul,
			li {
				break-inside: avoid;
				page-break-inside: avoid;
			}
		}
	`;
}

// ==================== CSS: MODERN MODE ====================
// Perbedaan dengan ATS Mode (sangat terbatas, disengaja):
// 1. Garis pemisah abu-abu tipis (border-bottom) di bawah setiap heading section
// 2. Nama kandidat sedikit lebih besar (22pt vs 20pt)
// 3. Spacing antar section lebih lega (20pt vs 16pt)
// 4. Line-height body sedikit lebih besar (1.5 vs 1.45)
//
// YANG TIDAK BERUBAH (dan tidak boleh berubah):
// - Font tetap sama (paling aman untuk ATS)
// - Warna tetap hitam di atas putih
// - Layout tetap single-column
// - Tidak ada ikon, border dekoratif, atau elemen visual lainnya

function getModernStyles(): string {
	return `
		@page {
			size: A4;
			margin: 20mm;
		}

		html,
		body {
			background: #fff;
			color: #000;
			margin: 0;
			padding: 0;
			font-family: Arial, Calibri, "Times New Roman", Garamond, system-ui, sans-serif;
			font-size: 11pt;
			line-height: 1.5;
			font-variant-ligatures: none;
			font-feature-settings: "liga" 0;
		}

		body {
			max-width: 100%;
			text-align: left;
			box-sizing: border-box;
			overflow-wrap: break-word;
			word-break: break-word;
		}

		@media screen {
			body {
				padding: 24pt 28pt;
			}
		}

		h1 {
			margin: 0 0 2pt 0;
			font-size: 18pt;
			line-height: 1.15;
			font-weight: 700;
			text-align: center;
			letter-spacing: 0.4pt;
			text-transform: uppercase;
		}

		.current-title {
			margin: 0 0 4pt 0;
			font-size: 11.5pt;
			text-align: center;
			font-weight: 400;
		}

		/* Section headings — border-bottom hitam 1pt, konsisten dengan ATS mode.
		   Margin 18pt/6pt identik dengan ATS mode agar ritme vertikal sama. */
		h2 {
			margin: 18pt 0 6pt 0;
			font-size: 12.5pt;
			font-weight: 700;
			text-transform: uppercase;
			letter-spacing: 0.4pt;
			padding-bottom: 3pt;
			border-bottom: 1pt solid #000;
		}

		p {
			margin: 0 0 4pt 0;
		}

		.summary-text {
			margin: 0 0 10pt 0;
			text-align: justify;
			overflow-wrap: break-word;
			word-break: break-word;
		}

		.job-title {
			margin: 0 0 2pt 0;
			font-size: 11.2pt;
			font-weight: 700;
			line-height: 1.35;
		}

		.job-company {
			margin: 0 0 4pt 0;
			font-size: 11pt;
			line-height: 1.35;
		}

		.date-inline {
			float: right;
			font-weight: 400;
		}

		.edu-degree {
			margin: 0 0 2pt 0;
			font-size: 11pt;
			font-weight: 700;
		}

		.edu-detail {
			margin: 0 0 10pt 0;
			font-size: 11pt;
		}

		ul {
			margin: 0 0 4pt 18pt;
			padding: 0;
		}

		li {
			margin: 0 0 3pt 0;
			line-height: 1.4;
		}

		.contact-line {
			margin: 0 0 6pt 0;
			font-size: 10.8pt;
			text-align: center;
		}

		.skills-list li {
			margin: 0 0 2pt 0;
		}

		.job-entry {
			margin: 0 0 12pt 0;
		}

		@media print {
			html,
			body {
				-webkit-print-color-adjust: exact;
				print-color-adjust: exact;
			}

			.job-entry {
				break-inside: avoid;
				page-break-inside: avoid;
			}

			h2,
			p,
			ul,
			li {
				break-inside: avoid;
				page-break-inside: avoid;
			}
		}
	`;
}

// ==================== MAIN ENTRY POINT ====================
// Satu fungsi untuk generate HTML — routing ke CSS yang sesuai berdasarkan templateMode.
// Preview dan PDF WAJIB menggunakan fungsi ini agar output identik.
//
// URUTAN SECTION (standar internasional ATS):
// 1. Contact Information (h1 name + contact line)
// 2. Professional Summary
// 3. Work Experience (reverse chronological)
// 4. Skills
// 5. Education
//
// KENAPA URUTAN INI:
// - Recruiter menghabiskan rata-rata 6-7 detik scan CV pertama kali
// - Work Experience adalah section paling penting — harus di atas
// - Skills di tengah membantu ATS keyword matching
// - Education di akhir karena recruiter sudah tahu dari experience

export function generateCVHtml(cvData: CVData): string {
	const basics = cvData.basics || {
		fullName: "",
		email: "",
		phone: "",
		city: "",
		linkedin: "",
		summary: "",
	};

	const education = Array.isArray(cvData.education) ? cvData.education : [];
	const experience = Array.isArray(cvData.experience) ? cvData.experience : [];
	const skills = Array.isArray(cvData.skills) ? cvData.skills : [];

	// Default ke "ats" jika tidak didefinisikan (backward compatibility)
	const mode: TemplateMode = cvData.templateMode || "ats";

	const fullName = escapeHtml(normalizeContent(basics.fullName));
	const jobTitle = escapeHtml(normalizeContent(basics.jobTitle || ""));
	const phone = escapeHtml(normalizeContent(basics.phone));
	const email = escapeHtml(normalizeContent(basics.email));
	const city = escapeHtml(normalizeContent(basics.city));
	const linkedin = escapeHtml(normalizeContent(basics.linkedin || ""));
	const summary = escapeHtml(
		normalizeContent(basics.summary || cvData.summary || "")
	);

	// ==================== 1. CONTACT INFORMATION ====================
	// Plain text, inline, dipisah " | " TANPA ikon.
	// WAJIB di body utama — JANGAN taruh di header/footer HTML
	// karena banyak ATS parser skip header/footer.
	// Urutan: city | phone | email | linkedin (jika ada)
	// Urutan ini mengikuti standar Glints-style ATS resume.
	const contactParts = [city, phone, email, linkedin].filter(Boolean);
	const contactLine = contactParts.join(" | ");

	// ==================== 2. PROFESSIONAL SUMMARY ====================
	// Paragraf keyword-rich, 3-4 baris.
	// Jangan gunakan bullet points di section ini — ATS mengharapkan paragraf.
	// Section kosong → tidak dirender (jangan tampilkan heading tanpa konten).
	const summarySection = summary
		? `
		<h2>Professional Summary</h2>
		<p class="summary-text">${summary}</p>
	`
		: "";

	// ==================== 3. WORK EXPERIENCE ====================
	// Reverse chronological (terbaru di atas).
	// KENAPA: ATS dan recruiter mengharapkan pengalaman terbaru pertama.
	// Format per entry:
	//   Baris 1: Job Title (bold)
	//   Baris 2: Company Name           Date Range (float right)
	//   Baris 3+: Bullet points (achievements, responsibilities)
	//
	// Setiap bullet HARUS dimulai dengan action verb:
	// "Developed...", "Managed...", "Increased...", "Led..."
	const experienceItems = experience
		.map((job) => {
			const title = escapeHtml(normalizeContent(job.position || ""));
			const company = escapeHtml(normalizeContent(job.company || ""));
			const dateRange = escapeHtml(formatDateRange(job.yearStart || "", job.yearEnd || ""));
			const bullets = splitDescriptionToBullets(job.description || "")
				.map((item) => `<li>${escapeHtml(item)}</li>`)
				.join("\n");

			if (!company && !title && !dateRange && !bullets) return "";

			// Job Title di baris pertama (bold, prominent)
			// Company + date range di baris kedua
			const companyLine = company
				? `${company}${dateRange ? `<span class="date-inline">${dateRange}</span>` : ""}`
				: dateRange;

			return `
			<div class="job-entry">
				${title ? `<p class="job-title">${title}</p>` : ""}
				${companyLine ? `<p class="job-company">${companyLine}</p>` : ""}
				${bullets ? `<ul>${bullets}</ul>` : ""}
			</div>
			`;
		})
		.filter(Boolean)
		.join("\n");

	const experienceSection = experienceItems
		? `
		<h2>Work Experience</h2>
		${experienceItems}
	`
		: "";

	// ==================== 4. SKILLS ====================
	// Kombinasi hard skills dan soft skills.
	// Disajikan sebagai bullet list sederhana.
	// TANPA rating, TANPA level, TANPA progress bar, TANPA grouping dengan ikon.
	// Keywords di section ini sangat penting untuk ATS keyword matching.
	const skillsItems = skills
		.map((skill) => normalizeContent(skill))
		.filter(Boolean)
		.map((skill) => `<li>${escapeHtml(skill)}</li>`)
		.join("\n");

	const skillsSection = skillsItems
		? `
		<h2>Skills</h2>
		<ul class="skills-list">
			${skillsItems}
		</ul>
	`
		: "";

	// ==================== 5. EDUCATION ====================
	// Di akhir karena Work Experience lebih penting untuk recruiter.
	// Format per entry:
	//   Baris 1: Degree / Major (bold)
	//   Baris 2: Institution Name | Graduation Year
	const educationItems = education
		.map((edu) => {
			const degree = escapeHtml(normalizeContent(edu.major || ""));
			const institution = escapeHtml(normalizeContent(edu.school || ""));
			const dateRange = escapeHtml(formatDateRange(edu.yearStart || "", edu.yearEnd || ""));

			if (!degree && !institution && !dateRange) return "";

			const detailParts = [institution, dateRange].filter(Boolean).join(" | ");

			return `
				${degree ? `<p class="edu-degree">${degree}</p>` : ""}
				${detailParts ? `<p class="edu-detail">${detailParts}</p>` : ""}
			`;
		})
		.filter(Boolean)
		.join("\n");

	const educationSection = educationItems
		? `
		<h2>Education</h2>
		${educationItems}
	`
		: "";

	// Pilih CSS berdasarkan mode — HTML structure tetap identik
	const styles = mode === "modern" ? getModernStyles() : getATSStyles();

	// ==================== FINAL HTML OUTPUT ====================
	// Format: A4, semantic HTML, inline CSS.
	// SIAP digunakan untuk:
	// - Web preview rendering (iframe srcDoc)
	// - Puppeteer PDF generation (text-selectable PDF)
	// - Konversi ke .docx (layout aman, tanpa elemen yang bisa rusak)
	//
	// URUTAN SECTION (Glints-style ATS resume):
	// 1. Name (UPPERCASE)
	// 2. Job Title
	// 3. Contact
	// 4. Summary
	// 5. Experience
	// 6. Education
	// 7. Skills
	// Urutan ini TIDAK BOLEH berubah di Preview, PDF, maupun DOCX.
	return `<!DOCTYPE html>
<html lang="id">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>CV ${fullName || "Kandidat"}</title>
	<style>
		${styles}
	</style>
</head>
<body>
	${fullName ? `<h1>${fullName}</h1>` : ""}
	${jobTitle ? `<p class="current-title">${jobTitle}</p>` : ""}
	${contactLine ? `<p class="contact-line">${contactLine}</p>` : ""}
	${summarySection}
	${experienceSection}
	${educationSection}
	${skillsSection}
</body>
</html>`;
}
