// ==================== TEMPLATE MODE SELECTOR ====================
// Komponen UI untuk memilih antara ATS Mode dan Modern Mode
//
// KENAPA ATS MODE ADALAH DEFAULT:
// Mayoritas pelamar kerja online diproses lewat ATS (Applicant Tracking System).
// Mode ATS menjamin format paling sederhana yang bisa dibaca oleh semua parser.
//
// KENAPA MODERN MODE TETAP TERBATAS:
// Modern Mode hanya menambahkan garis pemisah tipis dan spacing lebih lega.
// Ikon, kolom ganda, tabel, progress bar, dan foto TETAP DILARANG
// karena elemen-elemen tersebut sering gagal di-parse ATS.
//
// UX SAFETY:
// - ATS selected by default
// - Peringatan halus (bukan menakutkan) saat user pilih Modern
// - User tidak diblokir dari switching — mereka tetap punya kendali penuh

"use client";

import React from "react";

interface TemplateModeOption {
	value: "ats" | "modern";
	label: string;
	description: string;
}

const TEMPLATE_OPTIONS: TemplateModeOption[] = [
	{
		value: "ats",
		label: "ATS Mode (Paling Aman)",
		description: "Direkomendasikan untuk melamar kerja online.",
	},
	{
		value: "modern",
		label: "Modern Mode",
		description: "Tampilan lebih rapi, tetap aman untuk sebagian besar ATS.",
	},
];

interface TemplateModeSelectorProps {
	value: "ats" | "modern";
	onChange: (mode: "ats" | "modern") => void;
}

export default function TemplateModeSelector({
	value,
	onChange,
}: TemplateModeSelectorProps) {
	return (
		<div>
			{/* Section Label */}
			<label className='block text-sm font-semibold text-gray-700 mb-3'>
				Pilih Template CV
			</label>

			{/* Radio Options */}
			<div className='space-y-3'>
				{TEMPLATE_OPTIONS.map((option) => {
					const isSelected = value === option.value;

					return (
						<button
							key={option.value}
							type='button'
							onClick={() => onChange(option.value)}
							className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
								isSelected
									? "border-blue-500 bg-blue-50"
									: "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
							}`}
							aria-pressed={isSelected}
							aria-label={`${option.label}: ${option.description}`}>
							<div className='flex items-start gap-3'>
								{/* Radio Indicator */}
								<div
									className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
										isSelected
											? "border-blue-500 bg-blue-500"
											: "border-gray-300 bg-white"
									}`}>
									{isSelected && (
										<div className='w-2 h-2 rounded-full bg-white' />
									)}
								</div>

								{/* Text */}
								<div>
									<p
										className={`font-semibold text-sm ${
											isSelected ? "text-blue-700" : "text-gray-800"
										}`}>
										{option.label}
									</p>
									<p className='text-xs text-gray-500 mt-1'>
										{option.description}
									</p>
								</div>
							</div>
						</button>
					);
				})}
			</div>

			{/* Peringatan halus saat user pilih Modern Mode */}
			{/* PENTING: Tone harus informatif, BUKAN menakutkan. Jangan blokir user. */}
			{value === "modern" && (
				<div className='mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg'>
					<p className='text-xs text-amber-700 leading-relaxed'>
						Jika melamar lewat sistem online, ATS Mode lebih aman.
						Modern Mode tetap bisa digunakan untuk lamaran langsung
						atau email.
					</p>
				</div>
			)}
		</div>
	);
}
