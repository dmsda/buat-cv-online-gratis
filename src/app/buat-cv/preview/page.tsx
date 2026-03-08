"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { generateCVHtml } from "@/lib/cv/cvTemplate";

// ==================== TYPE DEFINITIONS ====================
// Mendefinisikan struktur data CV yang diterima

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
	templateMode?: "ats" | "modern";
}

function toBase64Utf8(value: string): string {
	const bytes = new TextEncoder().encode(value);
	let binary = "";
	for (const byte of bytes) {
		binary += String.fromCharCode(byte);
	}
	return btoa(binary);
}

function getSummary(data: CVData): string {
	return (data.basics.summary ?? data.summary ?? "").trim();
}

export default function PreviewCVPage() {
	// ==================== STATE & HOOKS ====================
	// Mengelola data CV dan navigasi

	const router = useRouter();
	const [cvData, setCvData] = useState<CVData | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [showValidationModal, setShowValidationModal] = useState(false);
	const [validationErrors, setValidationErrors] = useState<string[]>([]);
	const [isDownloadingDocx, setIsDownloadingDocx] = useState(false);

	// Load CV data dari localStorage saat component mount
	useEffect(() => {
		const savedData = localStorage.getItem("cvData");
		if (savedData) {
			try {
				const parsedData = JSON.parse(savedData) as CVData;
				const summary = parsedData.basics?.summary ?? parsedData.summary ?? "";
				setCvData({
					...parsedData,
					basics: {
						...parsedData.basics,
						summary,
					},
					summary,
				});
			} catch (error) {
				console.error("Error loading CV data:", error);
			}
		}
		setIsLoading(false);
	}, []);

	// ==================== VALIDATION FUNCTION ====================
	// Fungsi untuk validasi kelengkapan data CV

	const validateCVData = (
		data: CVData
	): { isValid: boolean; errors: string[] } => {
		const errors: string[] = [];

		// Validasi Data Diri
		if (!data.basics.fullName || data.basics.fullName.trim() === "") {
			errors.push("Nama lengkap harus diisi");
		}
		if (!data.basics.email || data.basics.email.trim() === "") {
			errors.push("Email harus diisi");
		}
		if (!data.basics.phone || data.basics.phone.trim() === "") {
			errors.push("Nomor HP harus diisi");
		}
		if (!data.basics.city || data.basics.city.trim() === "") {
			errors.push("Kota/domisili harus diisi");
		}

		// Validasi Pendidikan minimal 1
		if (!data.education || data.education.length === 0) {
			errors.push("Minimal 1 riwayat pendidikan harus ditambahkan");
		}

		// Validasi Pengalaman Kerja minimal 1
		if (!data.experience || data.experience.length === 0) {
			errors.push("Minimal 1 riwayat pengalaman kerja harus ditambahkan");
		}

		// Validasi Skill minimal 1
		if (!data.skills || data.skills.length === 0) {
			errors.push("Minimal 1 skill harus ditambahkan");
		}

		// Validasi Ringkasan Profesional
		if (!getSummary(data)) {
			errors.push("Ringkasan profesional harus diisi");
		}

		return {
			isValid: errors.length === 0,
			errors,
		};
	};

	// ==================== HANDLERS ====================
	// Menangani aksi pengguna

	const handleBackToEdit = () => {
		router.push("/buat-cv");
	};

	const handleDownloadPDF = async () => {
		if (!cvData) return;

		// Validasi CV data sebelum download
		const validation = validateCVData(cvData);
		if (!validation.isValid) {
			// Tampilkan modal validation dengan error list
			setValidationErrors(validation.errors);
			setShowValidationModal(true);
			return;
		}

		try {
			// Encode CV data to base64 untuk pass ke download page
			const cvDataString = JSON.stringify(cvData);
			const encodedData = toBase64Utf8(cvDataString);

			// Redirect ke download page dengan data sebagai query parameter
			window.location.href = `/buat-cv/download?data=${encodeURIComponent(
				encodedData
			)}`;
		} catch (error) {
			console.error("Error initiating PDF download:", error);
			setValidationErrors([
				"Gagal mempersiapkan download PDF. Silahkan coba lagi.",
			]);
			setShowValidationModal(true);
		}
	};

	// ==================== DOCX DOWNLOAD HANDLER ====================
	// Menggunakan dynamic import agar bundle awal tetap kecil.
	// Library docx + file-saver hanya di-load saat user klik download.
	const handleDownloadDOCX = async () => {
		if (!cvData) return;

		const validation = validateCVData(cvData);
		if (!validation.isValid) {
			setValidationErrors(validation.errors);
			setShowValidationModal(true);
			return;
		}

		setIsDownloadingDocx(true);
		try {
			const { generateDocx } = await import("@/lib/cv/cvDocxExport");
			const { saveAs } = await import("file-saver");

			const blob = await generateDocx(cvData);
			const fileName = cvData.basics.fullName
				? `CV-${cvData.basics.fullName.replace(/\s+/g, "-")}.docx`
				: "CV.docx";
			saveAs(blob, fileName);
		} catch (error) {
			console.error("Error generating DOCX:", error);
			setValidationErrors([
				"Gagal membuat file DOCX. Silakan coba lagi.",
			]);
			setShowValidationModal(true);
		} finally {
			setIsDownloadingDocx(false);
		}
	};

	// ==================== MAIN RENDER ====================

	if (isLoading) {
		return (
			<div className='min-h-screen bg-gray-50 flex items-center justify-center'>
				<p className='text-gray-600'>Memuat CV...</p>
			</div>
		);
	}

	if (!cvData) {
		return (
			<div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4'>
				<div className='text-center'>
					<h1 className='text-2xl font-bold text-gray-900 mb-2'>
						Data CV Tidak Ditemukan
					</h1>
					<p className='text-gray-600 mb-6'>
						Silahkan kembali ke halaman pembuat CV untuk mengisi data.
					</p>
				</div>
			</div>
		);
	}

	// Generate HTML menggunakan single source of truth template
	const htmlContent = generateCVHtml(cvData);

	return (
		<div className='min-h-screen bg-gray-50'>
			{/* Page Header */}
			<div className='bg-white border-b border-gray-200 sticky top-0 z-10'>
				<div className='max-w-4xl mx-auto px-4 sm:px-6 py-6'>
					<h1 className='text-2xl md:text-3xl font-bold text-gray-900'>
						Preview CV
					</h1>
					<p className='text-gray-600 text-sm md:text-base mt-1'>
						Pratinjau CV Anda (sama persis dengan PDF)
					</p>
				</div>
			</div>

			{/* CV Preview Container - Render HTML Template */}
			<main className='max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-32 md:pb-8'>
				{/* CV Preview using iframe to match PDF output exactly */}
				<div className='bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden'>
					<iframe
						srcDoc={htmlContent}
						className='w-full border-0'
						style={{
							minHeight: "1100px",
							display: "block",
						}}
						title='CV Preview'
					/>
				</div>
			</main>

			{/* VALIDATION MODAL */}
			{showValidationModal && (
				<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
					{/* Modal Container */}
					<div className='bg-white rounded-xl shadow-2xl max-w-md w-full animate-in fade-in zoom-in duration-300'>
						{/* Modal Header */}
						<div className='bg-gradient-to-r from-red-500 to-red-600 px-6 py-6 rounded-t-xl'>
							<div className='flex items-center gap-3'>
								{/* Warning Icon */}
								<div className='flex-shrink-0'>
									<svg
										className='w-6 h-6 text-white'
										fill='currentColor'
										viewBox='0 0 20 20'>
										<path
											fillRule='evenodd'
											d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z'
											clipRule='evenodd'
										/>
									</svg>
								</div>
								<h2 className='text-xl font-bold text-white'>
									CV Belum Lengkap
								</h2>
							</div>
						</div>

						{/* Modal Body */}
						<div className='px-6 py-6'>
							<p className='text-gray-600 text-sm mb-4'>
								Silakan lengkapi data berikut sebelum download PDF:
							</p>

							{/* Error List */}
							<div className='space-y-2 mb-6'>
								{validationErrors.map((error, index) => (
									<div
										key={index}
										className='flex items-start gap-3 p-3 bg-red-50 rounded-lg'>
										{/* Error Icon */}
										<div className='flex-shrink-0 mt-0.5'>
											<svg
												className='w-5 h-5 text-red-500'
												fill='currentColor'
												viewBox='0 0 20 20'>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
													clipRule='evenodd'
												/>
											</svg>
										</div>
										<p className='text-gray-700 text-sm font-medium flex-1'>
											{error}
										</p>
									</div>
								))}
							</div>

							{/* Modal Footer */}
							<div className='space-y-3'>
								{/* Kembali Edit Button */}
								<button
									onClick={() => {
										setShowValidationModal(false);
										handleBackToEdit();
									}}
									className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2'>
									<svg
										className='w-5 h-5'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M11 19l-7-7 7-7m8 14l-7-7 7-7'
										/>
									</svg>
									Kembali Edit
								</button>

								{/* Close Button */}
								<button
									onClick={() => setShowValidationModal(false)}
									className='w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors duration-200'>
									Tutup
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Action Buttons - Sticky Bottom */}
			<div className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:relative md:bg-transparent md:border-t-0'>
				<div className='max-w-4xl mx-auto px-4 sm:px-6 py-4'>
					<div className='flex gap-3'>
						{/* Tombol Kembali Edit */}
						<button
							onClick={handleBackToEdit}
							className='flex-1 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors'>
							Kembali Edit
						</button>

						{/* Tombol Analisis Keyword */}
						<button
							onClick={() => router.push("/buat-cv/keyword-audit")}
							className='flex-1 py-3 border-2 border-blue-200 text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors'
							title='Analisis kecocokan keyword CV dengan lowongan'>
							🔍 Analisis Keyword
						</button>

						{/* Tombol Download DOCX */}
						<button
							onClick={handleDownloadDOCX}
							disabled={isDownloadingDocx}
							className='flex-1 py-3 border-2 border-green-200 text-green-700 font-semibold rounded-lg hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
							title='Cocok untuk edit manual atau upload ke portal kerja'>
							{isDownloadingDocx
								? "Membuat..."
								: "Download Word (.docx)"}
						</button>

						{/* Tombol Download PDF */}
						<button
							onClick={handleDownloadPDF}
							className='flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'>
							Download PDF
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
