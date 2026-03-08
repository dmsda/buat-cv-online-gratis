// ==================== EMPTY STATE COMPONENT ====================
// Component untuk menampilkan pesan ketika tidak ada data
// Digunakan untuk: form kosong, daftar kosong, atau state tanpa konten
//
// TUJUAN:
// - Provide helpful guidance ketika tidak ada data
// - Encourage user action (CTA)
// - Improve UX untuk edge cases
// - Clear messaging dan visual hierarchy
//
// USAGE:
// <EmptyState
//   icon="📝"
//   title="Belum ada pengalaman"
//   description="Tambahkan pengalaman kerja Anda untuk melengkapi CV"
//   actionLabel="Tambah Pengalaman"
//   onAction={() => setShowForm(true)}
// />

"use client";

import React from "react";

interface EmptyStateProps {
	icon?: string; // emoji icon
	title: string;
	description: string;
	actionLabel?: string;
	onAction?: () => void;
	variant?: "default" | "compact"; // compact untuk inline, default untuk full-page
}

export function EmptyState({
	icon = "📋",
	title,
	description,
	actionLabel,
	onAction,
	variant = "default",
}: EmptyStateProps) {
	const isCompact = variant === "compact";

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: isCompact ? "24px" : "48px 24px",
				textAlign: "center",
				backgroundColor: "#f9f9f9",
				borderRadius: "8px",
				border: "1px solid #e0e0e0",
				minHeight: isCompact ? "auto" : "300px",
			}}>
			{/* Icon */}
			<div
				style={{
					fontSize: isCompact ? "32px" : "48px",
					marginBottom: isCompact ? "12px" : "16px",
				}}>
				{icon}
			</div>

			{/* Title */}
			<h3
				style={{
					fontSize: isCompact ? "16px" : "20px",
					fontWeight: "600",
					color: "#333",
					margin: "0 0 8px 0",
				}}>
				{title}
			</h3>

			{/* Description */}
			<p
				style={{
					fontSize: isCompact ? "13px" : "14px",
					color: "#666",
					margin: "0 0 16px 0",
					maxWidth: "400px",
					lineHeight: "1.5",
				}}>
				{description}
			</p>

			{/* Action Button */}
			{actionLabel && onAction && (
				<button
					onClick={onAction}
					style={{
						padding: isCompact ? "10px 20px" : "12px 24px",
						fontSize: isCompact ? "13px" : "14px",
						fontWeight: "600",
						color: "#fff",
						backgroundColor: "#0066cc",
						border: "none",
						borderRadius: "6px",
						cursor: "pointer",
						transition: "background-color 0.2s ease",
						minHeight: "44px",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}
					onMouseEnter={(e) => {
						(e.currentTarget as HTMLButtonElement).style.backgroundColor =
							"#0052a3";
					}}
					onMouseLeave={(e) => {
						(e.currentTarget as HTMLButtonElement).style.backgroundColor =
							"#0066cc";
					}}>
					{actionLabel}
				</button>
			)}
		</div>
	);
}

export default EmptyState;
