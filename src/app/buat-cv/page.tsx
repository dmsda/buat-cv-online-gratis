"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { INPUT_HELP_TEXT, PROGRESS_MESSAGES, validateEmail, validatePhone, validateFullName, validateSummary } from "@/lib/ui/uxHelpers";
import TemplateModeSelector from "@/components/TemplateModeSelector";

// ==================== TYPE DEFINITIONS ====================
// Mendefinisikan struktur data untuk CV

interface BasicInfo {
	fullName: string;
	jobTitle?: string;
	email: string;
	phone: string;
	city: string;
	linkedin?: string;
	summary?: string;
}

interface Education {
	id: string;
	school: string;
	major: string;
	yearStart: string;
	yearEnd: string;
}

interface Experience {
	id: string;
	company: string;
	position: string;
	yearStart: string;
	yearEnd: string;
	description: string;
}

interface CVData {
	basics: BasicInfo;
	education: Education[];
	experience: Experience[];
	skills: string[];
	summary: string;
	templateMode: "ats" | "modern";
}

// ==================== FIELD COMPLETION TRACKING ====================
// Helper function to track which fields are completed for UX feedback

interface FieldCompletion {
	[key: string]: boolean;
}

const getFieldCompletion = (cvData: CVData): FieldCompletion => {
	return {
		fullName: cvData.basics.fullName.trim().length > 0,
		email: cvData.basics.email.trim().length > 0,
		phone: cvData.basics.phone.trim().length > 0,
		city: cvData.basics.city.trim().length > 0,
		summary: cvData.summary.trim().length > 0,
		hasEducation: cvData.education.length > 0,
		hasExperience: cvData.experience.length > 0,
		hasSkills: cvData.skills.length > 0,
	};
};

const getCompletionPercentage = (cvData: CVData): number => {
	const completion = getFieldCompletion(cvData);
	const completedFields = Object.values(completion).filter(Boolean).length;
	const totalFields = Object.keys(completion).length;
	return Math.round((completedFields / totalFields) * 100);
};

// ==================== INPUT COMPONENT ====================
// Reusable component untuk input field dengan label dan helper text

interface InputFieldProps {
	label: string;
	type?: string;
	placeholder: string;
	value: string;
	onChange: (value: string) => void;
	helpText?: string;
	required?: boolean;
	error?: string;
	onBlur?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
	label,
	type = "text",
	placeholder,
	value,
	onChange,
	helpText,
	required = false,
	error,
	onBlur,
}) => {
	const isCompleted = value.trim().length > 0 && !error;

	return (
		<div>
			<label className='block text-sm font-semibold text-gray-700 mb-2'>
				{label}
				{required && <span className='text-red-500 ml-1'>*</span>}
				{isCompleted && <span className='text-green-500 ml-1'>✓</span>}
			</label>
			<input
				type={type}
				placeholder={placeholder}
				value={value}
				onChange={(e) => onChange(e.target.value)}
				onBlur={onBlur}
				aria-label={label}
				aria-invalid={!!error}
				aria-describedby={error ? `${label}-error` : `${label}-help`}
				className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent bg-white text-gray-900 placeholder-gray-500 transition-colors ${
					error
						? "border-red-500 focus:ring-red-500"
						: isCompleted
						? "border-green-300 focus:ring-green-500"
						: "border-gray-300 focus:ring-blue-500"
				}`}
			/>
			{error && (
				<p className='text-sm text-red-600 mt-2 flex items-start gap-1' id={`${label}-error`}>
					<span>❌</span>
					<span>{error}</span>
				</p>
			)}
			{!error && helpText && (
				<p className='text-xs text-gray-500 mt-2 flex items-start gap-1' id={`${label}-help`}>
					<span className='mt-0.5'>💡</span>
					<span>{helpText}</span>
				</p>
			)}
		</div>
	);
};

// ==================== TEXTAREA COMPONENT ====================

interface TextAreaFieldProps {
	label: string;
	placeholder: string;
	value: string;
	onChange: (value: string) => void;
	helpText?: string;
	rows?: number;
	required?: boolean;
	error?: string;
	warning?: string;
	onBlur?: () => void;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
	label,
	placeholder,
	value,
	onChange,
	helpText,
	rows = 4,
	required = false,
	error,
	warning,
	onBlur,
}) => {
	const isCompleted = value.trim().length > 0 && !error;
	const charCount = value.length;
	const charWarning = charCount > 500;

	return (
		<div>
			<label className='block text-sm font-semibold text-gray-700 mb-2'>
				{label}
				{required && <span className='text-red-500 ml-1'>*</span>}
				{isCompleted && <span className='text-green-500 ml-1'>✓</span>}
			</label>
			<textarea
				placeholder={placeholder}
				value={value}
				onChange={(e) => onChange(e.target.value)}
				onBlur={onBlur}
				rows={rows}
				aria-label={label}
				aria-invalid={!!error}
				aria-describedby={error ? `${label}-error` : `${label}-help`}
				className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent resize-none bg-white text-gray-900 placeholder-gray-500 transition-colors ${
					error
						? "border-red-500 focus:ring-red-500"
						: isCompleted
						? "border-green-300 focus:ring-green-500"
						: "border-gray-300 focus:ring-blue-500"
				}`}
			/>
			{error && (
				<p className='text-sm text-red-600 mt-2 flex items-start gap-1' id={`${label}-error`}>
					<span>❌</span>
					<span>{error}</span>
				</p>
			)}
			{!error && warning && (
				<p className='text-sm text-amber-600 mt-2 flex items-start gap-1'>
					<span>⚠️</span>
					<span>{warning}</span>
				</p>
			)}
			{!error && !warning && helpText && (
				<p className='text-xs text-gray-500 mt-2 flex items-start gap-1' id={`${label}-help`}>
					<span className='mt-0.5'>💡</span>
					<span>{helpText}</span>
				</p>
			)}
			<div className='flex justify-between items-center mt-2'>
				<p className={`text-xs ${charWarning ? 'text-amber-600 font-medium' : 'text-gray-400'}`}>
					{charCount} karakter {charWarning && '(terlalu panjang)'}
				</p>
				{isCompleted && <span className='text-xs text-green-600 font-medium'>Selesai</span>}
			</div>
		</div>
	);
};

export default function BuatCVPage() {
	// ==================== STATE MANAGEMENT ====================
	// Mengelola data form, step saat ini, dan interaksi pengguna

	const [currentStep, setCurrentStep] = useState<number>(1);
	const [skillInput, setSkillInput] = useState<string>("");
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [cvData, setCvData] = useState<CVData>({
		basics: {
			fullName: "",
			jobTitle: "",
			email: "",
			phone: "",
			city: "",
			linkedin: "",
			summary: "",
		},
		education: [],
		experience: [],
		skills: [],
		summary: "",
		templateMode: "ats",
	});

	const [errors, setErrors] = useState<{
		[key: string]: string;
	}>({});
	const [warnings, setWarnings] = useState<{
		[key: string]: string;
	}>({});

	const router = useRouter();

	// ==================== AUTO-SAVE FUNCTIONALITY ====================
	// Fungsi untuk auto-save data CV ke localStorage setiap ada perubahan
	// Ini memastikan data tidak hilang jika user menutup tab atau browser crash

	const autoSaveCVData = (data: CVData) => {
		try {
			const normalizedData: CVData = {
				...data,
				basics: {
					...data.basics,
					summary: data.basics.summary ?? data.summary ?? "",
				},
				summary: data.summary ?? data.basics.summary ?? "",
			};
			localStorage.setItem("cvData", JSON.stringify(normalizedData));
			console.log("CV Data auto-saved");
		} catch (error) {
			console.error("Error auto-saving CV data:", error);
		}
	};

	useEffect(() => {
		try {
			const savedData = localStorage.getItem("cvData");
			if (!savedData) return;

			const parsedData = JSON.parse(savedData) as Partial<CVData>;
			const summary = parsedData.basics?.summary ?? parsedData.summary ?? "";

			setCvData({
				basics: {
					fullName: parsedData.basics?.fullName ?? "",
					jobTitle: (parsedData.basics as BasicInfo)?.jobTitle ?? "",
					email: parsedData.basics?.email ?? "",
					phone: parsedData.basics?.phone ?? "",
					city: parsedData.basics?.city ?? "",
					linkedin: (parsedData.basics as BasicInfo)?.linkedin ?? "",
					summary,
				},
				education: Array.isArray(parsedData.education) ? parsedData.education : [],
				experience: Array.isArray(parsedData.experience) ? parsedData.experience : [],
				skills: Array.isArray(parsedData.skills) ? parsedData.skills : [],
				summary,
				templateMode: (parsedData as CVData).templateMode ?? "ats",
			});
		} catch (error) {
			console.error("Error loading saved CV data:", error);
		}
	}, []);

	// ==================== HELPER FUNCTIONS ====================
	// Fungsi untuk update data dan navigasi

	// Update data basic info
	const updateBasicInfo = (field: keyof BasicInfo, value: string) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				basics: {
					...prev.basics,
					[field]: value,
				},
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Tambah pendidikan baru
	const addEducation = () => {
		const newEducation: Education = {
			id: Date.now().toString(),
			school: "",
			major: "",
			yearStart: "",
			yearEnd: "",
		};
		setCvData((prev) => {
			const updatedData = {
				...prev,
				education: [...prev.education, newEducation],
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Update pendidikan
	const updateEducation = (
		id: string,
		field: keyof Education,
		value: string
	) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				education: prev.education.map((edu) =>
					edu.id === id ? { ...edu, [field]: value } : edu
				),
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Hapus pendidikan
	const removeEducation = (id: string) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				education: prev.education.filter((edu) => edu.id !== id),
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Tambah pengalaman kerja baru
	const addExperience = () => {
		const newExperience: Experience = {
			id: Date.now().toString(),
			company: "",
			position: "",
			yearStart: "",
			yearEnd: "",
			description: "",
		};
		setCvData((prev) => {
			const updatedData = {
				...prev,
				experience: [...prev.experience, newExperience],
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Update pengalaman kerja
	const updateExperience = (
		id: string,
		field: keyof Experience,
		value: string
	) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				experience: prev.experience.map((exp) =>
					exp.id === id ? { ...exp, [field]: value } : exp
				),
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Hapus pengalaman kerja
	const removeExperience = (id: string) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				experience: prev.experience.filter((exp) => exp.id !== id),
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Tambah skill
	const addSkill = (skill: string) => {
		if (skill.trim()) {
			setCvData((prev) => {
				const updatedData = {
					...prev,
					skills: [...prev.skills, skill.trim()],
				};
				autoSaveCVData(updatedData);
				return updatedData;
			});
		}
	};

	// Hapus skill
	const removeSkill = (index: number) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				skills: prev.skills.filter((_, i) => i !== index),
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Update ringkasan profesional
	const updateSummary = (value: string) => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				basics: {
					...prev.basics,
					summary: value,
				},
				summary: value,
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// Update template mode (ats atau modern)
	const updateTemplateMode = (mode: "ats" | "modern") => {
		setCvData((prev) => {
			const updatedData = {
				...prev,
				templateMode: mode,
			};
			autoSaveCVData(updatedData);
			return updatedData;
		});
	};

	// ==================== VALIDATION HANDLERS ====================

	const validateStep1 = (): boolean => {
		const newErrors: { [key: string]: string } = {};

		// Validate fullName
		const nameValidation = validateFullName(cvData.basics.fullName);
		if (!nameValidation.valid && nameValidation.message) {
			newErrors.fullName = nameValidation.message;
		}

		// Validate email
		const emailValidation = validateEmail(cvData.basics.email);
		if (!emailValidation.valid && emailValidation.message) {
			newErrors.email = emailValidation.message;
		}

		// Validate phone
		const phoneValidation = validatePhone(cvData.basics.phone);
		if (!phoneValidation.valid && phoneValidation.message) {
			newErrors.phone = phoneValidation.message;
		}

		// Validate city
		if (!cvData.basics.city.trim()) {
			newErrors.city = "Kota/domisili tidak boleh kosong";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleBasicInfoBlur = (field: keyof typeof cvData.basics) => {
		const newErrors = { ...errors };

		switch (field) {
			case "fullName": {
				const validation = validateFullName(cvData.basics.fullName);
				if (!validation.valid && validation.message) {
					newErrors.fullName = validation.message;
				} else {
					delete newErrors.fullName;
				}
				break;
			}
			case "email": {
				const validation = validateEmail(cvData.basics.email);
				if (!validation.valid && validation.message) {
					newErrors.email = validation.message;
				} else {
					delete newErrors.email;
				}
				break;
			}
			case "phone": {
				const validation = validatePhone(cvData.basics.phone);
				if (!validation.valid && validation.message) {
					newErrors.phone = validation.message;
				} else {
					delete newErrors.phone;
				}
				break;
			}
			case "city": {
				if (!cvData.basics.city.trim()) {
					newErrors.city = "Kota/domisili tidak boleh kosong";
				} else {
					delete newErrors.city;
				}
				break;
			}
		}

		setErrors(newErrors);
	};

	const handleSummaryBlur = () => {
		const validation = validateSummary(cvData.summary);
		const newErrors = { ...errors };
		const newWarnings = { ...warnings };

		if (!validation.valid) {
			newErrors.summary = "Ringkasan tidak boleh kosong";
		} else {
			delete newErrors.summary;
		}

		if (validation.warning) {
			newWarnings.summary = validation.warning;
		} else {
			delete newWarnings.summary;
		}

		setErrors(newErrors);
		setWarnings(newWarnings);
	};

	// Navigasi ke step berikutnya dengan validasi
	const handleNext = () => {
		if (currentStep === 1 && !validateStep1()) {
			return; // Jangan lanjut jika ada error
		}

		if (currentStep < 5) {
			setCurrentStep(currentStep + 1);
			setErrors({});
			setWarnings({});
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	// Navigasi ke step sebelumnya
	const handlePrevious = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
			// Scroll ke atas
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	// Handle preview CV - Simpan ke localStorage dan navigasi ke preview
	const handlePreviewCV = async () => {
		try {
			setIsLoading(true);
			// Simpan data CV ke localStorage
			autoSaveCVData(cvData);
			console.log("CV Data saved:", cvData);

			// Navigasi ke halaman preview
			router.push("/buat-cv/preview");
		} catch (error) {
			console.error("Error saving CV data:", error);
			alert("Gagal menyimpan data CV. Silahkan coba lagi.");
		} finally {
			setIsLoading(false);
		}
	};

	// ==================== RENDER FUNCTIONS ====================
	// Fungsi untuk render setiap step

	// STEP 1: DATA DIRI
	const renderStep1 = () => (
		<div className='space-y-6'>
			<InputField
				label='Nama Lengkap'
				placeholder={INPUT_HELP_TEXT.fullName.placeholder}
				value={cvData.basics.fullName}
				onChange={(value) => updateBasicInfo("fullName", value)}
				helpText={INPUT_HELP_TEXT.fullName.helpText}
				required
				error={errors.fullName}
				onBlur={() => handleBasicInfoBlur("fullName")}
			/>

			<InputField
				label='Jabatan Saat Ini'
				placeholder='Contoh: Software Engineer'
				value={cvData.basics.jobTitle || ""}
				onChange={(value) => updateBasicInfo("jobTitle", value)}
				helpText='Jabatan yang sedang kamu emban saat ini atau terakhir.'
			/>

			<InputField
				label='Email'
				type='email'
				placeholder={INPUT_HELP_TEXT.email.placeholder}
				value={cvData.basics.email}
				onChange={(value) => updateBasicInfo("email", value)}
				helpText={INPUT_HELP_TEXT.email.helpText}
				required
				error={errors.email}
				onBlur={() => handleBasicInfoBlur("email")}
			/>

			<InputField
				label='Nomor HP'
				placeholder={INPUT_HELP_TEXT.phone.placeholder}
				value={cvData.basics.phone}
				onChange={(value) => updateBasicInfo("phone", value)}
				helpText={INPUT_HELP_TEXT.phone.helpText}
				required
				error={errors.phone}
				onBlur={() => handleBasicInfoBlur("phone")}
			/>

			<InputField
				label='Kota / Domisili'
				placeholder={INPUT_HELP_TEXT.city.placeholder}
				value={cvData.basics.city}
				onChange={(value) => updateBasicInfo("city", value)}
				helpText={INPUT_HELP_TEXT.city.helpText}
				required
				error={errors.city}
				onBlur={() => handleBasicInfoBlur("city")}
			/>

			<InputField
				label='LinkedIn URL'
				placeholder={INPUT_HELP_TEXT.linkedin.placeholder}
				value={cvData.basics.linkedin || ""}
				onChange={(value) => updateBasicInfo("linkedin", value)}
				helpText={INPUT_HELP_TEXT.linkedin.helpText}
			/>
		</div>
	);

	// STEP 2: PENDIDIKAN
	const renderStep2 = () => (
		<div className='space-y-6'>
			{/* Daftar pendidikan yang sudah ditambahkan */}
			{cvData.education.map((edu) => (
				<div
					key={edu.id}
					className='p-5 border border-gray-300 rounded-lg bg-gray-50 space-y-4'>
					<div className='flex justify-between items-center mb-4'>
						<h4 className='font-semibold text-gray-900'>Pendidikan</h4>
						<button
							onClick={() => removeEducation(edu.id)}
							className='text-red-500 hover:text-red-700 text-sm font-medium'>
							Hapus
						</button>
					</div>

					<InputField
						label='Nama Sekolah / Kampus'
						placeholder={INPUT_HELP_TEXT.school.placeholder}
						value={edu.school}
						onChange={(value) => updateEducation(edu.id, "school", value)}
						helpText={INPUT_HELP_TEXT.school.helpText}
					/>

					<InputField
						label='Jurusan'
						placeholder={INPUT_HELP_TEXT.major.placeholder}
						value={edu.major}
						onChange={(value) => updateEducation(edu.id, "major", value)}
						helpText={INPUT_HELP_TEXT.major.helpText}
					/>

					<div className='grid grid-cols-2 gap-4'>
						<InputField
							label='Tahun Masuk'
							placeholder={INPUT_HELP_TEXT.yearStart.placeholder}
							value={edu.yearStart}
							onChange={(value) => updateEducation(edu.id, "yearStart", value)}
							helpText={INPUT_HELP_TEXT.yearStart.helpText}
						/>
						<InputField
							label='Tahun Lulus'
							placeholder={INPUT_HELP_TEXT.yearEnd.placeholder}
							value={edu.yearEnd}
							onChange={(value) => updateEducation(edu.id, "yearEnd", value)}
							helpText={INPUT_HELP_TEXT.yearEnd.helpText}
						/>
					</div>
				</div>
			))}

			{/* Tombol untuk tambah pendidikan baru */}
			<button
				onClick={addEducation}
				className='w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors'>
				+ Tambah Pendidikan
			</button>
		</div>
	);

	// STEP 3: PENGALAMAN KERJA
	const renderStep3 = () => (
		<div className='space-y-6'>
			{/* Daftar pengalaman kerja yang sudah ditambahkan */}
			{cvData.experience.map((exp) => (
				<div
					key={exp.id}
					className='p-5 border border-gray-300 rounded-lg bg-gray-50 space-y-4'>
					<div className='flex justify-between items-center mb-4'>
						<h4 className='font-semibold text-gray-900'>Pengalaman Kerja</h4>
						<button
							onClick={() => removeExperience(exp.id)}
							className='text-red-500 hover:text-red-700 text-sm font-medium'>
							Hapus
						</button>
					</div>

					<InputField
						label='Nama Perusahaan'
						placeholder={INPUT_HELP_TEXT.company.placeholder}
						value={exp.company}
						onChange={(value) => updateExperience(exp.id, "company", value)}
						helpText={INPUT_HELP_TEXT.company.helpText}
					/>

					<InputField
						label='Posisi'
						placeholder={INPUT_HELP_TEXT.position.placeholder}
						value={exp.position}
						onChange={(value) => updateExperience(exp.id, "position", value)}
						helpText={INPUT_HELP_TEXT.position.helpText}
					/>

					<div className='grid grid-cols-2 gap-4'>
						<InputField
							label='Tahun Mulai'
							placeholder={INPUT_HELP_TEXT.yearStart.placeholder}
							value={exp.yearStart}
							onChange={(value) => updateExperience(exp.id, "yearStart", value)}
							helpText={INPUT_HELP_TEXT.yearStart.helpText}
						/>
						<InputField
							label='Tahun Selesai'
							placeholder={INPUT_HELP_TEXT.yearEnd.placeholder}
							value={exp.yearEnd}
							onChange={(value) => updateExperience(exp.id, "yearEnd", value)}
							helpText={INPUT_HELP_TEXT.yearEnd.helpText}
						/>
					</div>

					<TextAreaField
						label='Deskripsi Singkat'
						placeholder={INPUT_HELP_TEXT.description.placeholder}
						value={exp.description}
						onChange={(value) => updateExperience(exp.id, "description", value)}
						helpText={INPUT_HELP_TEXT.description.helpText}
						rows={3}
					/>
				</div>
			))}

			{/* Tombol untuk tambah pengalaman baru */}
			<button
				onClick={addExperience}
				className='w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors'>
				+ Tambah Pengalaman
			</button>
		</div>
	);

	// STEP 4: SKILL
	const renderStep4 = () => {
		return (
			<div className='space-y-6'>
				{/* Input untuk menambah skill */}
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Tambah Skill
					</label>
					<div className='flex gap-2'>
						<input
							type='text'
							placeholder={INPUT_HELP_TEXT.skill.placeholder}
							value={skillInput}
							onChange={(e) => setSkillInput(e.target.value)}
							onKeyPress={(e) => {
								if (e.key === "Enter") {
									addSkill(skillInput);
									setSkillInput("");
								}
							}}
							className='flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500'
						/>
						<button
							onClick={() => {
								addSkill(skillInput);
								setSkillInput("");
							}}
							className='px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors min-h-[44px]'>
							Tambah
						</button>
					</div>
					<p className='text-xs text-gray-500 mt-2 flex items-start gap-1'>
						<span className='mt-0.5'>💡</span>
						<span>{INPUT_HELP_TEXT.skill.helpText}</span>
					</p>
				</div>

				{/* Daftar skill yang sudah ditambahkan */}
				{cvData.skills.length > 0 && (
					<div>
						<label className='block text-sm font-semibold text-gray-700 mb-3'>
							Skill Anda ({cvData.skills.length})
						</label>
						<div className='flex flex-wrap gap-2'>
							{cvData.skills.map((skill, index) => (
								<div
									key={index}
									className='inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium'>
									{skill}
									<button
										onClick={() => removeSkill(index)}
										className='ml-2 font-bold hover:text-blue-900'
										aria-label={`Hapus skill ${skill}`}>
										×
									</button>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		);
	};

	// STEP 5: RINGKASAN PROFESIONAL
	const renderStep5 = () => (
		<div className='space-y-6'>
			{/* Template Mode Selector — pilihan antara ATS dan Modern */}
			<TemplateModeSelector
				value={cvData.templateMode}
				onChange={updateTemplateMode}
			/>

			{/* Divider */}
			<div className='border-t border-gray-200' />

			<TextAreaField
				label='Ringkasan Profesional'
				placeholder={INPUT_HELP_TEXT.summary.placeholder}
				value={cvData.summary}
				onChange={(value) => updateSummary(value)}
				helpText={INPUT_HELP_TEXT.summary.helpText}
				rows={6}
				error={errors.summary}
				warning={warnings.summary}
				onBlur={handleSummaryBlur}
			/>
		</div>
	);

	// ==================== MAIN RENDER ====================

	const stepConfig =
		PROGRESS_MESSAGES[`step${currentStep}` as keyof typeof PROGRESS_MESSAGES];

	return (
		<div className='min-h-screen bg-gray-50'>
			{/* Header */}
			<div className='bg-white border-b border-gray-200 sticky top-0 z-10'>
				<div className='max-w-2xl mx-auto px-4 sm:px-6 py-6'>
					<h1 className='text-2xl md:text-3xl font-bold text-gray-900'>
						{stepConfig.title}
					</h1>
					<p className='text-gray-600 text-sm md:text-base mt-1'>
						{stepConfig.description}
					</p>
				</div>
			</div>

			{/* Progress Indicator */}
			<div className='bg-white border-b border-gray-200 sticky top-24 z-10'>
				<div className='max-w-2xl mx-auto px-4 sm:px-6 py-4'>
					<div className='flex items-center gap-4'>
						{/* Progress Bar */}
						<div className='flex-1'>
							<div className='w-full bg-gray-200 rounded-full h-2'>
								<div
									className='bg-blue-600 h-2 rounded-full transition-all duration-300'
									style={{ width: `${(currentStep / 5) * 100}%` }}
									role='progressbar'
									aria-valuenow={currentStep}
									aria-valuemin={1}
									aria-valuemax={5}
								/>
							</div>
						</div>
						{/* Progress Text */}
						<span className='text-sm font-semibold text-gray-700 whitespace-nowrap'>
							Langkah {currentStep} dari 5
						</span>
					</div>
				</div>
			</div>

			{/* Main Content */}
			<main className='max-w-2xl mx-auto px-4 sm:px-6 py-8 pb-32 md:pb-8'>
				{/* Step 1: Data Diri */}
				{currentStep === 1 && renderStep1()}

				{/* Step 2: Pendidikan */}
				{currentStep === 2 && renderStep2()}

				{/* Step 3: Pengalaman Kerja */}
				{currentStep === 3 && renderStep3()}

				{/* Step 4: Skill */}
				{currentStep === 4 && renderStep4()}

				{/* Step 5: Ringkasan Profesional */}
				{currentStep === 5 && renderStep5()}
			</main>

			{/* Navigation Buttons - Sticky on Mobile */}
			<div className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:relative md:bg-transparent md:border-t-0'>
				<div className='max-w-2xl mx-auto px-4 sm:px-6 py-4'>
					<div className='flex gap-3'>
						{/* Tombol Kembali - hanya tampil jika bukan step 1 */}
						{currentStep > 1 && (
							<button
								onClick={handlePrevious}
								disabled={isLoading}
								className='flex-1 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]'>
								← Kembali
							</button>
						)}

						{/* Tombol Lanjut - tampil jika bukan step terakhir */}
						{currentStep < 5 && (
							<button
								onClick={handleNext}
								disabled={isLoading}
								className='flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]'>
								Lanjut →
							</button>
						)}

						{/* Tombol Preview CV - hanya tampil di step terakhir */}
						{currentStep === 5 && (
							<button
								onClick={handlePreviewCV}
								disabled={isLoading}
								className='flex-1 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]'>
								{isLoading ? "⏳ Memproses..." : "✨ Preview CV"}
							</button>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
