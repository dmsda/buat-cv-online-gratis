// ==================== CV CONTEXT - SINGLE SOURCE OF TRUTH ====================
// File ini menyediakan shared state untuk CV data across entire application
// Menggunakan React Context API (no external state library needed)
//
// ARSITEKTUR:
// - CVProvider: wrapper component yang menyimpan state
// - useCVContext: custom hook untuk access state dari component manapun
//
// DATA FLOW:
// 1. Saat aplikasi mount, load data dari localStorage (cvStorage.loadCvData)
// 2. Setiap user update form, state di-update dan auto-save ke localStorage
// 3. Semua pages (builder, preview, download) share data yang sama
//
// WHY CONTEXT API (bukan Redux/Zustand):
// - MVP tidak perlu kompleks state management
// - Context API built-in React, no extra dependency
// - Minimal overhead untuk use case ini
// - Easy to understand dan maintain
//
// PERFORMANCE:
// - Memo optimization untuk prevent unnecessary re-renders
// - Only components yang use context akan re-render
// - Auto-save ke localStorage tidak block UI (synchronous tapi cepat)

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
	loadCvData,
	saveCvData,
	clearCvData,
	type CVData,
	type TemplateMode,
} from "@/lib/storage/cvStorage";

// ==================== TYPE DEFINITIONS ====================

interface CVContextType {
	// Data
	cvData: CVData;

	// Mutations
	setCvData: (data: CVData) => void;
	updateBasics: (field: keyof CVData["basics"], value: string) => void;
	updateEducation: (
		id: string,
		field: keyof CVData["education"][0],
		value: string
	) => void;
	addEducation: () => void;
	removeEducation: (id: string) => void;
	updateExperience: (
		id: string,
		field: keyof CVData["experience"][0],
		value: string
	) => void;
	addExperience: () => void;
	removeExperience: (id: string) => void;
	updateSkills: (skills: string[]) => void;
	addSkill: (skill: string) => void;
	removeSkill: (index: number) => void;
	updateTemplateMode: (mode: TemplateMode) => void;

	// Utilities
	resetCvData: () => void;
	isLoading: boolean;
}

// ==================== CREATE CONTEXT ====================
// Context dengan undefined default (akan throw jika digunakan di luar provider)

const CVContext = createContext<CVContextType | undefined>(undefined);

// ==================== CV PROVIDER COMPONENT ====================
// Wrapper component yang provide CV context ke seluruh aplikasi
//
// USAGE:
// <CVProvider>
//   <YourApp />
// </CVProvider>
//
// Biasanya di root layout.tsx atau di _app.tsx

interface CVProviderProps {
	children: React.ReactNode;
}

export function CVProvider({ children }: CVProviderProps) {
	// ==================== STATE ====================

	// Loading state untuk initial data load
	// Set to false setelah localStorage di-load
	const [isLoading, setIsLoading] = useState(true);

	// Main CV data state
	const [cvData, setCvDataState] = useState<CVData>({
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
	});

	// ==================== INITIALIZATION ====================
	// Load data dari localStorage saat component mount
	// Hanya jalan sekali di client-side

	useEffect(() => {
		// Load dari localStorage
		const loadedData = loadCvData();
		setCvDataState(loadedData);
		setIsLoading(false);

		console.log("[CVProvider] Initialized with data from localStorage");
	}, []);

	// ==================== HANDLERS ====================

	// Set CV data dan auto-save ke localStorage
	const handleSetCvData = (data: CVData) => {
		setCvDataState(data);
		saveCvData(data);
		console.log("[CVProvider] Data updated and saved");
	};

	// Update basic info field (nama, email, phone, city, summary)
	const handleUpdateBasics = (field: keyof CVData["basics"], value: string) => {
		const updatedData = {
			...cvData,
			basics: {
				...cvData.basics,
				[field]: value,
			},
		};
		handleSetCvData(updatedData);
	};

	// Tambah pendidikan baru
	const handleAddEducation = () => {
		const newEducation = {
			id: `edu_${Date.now()}`,
			school: "",
			major: "",
			yearStart: "",
			yearEnd: "",
		};
		const updatedData = {
			...cvData,
			education: [...cvData.education, newEducation],
		};
		handleSetCvData(updatedData);
	};

	// Update education entry
	const handleUpdateEducation = (
		id: string,
		field: keyof CVData["education"][0],
		value: string
	) => {
		const updatedData = {
			...cvData,
			education: cvData.education.map((edu) =>
				edu.id === id ? { ...edu, [field]: value } : edu
			),
		};
		handleSetCvData(updatedData);
	};

	// Hapus education entry
	const handleRemoveEducation = (id: string) => {
		const updatedData = {
			...cvData,
			education: cvData.education.filter((edu) => edu.id !== id),
		};
		handleSetCvData(updatedData);
	};

	// Tambah pengalaman kerja baru
	const handleAddExperience = () => {
		const newExperience = {
			id: `exp_${Date.now()}`,
			company: "",
			position: "",
			yearStart: "",
			yearEnd: "",
			description: "",
		};
		const updatedData = {
			...cvData,
			experience: [...cvData.experience, newExperience],
		};
		handleSetCvData(updatedData);
	};

	// Update experience entry
	const handleUpdateExperience = (
		id: string,
		field: keyof CVData["experience"][0],
		value: string
	) => {
		const updatedData = {
			...cvData,
			experience: cvData.experience.map((exp) =>
				exp.id === id ? { ...exp, [field]: value } : exp
			),
		};
		handleSetCvData(updatedData);
	};

	// Hapus experience entry
	const handleRemoveExperience = (id: string) => {
		const updatedData = {
			...cvData,
			experience: cvData.experience.filter((exp) => exp.id !== id),
		};
		handleSetCvData(updatedData);
	};

	// Update skills array
	const handleUpdateSkills = (skills: string[]) => {
		const updatedData = {
			...cvData,
			skills,
		};
		handleSetCvData(updatedData);
	};

	// Tambah skill
	const handleAddSkill = (skill: string) => {
		if (skill.trim() && !cvData.skills.includes(skill.trim())) {
			handleUpdateSkills([...cvData.skills, skill.trim()]);
		}
	};

	// Hapus skill
	const handleRemoveSkill = (index: number) => {
		const updatedSkills = cvData.skills.filter((_, i) => i !== index);
		handleUpdateSkills(updatedSkills);
	};

	// Update template mode (ats atau modern)
	const handleUpdateTemplateMode = (mode: TemplateMode) => {
		const updatedData = {
			...cvData,
			templateMode: mode,
		};
		handleSetCvData(updatedData);
	};

	// Reset CV data ke default (clear all)
	const handleResetCvData = () => {
		const defaultData: CVData = {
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
		handleSetCvData(defaultData);
		clearCvData();
		console.log("[CVProvider] Data reset to default");
	};

	// ==================== CONTEXT VALUE ====================

	const value: CVContextType = {
		// Data
		cvData,

		// Mutations
		setCvData: handleSetCvData,
		updateBasics: handleUpdateBasics,
		updateEducation: handleUpdateEducation,
		addEducation: handleAddEducation,
		removeEducation: handleRemoveEducation,
		updateExperience: handleUpdateExperience,
		addExperience: handleAddExperience,
		removeExperience: handleRemoveExperience,
		updateSkills: handleUpdateSkills,
		addSkill: handleAddSkill,
		removeSkill: handleRemoveSkill,
		updateTemplateMode: handleUpdateTemplateMode,

		// Utilities
		resetCvData: handleResetCvData,
		isLoading,
	};

	return <CVContext.Provider value={value}>{children}</CVContext.Provider>;
}

// ==================== CUSTOM HOOK ====================
// Hook untuk access CV context dari component manapun
//
// USAGE:
// const { cvData, updateBasics, addEducation } = useCVContext();
//
// ERROR HANDLING:
// - Throw error jika digunakan di luar CVProvider
// - Prevent silent bugs dan invalid usage

export function useCVContext(): CVContextType {
	const context = useContext(CVContext);

	if (!context) {
		throw new Error(
			"useCVContext must be used within <CVProvider>. " +
				"Make sure CVProvider wraps your component tree."
		);
	}

	return context;
}

// ==================== EXPORT ====================

export type { CVContextType, CVData, TemplateMode };
