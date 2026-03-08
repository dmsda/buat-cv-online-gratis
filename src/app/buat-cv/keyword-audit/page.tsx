// ==================== ANALISIS LOWONGAN KERJA PAGE ====================
// Halaman untuk menganalisis Job Description terhadap CV user.
// Menampilkan keyword penting, status kesesuaian, dan saran penyesuaian.
//
// PRINSIP UX:
// - Calm, non-intimidating
// - No color-coded badges — plain text only
// - No scores or percentages
// - No emoji icons on categories
// - Tone: "kamu" (informal-professional)
// - Mobile-first, scroll-friendly
//
// DATA FLOW:
// 1. User paste Job Description ke textarea
// 2. CV data di-load dari localStorage
// 3. runFullAudit() memproses keduanya
// 4. Hasil ditampilkan dalam format plain list
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
	runFullAudit,
	getCategoryLabel,
	getStatusLabel,
	type FullAuditResult,
	type KeywordCategory,
} from "@/lib/cv/keywordAudit";

// ==================== LOCAL CVDATA INTERFACE ====================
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

function getSectionLabel(section: string): string {
	switch (section) {
		case "summary":
			return "Ringkasan Profesional";
		case "experience":
			return "Pengalaman Kerja";
		case "skills":
			return "Keahlian";
		default:
			return section;
	}
}

// ==================== MAIN COMPONENT ====================

export default function KeywordAuditPage() {
	const router = useRouter();
	const [cvData, setCvData] = useState<CVData | null>(null);
	const [jdText, setJdText] = useState<string>("");
	const [result, setResult] = useState<FullAuditResult | null>(null);
	const [isAnalyzing, setIsAnalyzing] = useState(false);
	const [noCvData, setNoCvData] = useState(false);

	// Load CV data dari localStorage
	useEffect(() => {
		try {
			const savedData = localStorage.getItem("cvData");
			if (savedData) {
				const parsed = JSON.parse(savedData) as CVData;
				setCvData({
					...parsed,
					basics: {
						...parsed.basics,
						summary:
							parsed.basics?.summary ?? parsed.summary ?? "",
					},
					summary: parsed.basics?.summary ?? parsed.summary ?? "",
				});
			} else {
				setNoCvData(true);
			}
		} catch (error) {
			console.error("Error loading CV data:", error);
			setNoCvData(true);
		}
	}, []);

	const handleAnalyze = () => {
		if (!jdText.trim() || !cvData) return;
		setIsAnalyzing(true);
		setTimeout(() => {
			const auditResult = runFullAudit(jdText, cvData);
			setResult(auditResult);
			setIsAnalyzing(false);
		}, 300);
	};

	const handleReset = () => {
		setResult(null);
		setJdText("");
	};

	// Kelompokkan keyword berdasarkan kategori
	const getKeywordsByCategory = () => {
		if (!result) return {};
		const grouped: Partial<
			Record<KeywordCategory, typeof result.audit.auditedKeywords>
		> = {};
		for (const keyword of result.audit.auditedKeywords) {
			if (!grouped[keyword.category]) {
				grouped[keyword.category] = [];
			}
			grouped[keyword.category]!.push(keyword);
		}
		return grouped;
	};

	// Cek apakah semua keyword sudah ada di CV
	const allPresent =
		result &&
		result.audit.auditedKeywords.length > 0 &&
		result.audit.auditedKeywords.every((k) => k.status === "present");

	// ==================== RENDER: NO CV DATA ====================
	if (noCvData) {
		return (
			<main style={styles.page}>
				<div style={styles.container}>
					<div style={styles.emptyState}>
						<div style={styles.emptyIcon}>📋</div>
						<h1 style={styles.emptyTitle}>
							Buat CV Terlebih Dahulu
						</h1>
						<p style={styles.emptyText}>
							Kamu perlu mengisi CV terlebih dahulu sebelum
							menganalisis lowongan.
						</p>
						<button
							onClick={() => router.push("/buat-cv")}
							style={styles.primaryButton}>
							Buat CV Sekarang
						</button>
					</div>
				</div>
			</main>
		);
	}

	// ==================== RENDER: INPUT STATE ====================
	if (!result) {
		return (
			<main style={styles.page}>
				<div style={styles.container}>
					{/* Back link */}
					<button
						onClick={() => router.push("/buat-cv")}
						style={styles.backLink}>
						← Kembali ke CV
					</button>

					{/* Header */}
					<h1 style={styles.pageTitle}>Analisis Lowongan Kerja</h1>
					<p style={styles.subtitle}>
						Bantu CV kamu lebih relevan dengan posisi yang dilamar.
					</p>

					{/* Helper text */}
					<div style={styles.helperBox}>
						<p style={styles.helperText}>
							Fitur ini membantu mencocokkan kata-kata di CV kamu
							dengan lowongan kerja. Hasilnya berupa saran — kamu
							tetap yang menentukan apa yang ditambahkan. Pastikan
							semua isi CV sesuai dengan pengalaman asli kamu.
						</p>
					</div>

					{/* CV Summary */}
					{cvData && (
						<div style={styles.infoCard}>
							<p style={styles.infoLabel}>CV yang dianalisis:</p>
							<p style={styles.infoText}>
								{cvData.basics.fullName || "—"} •{" "}
								{cvData.experience.length} pengalaman •{" "}
								{cvData.skills.length} keahlian •{" "}
								{cvData.education.length} pendidikan
							</p>
						</div>
					)}

					{/* JD Input */}
					<div style={styles.fieldGroup}>
						<label htmlFor='jd-input' style={styles.fieldLabel}>
							Tempel Deskripsi Lowongan Kerja
						</label>
						<textarea
							id='jd-input'
							value={jdText}
							onChange={(e) => setJdText(e.target.value)}
							placeholder='Salin dan tempel deskripsi lowongan kerja di sini…'
							style={styles.textarea}
						/>
						<p style={styles.fieldFooter}>
							Salin seluruh teks lowongan, termasuk kualifikasi
							dan tanggung jawab.
						</p>
					</div>

					{/* Analyze Button */}
					<button
						onClick={handleAnalyze}
						disabled={!jdText.trim() || isAnalyzing || !cvData}
						style={{
							...styles.primaryButton,
							...(!jdText.trim() || isAnalyzing || !cvData
								? styles.disabledButton
								: {}),
						}}>
						{isAnalyzing ? "Menganalisis…" : "Analisis Sekarang"}
					</button>

					{/* Privacy Note */}
					<div style={styles.privacyNote}>
						<p style={styles.privacyText}>
							Data yang kamu masukkan diproses langsung di
							perangkat kamu. Tidak ada data yang dikirim ke
							server.
						</p>
					</div>
				</div>
			</main>
		);
	}

	// ==================== RENDER: RESULTS STATE ====================
	const grouped = getKeywordsByCategory();
	const categoryOrder: KeywordCategory[] = [
		"hardSkill",
		"softSkill",
		"roleTerm",
		"industryTerm",
		"certification",
	];

	return (
		<main style={styles.page}>
			<div style={styles.container}>
				{/* Back link */}
				<button onClick={handleReset} style={styles.backLink}>
					← Analisis Lowongan Lain
				</button>

				<h1 style={styles.pageTitle}>Hasil Analisis</h1>

				{/* ===== A. RINGKASAN SINGKAT ===== */}
				<section style={styles.section}>
					<h2 style={styles.sectionTitle}>Ringkasan Singkat</h2>

					{result.audit.auditedKeywords.length === 0 ? (
						<p style={styles.bodyText}>
							Tidak ditemukan kata kunci spesifik dari teks
							lowongan yang diberikan. Coba tempel teks lowongan
							yang lebih lengkap.
						</p>
					) : (
						<p style={styles.bodyText}>
							Berikut kata kunci penting dari lowongan ini dan
							kecocokannya dengan CV kamu.
						</p>
					)}
				</section>

				{/* ===== B. KATA KUNCI PENTING ===== */}
				{result.audit.auditedKeywords.length > 0 && (
					<section style={styles.section}>
						<h2 style={styles.sectionTitle}>Kata Kunci Penting</h2>

						{categoryOrder.map((category) => {
							const keywords = grouped[category];
							if (!keywords || keywords.length === 0)
								return null;

							return (
								<div key={category} style={styles.categoryGroup}>
									<h3 style={styles.categoryTitle}>
										{getCategoryLabel(category)}
									</h3>
									<ul style={styles.plainList}>
										{keywords.map((keyword, idx) => (
											<li
												key={`${keyword.text}-${idx}`}
												style={styles.plainListItem}>
												{keyword.text}
											</li>
										))}
									</ul>
								</div>
							);
						})}
					</section>
				)}

				{/* ===== C. KESESUAIAN DENGAN CV KAMU ===== */}
				{result.audit.auditedKeywords.length > 0 && (
					<section style={styles.section}>
						<h2 style={styles.sectionTitle}>
							Kesesuaian dengan CV Kamu
						</h2>

						{allPresent ? (
							<p style={styles.bodyText}>
								CV kamu sudah mencakup semua kata kunci penting
								dari lowongan ini.
							</p>
						) : (
							<ul style={styles.matchList}>
								{result.audit.auditedKeywords.map(
									(keyword, idx) => (
										<li
											key={`match-${idx}`}
											style={styles.matchItem}>
											<span style={styles.matchKeyword}>
												{keyword.text}
											</span>
											<span style={styles.matchSeparator}>
												{" — "}
											</span>
											<span style={styles.matchStatus}>
												{getStatusLabel(keyword.status)}
											</span>
										</li>
									)
								)}
							</ul>
						)}
					</section>
				)}

				{/* ===== D. SARAN PENYESUAIAN ===== */}
				{result.suggestions.length > 0 && (
					<section style={styles.section}>
						<h2 style={styles.sectionTitle}>
							Saran Penyesuaian
						</h2>
						<p style={styles.sectionSubtitle}>
							Opsional — hanya jika sesuai pengalaman kamu
						</p>

						{(["summary", "experience", "skills"] as const).map(
							(section) => {
								const sectionSuggestions =
									result.suggestions.filter(
										(s) => s.section === section
									);
								if (sectionSuggestions.length === 0)
									return null;

								return (
									<div
										key={section}
										style={styles.suggestionGroup}>
										<h3 style={styles.suggestionTitle}>
											{getSectionLabel(section)}
										</h3>
										{sectionSuggestions.map(
											(suggestion, idx) => (
												<p
													key={idx}
													style={styles.suggestionItem}>
													→ {suggestion.message}
												</p>
											)
										)}
									</div>
								);
							}
						)}
					</section>
				)}

				{/* ===== SAFETY REMINDER ===== */}
				<div style={styles.safetyBox}>
					<p style={styles.safetyText}>
						Tambahkan hanya pengalaman dan keahlian yang
						benar-benar kamu miliki.
					</p>
				</div>

				{/* ===== ACTION BUTTONS ===== */}
				<div style={styles.actionRow}>
					<button
						onClick={() => router.push("/buat-cv")}
						style={styles.secondaryButton}>
						Kembali ke CV
					</button>
					<button
						onClick={() => router.push("/buat-cv/preview")}
						style={styles.primaryButton}>
						Lanjut ke Preview
					</button>
				</div>
			</div>
		</main>
	);
}

// ==================== STYLES ====================
// Inline styles — monochrome, calm, plain.
// No color-coded judgments. No badges. No emoji.

const styles: Record<string, React.CSSProperties> = {
	page: {
		minHeight: "100vh",
		backgroundColor: "#ffffff",
		padding: "48px 16px",
	},
	container: {
		maxWidth: "640px",
		margin: "0 auto",
	},

	// Back link
	backLink: {
		display: "inline-block",
		marginBottom: "16px",
		padding: "0",
		background: "none",
		border: "none",
		color: "#2563eb",
		fontSize: "14px",
		fontWeight: 500,
		cursor: "pointer",
		textAlign: "left" as const,
	},

	// Page header
	pageTitle: {
		fontSize: "24px",
		fontWeight: 700,
		color: "#111827",
		margin: "0 0 8px 0",
		lineHeight: 1.3,
	},
	subtitle: {
		fontSize: "15px",
		color: "#6b7280",
		margin: "0 0 24px 0",
		lineHeight: 1.5,
	},

	// Helper box
	helperBox: {
		padding: "16px",
		backgroundColor: "#f9fafb",
		borderRadius: "8px",
		border: "1px solid #e5e7eb",
		marginBottom: "24px",
	},
	helperText: {
		fontSize: "14px",
		color: "#4b5563",
		margin: 0,
		lineHeight: 1.6,
	},

	// Info card (CV summary)
	infoCard: {
		padding: "14px 16px",
		backgroundColor: "#f9fafb",
		borderRadius: "8px",
		border: "1px solid #e5e7eb",
		marginBottom: "24px",
	},
	infoLabel: {
		fontSize: "13px",
		fontWeight: 600,
		color: "#374151",
		margin: "0 0 4px 0",
	},
	infoText: {
		fontSize: "14px",
		color: "#6b7280",
		margin: 0,
	},

	// Field group
	fieldGroup: {
		marginBottom: "24px",
	},
	fieldLabel: {
		display: "block",
		fontSize: "14px",
		fontWeight: 600,
		color: "#374151",
		marginBottom: "8px",
	},
	textarea: {
		width: "100%",
		minHeight: "240px",
		padding: "14px 16px",
		border: "1px solid #d1d5db",
		borderRadius: "8px",
		fontSize: "14px",
		color: "#111827",
		lineHeight: 1.6,
		resize: "vertical" as const,
		outline: "none",
		boxSizing: "border-box" as const,
		fontFamily: "inherit",
	},
	fieldFooter: {
		fontSize: "12px",
		color: "#9ca3af",
		marginTop: "6px",
		marginBottom: 0,
	},

	// Primary button
	primaryButton: {
		display: "block",
		width: "100%",
		padding: "14px 24px",
		backgroundColor: "#2563eb",
		color: "#ffffff",
		fontSize: "15px",
		fontWeight: 600,
		border: "none",
		borderRadius: "8px",
		cursor: "pointer",
		textAlign: "center" as const,
		marginBottom: "16px",
	},
	disabledButton: {
		backgroundColor: "#d1d5db",
		cursor: "not-allowed",
	},

	// Secondary button
	secondaryButton: {
		display: "block",
		flex: 1,
		padding: "14px 24px",
		backgroundColor: "#ffffff",
		color: "#374151",
		fontSize: "15px",
		fontWeight: 600,
		border: "1px solid #d1d5db",
		borderRadius: "8px",
		cursor: "pointer",
		textAlign: "center" as const,
	},

	// Privacy note
	privacyNote: {
		padding: "14px 16px",
		backgroundColor: "#f9fafb",
		borderRadius: "8px",
		border: "1px solid #e5e7eb",
		marginTop: "8px",
	},
	privacyText: {
		fontSize: "13px",
		color: "#6b7280",
		margin: 0,
		lineHeight: 1.5,
	},

	// Section
	section: {
		marginBottom: "32px",
	},
	sectionTitle: {
		fontSize: "17px",
		fontWeight: 700,
		color: "#111827",
		margin: "0 0 8px 0",
		paddingBottom: "8px",
		borderBottom: "1px solid #e5e7eb",
	},
	sectionSubtitle: {
		fontSize: "13px",
		color: "#9ca3af",
		margin: "0 0 16px 0",
	},

	// Body text
	bodyText: {
		fontSize: "14px",
		color: "#4b5563",
		lineHeight: 1.6,
		margin: "8px 0 0 0",
	},

	// Category group (Section B)
	categoryGroup: {
		marginTop: "16px",
		marginBottom: "12px",
	},
	categoryTitle: {
		fontSize: "14px",
		fontWeight: 600,
		color: "#374151",
		margin: "0 0 6px 0",
	},
	plainList: {
		margin: "0",
		padding: "0 0 0 20px",
		listStyleType: "disc",
	},
	plainListItem: {
		fontSize: "14px",
		color: "#4b5563",
		lineHeight: 1.7,
	},

	// Match list (Section C)
	matchList: {
		margin: "8px 0 0 0",
		padding: 0,
		listStyle: "none",
	},
	matchItem: {
		fontSize: "14px",
		color: "#4b5563",
		lineHeight: 1.7,
		padding: "4px 0",
	},
	matchKeyword: {
		color: "#111827",
	},
	matchSeparator: {
		color: "#9ca3af",
	},
	matchStatus: {
		color: "#6b7280",
	},

	// Suggestion group (Section D)
	suggestionGroup: {
		padding: "14px 16px",
		backgroundColor: "#f9fafb",
		borderRadius: "8px",
		border: "1px solid #e5e7eb",
		marginBottom: "12px",
	},
	suggestionTitle: {
		fontSize: "14px",
		fontWeight: 600,
		color: "#374151",
		margin: "0 0 8px 0",
	},
	suggestionItem: {
		fontSize: "14px",
		color: "#4b5563",
		lineHeight: 1.6,
		margin: "0 0 6px 0",
	},

	// Safety reminder
	safetyBox: {
		padding: "14px 16px",
		backgroundColor: "#f9fafb",
		borderRadius: "8px",
		border: "1px solid #e5e7eb",
		marginBottom: "24px",
	},
	safetyText: {
		fontSize: "14px",
		fontWeight: 500,
		color: "#374151",
		margin: 0,
		lineHeight: 1.5,
	},

	// Action row
	actionRow: {
		display: "flex",
		gap: "12px",
		marginBottom: "32px",
	},

	// Empty state
	emptyState: {
		textAlign: "center" as const,
		padding: "64px 0",
	},
	emptyIcon: {
		fontSize: "48px",
		marginBottom: "16px",
	},
	emptyTitle: {
		fontSize: "20px",
		fontWeight: 700,
		color: "#111827",
		margin: "0 0 8px 0",
	},
	emptyText: {
		fontSize: "14px",
		color: "#6b7280",
		margin: "0 0 24px 0",
	},
};
