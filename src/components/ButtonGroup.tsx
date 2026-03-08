// ==================== BUTTON GROUP COMPONENT ====================
// Component untuk display button group dengan primary/secondary styling
// Digunakan untuk: "Sebelumnya" dan "Lanjut" buttons, atau action buttons
//
// TUJUAN:
// - Consistent button styling across the app
// - Clear CTA (Call-to-Action) hierarchy
// - Support primary and secondary buttons
// - Mobile-responsive button layout
//
// USAGE:
// <ButtonGroup
//   buttons={[
//     { label: "Sebelumnya", onClick: onPrev, secondary: true },
//     { label: "Lanjut", onClick: onNext }
//   ]}
//   layout="horizontal" // "horizontal" or "vertical" for mobile
// />

"use client";

import React from "react";

export interface Button {
	label: string;
	onClick: () => void;
	secondary?: boolean;
	disabled?: boolean;
	loading?: boolean;
}

interface ButtonGroupProps {
	buttons: Button[];
	layout?: "horizontal" | "vertical"; // responsive
	gap?: number; // spacing between buttons
}

export function ButtonGroup({
	buttons,
	layout = "horizontal",
	gap = 12,
}: ButtonGroupProps) {
	return (
		<div
			style={{
				display: "flex",
				gap: `${gap}px`,
				flexDirection: layout === "vertical" ? "column" : "row",
				marginTop: "24px",
				justifyContent: layout === "vertical" ? "stretch" : "flex-end",
			}}>
			{buttons.map((btn, idx) => (
				<button
					key={idx}
					onClick={btn.onClick}
					disabled={btn.disabled || btn.loading}
					style={{
						padding: "12px 24px",
						fontSize: "14px",
						fontWeight: "600",
						borderRadius: "6px",
						border: "none",
						cursor: btn.disabled ? "not-allowed" : "pointer",
						transition: "all 0.2s ease",
						minHeight: "44px", // Mobile touch target
						flex: layout === "vertical" ? "1" : "auto",
						// Primary button
						background: btn.secondary ? "#f0f0f0" : "#0066cc",
						color: btn.secondary ? "#333" : "#fff",
						opacity: btn.disabled ? 0.6 : 1,
					}}
					onMouseEnter={(e) => {
						if (!btn.disabled) {
							const target = e.currentTarget;
							if (btn.secondary) {
								target.style.background = "#e0e0e0";
							} else {
								target.style.background = "#0052a3";
							}
						}
					}}
					onMouseLeave={(e) => {
						const target = e.currentTarget;
						target.style.background = btn.secondary ? "#f0f0f0" : "#0066cc";
					}}>
					{btn.loading ? "Loading..." : btn.label}
				</button>
			))}
		</div>
	);
}

export default ButtonGroup;
