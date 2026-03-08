// ==================== PROGRESS BAR COMPONENT ====================
// Component untuk display progress visual dan step info
// Menampilkan: "Langkah X dari 5" + visual progress bar
//
// TUJUAN:
// - Show clear progress indication
// - Help user understand where they are in the flow
// - Provide visual feedback for each step
//
// USAGE:
// <ProgressBar
//   currentStep={1}
//   totalSteps={5}
//   stepTitle="Data Diri"
// />

"use client";

import React from "react";

interface ProgressBarProps {
	currentStep: number; // 1-5
	totalSteps?: number; // default 5
	stepTitle?: string; // optional: "Data Diri", "Pendidikan", etc
	showPercentage?: boolean; // show "20%"
	isLastStep?: boolean; // add special message for last step
}

export function ProgressBar({
	currentStep,
	totalSteps = 5,
	stepTitle,
	showPercentage = false,
	isLastStep = false,
}: ProgressBarProps) {
	const percentage = (currentStep / totalSteps) * 100;

	return (
		<div style={{ marginBottom: "24px" }}>
			{/* Step Text */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					marginBottom: "8px",
				}}>
				<div>
					<p
						style={{
							margin: "0 0 4px 0",
							fontSize: "14px",
							fontWeight: "600",
							color: "#333",
						}}>
						Langkah {currentStep} dari {totalSteps}
					</p>
					{stepTitle && (
						<p
							style={{
								margin: "0",
								fontSize: "12px",
								color: "#666",
							}}>
							{stepTitle}
						</p>
					)}
				</div>
				{showPercentage && (
					<span
						style={{
							fontSize: "12px",
							fontWeight: "600",
							color: "#0066cc",
						}}>
						{Math.round(percentage)}%
					</span>
				)}
			</div>

			{/* Progress Bar */}
			<div
				style={{
					width: "100%",
					height: "6px",
					background: "#e0e0e0",
					borderRadius: "3px",
					overflow: "hidden",
					marginBottom: "12px",
				}}>
				<div
					style={{
						width: `${percentage}%`,
						height: "100%",
						background: "#0066cc",
						transition: "width 0.3s ease",
					}}
				/>
			</div>

			{/* Dots */}
			<div
				style={{
					display: "flex",
					gap: "8px",
					justifyContent: "flex-start",
					marginBottom: "12px",
				}}>
				{Array.from({ length: totalSteps }).map((_, i) => (
					<div
						key={i}
						style={{
							width: "8px",
							height: "8px",
							borderRadius: "50%",
							background: i + 1 <= currentStep ? "#0066cc" : "#e0e0e0",
							transition: "background 0.2s ease",
						}}
					/>
				))}
			</div>

			{/* Last Step Message */}
			{isLastStep && (
				<div
					style={{
						background: "#f0f8ff",
						border: "1px solid #d0e8ff",
						borderRadius: "6px",
						padding: "12px",
						marginTop: "12px",
					}}>
					<p
						style={{
							margin: "0",
							fontSize: "13px",
							color: "#0052a3",
							fontWeight: "500",
						}}>
						✅ Sedikit lagi! Setelah ini kamu bisa download CV.
					</p>
				</div>
			)}
		</div>
	);
}

export default ProgressBar;
