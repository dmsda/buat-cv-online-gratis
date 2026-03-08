// ==================== ATS-SAFE DOCX EXPORT ====================
// File ini menghasilkan file .docx dari data CV user.
// Menggunakan library "docx" untuk membuat dokumen Word yang native.
//
// DIGUNAKAN OLEH:
// - /buat-cv/preview page (tombol "Download Word")
//
// KENAPA DOCX PENTING UNTUK ATS:
// - Banyak ATS (Workday, Taleo, iCIMS) lebih baik parsing .docx daripada .pdf
// - .docx menggunakan format OOXML yang terstruktur — ATS bisa baca heading,
//   paragraf, dan bullet sebagai data terpisah
// - PDF sering kehilangan struktur saat di-parse (terutama multi-column)
//
// KENAPA LAYOUT SENGAJA SEDERHANA:
// - Single column → tidak ada risiko pembacaan urutan salah
// - Tanpa tabel → ATS tidak perlu parsing tabel yang sering gagal
// - Tanpa text box → elemen floating sering diabaikan oleh parser
// - Tanpa gambar/ikon → ATS tidak bisa membaca konten visual
//
// KENAPA WORD-NATIVE STYLES:
// - Style seperti "Title", "Heading1", "Normal" adalah standar OOXML
// - ATS yang baik bisa mengenali hierarki section dari style ini
// - Berbeda dengan formatting manual (bold + font-size) yang tidak punya
//   makna semantik bagi parser
//
// PRINSIP ETIKA:
// - Tidak ada hidden text, white-on-white, atau zero-size font
// - Semua konten visible dan readable
// - Keyword yang ada di dokumen = keyword yang user tulis di CV
//
// KONSISTENSI DENGAN PREVIEW & PDF:
// - Urutan section IDENTIK: Name → Job Title → Contact → Summary →
//   Experience → Education → Skills
// - Urutan ini mengikuti standar Glints-style ATS resume
// - TIDAK BOLEH berbeda antara Preview, PDF, dan DOCX
//
// ARSITEKTUR:
// cvData (localStorage) → generateDocx() → Blob → saveAs()
// Reuse helper: splitDescriptionToBullets() dari cvTemplate.ts
// Tidak ada duplikasi logika konten — hanya mapping struktur.

import {
	Document,
	Paragraph,
	TextRun,
	HeadingLevel,
	AlignmentType,
	BorderStyle,
	Packer,
	TabStopPosition,
	TabStopType,
	convertInchesToTwip,
} from "docx";

// ==================== TYPES ====================
// Duplikasi minimal dari CVData — sama dengan cvTemplate.ts
// untuk menghindari circular dependency.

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
}

// ==================== HELPERS ====================
// Helpers ini mirror logika di cvTemplate.ts
// untuk memastikan output identik antara HTML/PDF dan DOCX.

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

// Reuse logika yang sama dengan cvTemplate.ts
function splitDescriptionToBullets(description: string): string[] {
	const normalized = normalizeContent(description);
	if (!normalized) return [];

	const lines = normalized
		.split("\n")
		.map((line) => line.replace(/^[-*•]\s*/, "").trim())
		.filter(Boolean);

	if (lines.length > 1) return lines;

	const bySemicolon = normalized
		.split(";")
		.map((item) => item.trim())
		.filter(Boolean);
	if (bySemicolon.length > 1) return bySemicolon;

	return [normalized];
}

// ==================== DOCX STYLE CONSTANTS ====================
// Font: Calibri — aman untuk ATS, tersedia di semua OS modern.
// Ukuran:
// - Nama: 18pt (36 half-points) — largest element, UPPERCASE
// - Section heading: 13pt (26 half-points) — UPPERCASE, clear hierarchy
// - Body text: 11pt (22 half-points) — standard readable size

const FONT_NAME = "Calibri";
const FONT_SIZE_NAME = 36; // 18pt in half-points
const FONT_SIZE_HEADING = 26; // 13pt
const FONT_SIZE_BODY = 22; // 11pt
const FONT_SIZE_SUBTITLE = 23; // 11.5pt — untuk job title

// ==================== DOCX GENERATOR ====================
// Satu fungsi utama: cvData → DOCX Blob
//
// URUTAN SECTION IDENTIK DENGAN cvTemplate.ts (Glints-style ATS):
// 1. Full Name (UPPERCASE, Title style, centered)
// 2. Current Job Title (Normal, centered)
// 3. Contact Information (city | phone | email | linkedin)
// 4. Summary (Heading1 + Normal paragraph)
// 5. Experience (Heading1 + entries)
// 6. Education (Heading1 + entries)
// 7. Skills (Heading1 + bullet list)
//
// Section kosong → TIDAK dirender (sama seperti HTML/PDF)

export async function generateDocx(cvData: CVData): Promise<Blob> {
	const basics = cvData.basics || {
		fullName: "",
		jobTitle: "",
		email: "",
		phone: "",
		city: "",
		linkedin: "",
		summary: "",
	};

	const education = Array.isArray(cvData.education) ? cvData.education : [];
	const experience = Array.isArray(cvData.experience)
		? cvData.experience
		: [];
	const skills = Array.isArray(cvData.skills) ? cvData.skills : [];

	const fullName = normalizeContent(basics.fullName);
	const jobTitle = normalizeContent(basics.jobTitle || "");
	const phone = normalizeContent(basics.phone);
	const email = normalizeContent(basics.email);
	const city = normalizeContent(basics.city);
	const linkedin = normalizeContent(basics.linkedin || "");
	const summary = normalizeContent(
		basics.summary || cvData.summary || ""
	);

	// Kumpulkan semua paragraf
	const paragraphs: Paragraph[] = [];

	// ==================== 1. FULL NAME ====================
	// Style: Title — ATS mengenali ini sebagai nama kandidat.
	// UPPERCASE — sesuai standar Glints-style ATS resume.
	// Alignment: CENTER — preferensi user.
	if (fullName) {
		paragraphs.push(
			new Paragraph({
				children: [
					new TextRun({
						text: fullName.toUpperCase(),
						font: FONT_NAME,
						size: FONT_SIZE_NAME,
						bold: true,
					}),
				],
				alignment: AlignmentType.CENTER,
				spacing: { after: 40 },
			})
		);
	}

	// ==================== 2. CURRENT JOB TITLE ====================
	// Di bawah nama, centered.
	// Spacing after: 80 twips (4pt) — compact.
	if (jobTitle) {
		paragraphs.push(
			new Paragraph({
				children: [
					new TextRun({
						text: jobTitle,
						font: FONT_NAME,
						size: FONT_SIZE_SUBTITLE,
					}),
				],
				alignment: AlignmentType.CENTER,
				spacing: { after: 80 },
			})
		);
	}

	// ==================== 3. CONTACT INFORMATION ====================
	// Format: "city | phone | email | linkedin" — plain text, centered.
	// Spacing after: 240 twips (12pt) — gap ke section pertama.
	const contactParts = [city, phone, email, linkedin].filter(Boolean);
	if (contactParts.length > 0) {
		paragraphs.push(
			new Paragraph({
				children: [
					new TextRun({
						text: contactParts.join(" | "),
						font: FONT_NAME,
						size: FONT_SIZE_BODY,
					}),
				],
				alignment: AlignmentType.CENTER,
				spacing: { after: 240 },
			})
		);
	}

	// ==================== 4. SUMMARY ====================
	// Paragraf keyword-rich. Bukan bullet — ATS mengharapkan paragraf di sini.
	// Header UPPERCASE: "SUMMARY"
	if (summary) {
		paragraphs.push(createSectionHeading("SUMMARY"));
		paragraphs.push(
			new Paragraph({
				children: [
					new TextRun({
						text: summary,
						font: FONT_NAME,
						size: FONT_SIZE_BODY,
					}),
				],
				spacing: { after: 200 },
			})
		);
	}

	// ==================== 5. EXPERIENCE ====================
	// Reverse chronological (terbaru di atas) — sesuai standar rekrutmen.
	// Header UPPERCASE: "EXPERIENCE"
	// Format per entry:
	//   Baris 1: Company Name
	//   Baris 2: Job Title (Date Range)
	//   Baris 3+: Bullet points (pencapaian/tanggung jawab)
	const validExperience = experience.filter(
		(job) =>
			normalizeContent(job.position) ||
			normalizeContent(job.company) ||
			normalizeContent(job.description)
	);

	if (validExperience.length > 0) {
		paragraphs.push(createSectionHeading("EXPERIENCE"));

		for (const job of validExperience) {
			const title = normalizeContent(job.position || "");
			const company = normalizeContent(job.company || "");
			const dateRange = formatDateRange(
				job.yearStart || "",
				job.yearEnd || ""
			);

			// Company Name — bold
			// Spacing before: 240 twips (12pt) — separasi antar role.
			if (company) {
				paragraphs.push(
					new Paragraph({
						children: [
							new TextRun({
								text: company,
								font: FONT_NAME,
								size: FONT_SIZE_BODY,
								bold: true,
							}),
						],
						spacing: { before: 240, after: 30 },
					})
				);
			}

			// Job Title (Date Range) — pada satu baris
			if (title || dateRange) {
				const titleRuns: TextRun[] = [];

				if (title) {
					titleRuns.push(
						new TextRun({
							text: title,
							font: FONT_NAME,
							size: FONT_SIZE_BODY,
						})
					);
				}

				if (title && dateRange) {
					titleRuns.push(
						new TextRun({
							text: "\t",
							font: FONT_NAME,
							size: FONT_SIZE_BODY,
						})
					);
				}

				if (dateRange) {
					titleRuns.push(
						new TextRun({
							text: dateRange,
							font: FONT_NAME,
							size: FONT_SIZE_BODY,
						})
					);
				}

				paragraphs.push(
					new Paragraph({
						children: titleRuns,
						tabStops: [
							{
								type: TabStopType.RIGHT,
								position: TabStopPosition.MAX,
							},
						],
						spacing: { after: 60 },
					})
				);
			}

			// Bullet points — deskripsi pekerjaan
			const bullets = splitDescriptionToBullets(job.description || "");
			for (const bullet of bullets) {
				paragraphs.push(
					new Paragraph({
						children: [
							new TextRun({
								text: bullet,
								font: FONT_NAME,
								size: FONT_SIZE_BODY,
							}),
						],
						bullet: { level: 0 },
						spacing: { after: 30 },
					})
				);
			}
		}
	}

	// ==================== 6. EDUCATION ====================
	// Di SEBELUM Skills — sesuai Glints-style ATS resume.
	// Header UPPERCASE: "EDUCATION"
	// Format per entry:
	//   Baris 1: Degree/Major (bold)
	//   Baris 2: Institution | Year Range
	const validEducation = education.filter(
		(edu) => normalizeContent(edu.major) || normalizeContent(edu.school)
	);

	if (validEducation.length > 0) {
		paragraphs.push(createSectionHeading("EDUCATION"));

		for (const edu of validEducation) {
			const degree = normalizeContent(edu.major || "");
			const institution = normalizeContent(edu.school || "");
			const dateRange = formatDateRange(
				edu.yearStart || "",
				edu.yearEnd || ""
			);

			// Degree/Major — bold, spacing sebelumnya 180 twips
			// agar separasi antar education entry konsisten dengan experience.
			if (degree) {
				paragraphs.push(
					new Paragraph({
						children: [
							new TextRun({
								text: degree,
								font: FONT_NAME,
								size: FONT_SIZE_BODY,
								bold: true,
							}),
						],
						spacing: { before: 180, after: 30 },
					})
				);
			}

			// Institution | Date Range
			const detailParts = [institution, dateRange].filter(Boolean);
			if (detailParts.length > 0) {
				paragraphs.push(
					new Paragraph({
						children: [
							new TextRun({
								text: detailParts.join(" | "),
								font: FONT_NAME,
								size: FONT_SIZE_BODY,
							}),
						],
						spacing: { after: 80 },
					})
				);
			}
		}
	}

	// ==================== 7. SKILLS ====================
	// Di akhir — sesuai Glints-style ATS resume.
	// Header UPPERCASE: "SKILLS"
	// Bullet list sederhana. TANPA rating, level, atau progress bar.
	const validSkills = skills
		.map((s) => normalizeContent(s))
		.filter(Boolean);

	if (validSkills.length > 0) {
		paragraphs.push(createSectionHeading("SKILLS"));

		for (const skill of validSkills) {
			paragraphs.push(
				new Paragraph({
					children: [
						new TextRun({
							text: skill,
							font: FONT_NAME,
							size: FONT_SIZE_BODY,
						}),
					],
					bullet: { level: 0 },
					spacing: { after: 40 },
				})
			);
		}
	}

	// ==================== BUILD DOCUMENT ====================
	// Satu section, single column, margin standar.
	// Tidak ada header/footer — semua konten di body.
	const doc = new Document({
		sections: [
			{
				properties: {
					page: {
						margin: {
							top: convertInchesToTwip(1),
							right: convertInchesToTwip(1),
							bottom: convertInchesToTwip(1),
							left: convertInchesToTwip(1),
						},
					},
				},
				children: paragraphs,
			},
		],
	});

	// Packer.toBlob() menghasilkan file .docx sebagai Blob
	// yang siap di-download via saveAs().
	return await Packer.toBlob(doc);
}

// ==================== HELPER: SECTION HEADING ====================
// Menggunakan HeadingLevel.HEADING_1 — ini adalah Word-native style.
// ATS yang baik mengenali Heading1 sebagai section separator.
// UPPERCASE — konsisten dengan HTML/PDF output.
//
// BORDER-BOTTOM:
// - Menggunakan Word-native paragraph border (bukan karakter underscore).
// - Hanya bottom border — bersih, profesional, sama seperti CSS border-bottom.
// - Warna hitam, ketebalan 1pt — konsisten dengan HTML/PDF.
// - Ini ATS-safe karena border adalah properti paragraf standar OOXML.

function createSectionHeading(text: string): Paragraph {
	// Spacing before: 360 twips (18pt) — konsisten dengan CSS h2 margin-top.
	// Spacing after: 120 twips (6pt) — konsisten dengan CSS h2 margin-bottom.
	return new Paragraph({
		children: [
			new TextRun({
				text: text,
				font: FONT_NAME,
				size: FONT_SIZE_HEADING,
				bold: true,
			}),
		],
		heading: HeadingLevel.HEADING_1,
		spacing: { before: 360, after: 120 },
		border: {
			bottom: {
				style: BorderStyle.SINGLE,
				size: 6,
				color: "000000",
			},
		},
	});
}
