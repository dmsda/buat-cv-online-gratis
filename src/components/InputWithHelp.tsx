// ==================== INPUT WITH HELP COMPONENT ====================
// Component untuk input field dengan helper text, placeholder, dan error state
// Menggabungkan label, input, helper text, dan error handling
//
// TUJUAN:
// - Provide clear guidance untuk user input
// - Show helpful examples
// - Display validation errors
// - Mobile-friendly (min 44px height)
//
// USAGE:
// <InputWithHelp
//   label="Nama Lengkap"
//   placeholder="Contoh: Budi Santoso"
//   helperText="Nama sesuai identitas (nama legal yang formal)"
//   value={name}
//   onChange={(e) => setName(e.target.value)}
//   error={nameError}
//   autoFocus
// />

"use client";

import React from "react";

interface InputWithHelpProps {
	label: string;
	placeholder?: string;
	helperText?: string;
	value: string;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	error?: string; // error message
	type?: string; // "text", "email", "tel", etc
	required?: boolean;
	autoFocus?: boolean;
	maxLength?: number;
	disabled?: boolean;
	onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
	onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export function InputWithHelp({
	label,
	placeholder,
	helperText,
	value,
	onChange,
	error,
	type = "text",
	required = false,
	autoFocus = false,
	maxLength,
	disabled = false,
	onBlur,
	onFocus,
}: InputWithHelpProps) {
	const hasError = !!error;

	return (
		<div style={{ marginBottom: "20px" }}>
			{/* Label */}
			<label
				style={{
					display: "block",
					fontSize: "14px",
					fontWeight: "600",
					color: "#333",
					marginBottom: "6px",
				}}>
				{label}
				{required && <span style={{ color: "#dc3545" }}>*</span>}
			</label>

			{/* Input Field */}
			<input
				type={type}
				value={value}
				onChange={onChange}
				onBlur={onBlur}
				onFocus={onFocus}
				placeholder={placeholder}
				autoFocus={autoFocus}
				maxLength={maxLength}
				disabled={disabled}
				style={{
					width: "100%",
					padding: "12px",
					fontSize: "16px", // Prevent iOS auto-zoom
					border: hasError ? "2px solid #dc3545" : "1px solid #ccc",
					borderRadius: "6px",
					fontFamily: "inherit",
					boxSizing: "border-box",
					minHeight: "44px", // Mobile touch target
					transition: "border-color 0.2s ease",
					background: disabled ? "#f5f5f5" : "#fff",
					color: disabled ? "#999" : "#333",
				}}
				onMouseEnter={(e) => {
					if (!disabled && !hasError) {
						(e.target as HTMLInputElement).style.borderColor = "#999";
					}
				}}
				onMouseLeave={(e) => {
					if (!disabled && !hasError) {
						(e.target as HTMLInputElement).style.borderColor = "#ccc";
					}
				}}
			/>

			{/* Helper Text (bukan error) */}
			{helperText && !error && (
				<p
					style={{
						fontSize: "12px",
						color: "#666",
						margin: "6px 0 0 0",
						lineHeight: "1.4",
					}}>
					{helperText}
				</p>
			)}

			{/* Error Message */}
			{error && (
				<p
					style={{
						fontSize: "12px",
						color: "#dc3545",
						margin: "6px 0 0 0",
						fontWeight: "500",
					}}>
					❌ {error}
				</p>
			)}

			{/* Character count (if maxLength) */}
			{maxLength && (
				<p
					style={{
						fontSize: "11px",
						color: "#999",
						margin: "4px 0 0 0",
						textAlign: "right",
					}}>
					{value.length}/{maxLength}
				</p>
			)}
		</div>
	);
}

export default InputWithHelp;
