// ==================== ATS WARNING CARD COMPONENT ====================
// Component untuk display ATS warnings secara user-friendly
// Digunakan di CV Builder untuk educate users tentang ATS compatibility
//
// TUJUAN:
// - Show soft warnings (bukan blocking)
// - Educate users tanpa judge
// - Allow users to dismiss warnings
// - Improve CV quality naturally
//
// USAGE:
// <ATSWarningCard
//   warning={{
//     id: 'summary-too-long',
//     severity: 'info',
//     title: 'Ringkasan Terlalu Panjang',
//     message: 'Gunakan 2-3 kalimat singkat...',
//     suggestion: 'Potong menjadi maksimal 100 kata'
//   }}
//   onDismiss={() => handleDismiss('summary-too-long')}
// />

"use client";

import React, { useState } from "react";

export interface ATSWarning {
	id: string;
	severity: "info" | "warning"; // "info" = soft suggestion, "warning" = important
	title: string;
	message: string;
	suggestion?: string;
}

interface ATSWarningCardProps {
	warning: ATSWarning;
	onDismiss?: (warningId: string) => void;
}

export function ATSWarningCard({ warning, onDismiss }: ATSWarningCardProps) {
	const [isDismissed, setIsDismissed] = useState(false);

	if (isDismissed) return null;

	const isWarning = warning.severity === "warning";
	const bgColor = isWarning ? "#fff3cd" : "#f0f8ff";
	const borderColor = isWarning ? "#ffc107" : "#d0e8ff";
	const iconColor = isWarning ? "⚠️" : "ℹ️";

	const handleDismiss = () => {
		setIsDismissed(true);
		onDismiss?.(warning.id);
	};

	return (
		<div
			style={{
				background: bgColor,
				border: `1px solid ${borderColor}`,
				borderRadius: "6px",
				padding: "12px",
				marginBottom: "12px",
				display: "flex",
				gap: "12px",
			}}>
			{/* Icon */}
			<div
				style={{
					fontSize: "18px",
					minWidth: "24px",
					display: "flex",
					alignItems: "flex-start",
					paddingTop: "2px",
				}}>
				{iconColor}
			</div>

			{/* Content */}
			<div style={{ flex: 1 }}>
				<p
					style={{
						margin: "0 0 4px 0",
						fontSize: "13px",
						fontWeight: "600",
						color: "#333",
					}}>
					{warning.title}
				</p>

				<p
					style={{
						margin: "0 0 8px 0",
						fontSize: "12px",
						color: "#666",
						lineHeight: "1.4",
					}}>
					{warning.message}
				</p>

				{warning.suggestion && (
					<p
						style={{
							margin: "0 0 8px 0",
							fontSize: "12px",
							color: "#0066cc",
							fontStyle: "italic",
						}}>
						💡 {warning.suggestion}
					</p>
				)}

				{/* Dismiss Button */}
				<button
					onClick={handleDismiss}
					style={{
						background: "transparent",
						border: "none",
						color: "#666",
						fontSize: "11px",
						cursor: "pointer",
						padding: "0",
						textDecoration: "underline",
					}}>
					Sembunyikan
				</button>
			</div>
		</div>
	);
}

export default ATSWarningCard;
