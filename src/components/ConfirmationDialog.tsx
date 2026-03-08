// ==================== CONFIRMATION DIALOG COMPONENT ====================
// Component untuk confirmation dialogs sebelum action berbahaya
// (delete, reset, discard changes, etc)
//
// TUJUAN:
// - Prevent accidental destructive actions
// - Clear explanation of consequences
// - Easy undo option
// - Accessible modal dialog
//
// USAGE:
// const [showConfirm, setShowConfirm] = useState(false);
// <ConfirmationDialog
//   isOpen={showConfirm}
//   title="Hapus Skill?"
//   description="Skill akan dihapus dari daftar Anda."
//   confirmText="Ya, Hapus"
//   cancelText="Batal"
//   isDangerous={true}
//   onConfirm={() => { deleteSkill(); setShowConfirm(false); }}
//   onCancel={() => setShowConfirm(false)}
// />

"use client";

import React, { useEffect } from "react";

interface ConfirmationDialogProps {
	isOpen: boolean;
	title: string;
	description?: string;
	confirmText?: string;
	cancelText?: string;
	isDangerous?: boolean; // Red styling untuk dangerous actions
	isLoading?: boolean; // Disable button saat loading
	onConfirm: () => void | Promise<void>;
	onCancel: () => void;
}

export function ConfirmationDialog({
	isOpen,
	title,
	description,
	confirmText = "Confirm",
	cancelText = "Cancel",
	isDangerous = false,
	isLoading = false,
	onConfirm,
	onCancel,
}: ConfirmationDialogProps) {
	// Handle Escape key
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape" && isOpen) {
				onCancel();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "hidden";
		}

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "";
		};
	}, [isOpen, onCancel]);

	if (!isOpen) return null;

	return (
		<>
			{/* Overlay */}
			<div
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					backgroundColor: "rgba(0, 0, 0, 0.5)",
					zIndex: 9998,
					animation: "fadeIn 0.2s ease-out",
				}}
				onClick={onCancel}
				role="presentation"
			/>

			{/* Dialog */}
			<div
				style={{
					position: "fixed",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					zIndex: 9999,
					maxWidth: "90%",
					width: "400px",
					animation: "slideUp 0.3s ease-out",
				}}
				role="alertdialog"
				aria-labelledby="dialog-title"
				aria-describedby="dialog-description"
				aria-modal="true">
				{/* Card */}
				<div
					style={{
						backgroundColor: "#fff",
						borderRadius: "12px",
						boxShadow: "0 20px 25px rgba(0, 0, 0, 0.15)",
						padding: "24px",
						fontFamily: "inherit",
					}}>
					{/* Title */}
					<h2
						id="dialog-title"
						style={{
							fontSize: "18px",
							fontWeight: "700",
							color: isDangerous ? "#dc3545" : "#333",
							margin: "0 0 12px 0",
							lineHeight: "1.4",
						}}>
						{title}
					</h2>

					{/* Description */}
					{description && (
						<p
							id="dialog-description"
							style={{
								fontSize: "14px",
								color: "#666",
								margin: "0 0 24px 0",
								lineHeight: "1.5",
							}}>
							{description}
						</p>
					)}

					{/* Buttons */}
					<div
						style={{
							display: "flex",
							gap: "12px",
							justifyContent: "flex-end",
						}}>
						{/* Cancel Button */}
						<button
							onClick={onCancel}
							disabled={isLoading}
							style={{
								padding: "10px 20px",
								fontSize: "14px",
								fontWeight: "600",
								border: "1px solid #ddd",
								borderRadius: "6px",
								backgroundColor: "#f8f9fa",
								color: "#333",
								cursor: isLoading ? "not-allowed" : "pointer",
								transition: "all 0.2s ease",
								opacity: isLoading ? 0.6 : 1,
								minWidth: "80px",
							}}
							onMouseEnter={(e) => {
								if (!isLoading) {
									(e.target as HTMLButtonElement).style.backgroundColor =
										"#e9ecef";
									(e.target as HTMLButtonElement).style.borderColor = "#adb5bd";
								}
							}}
							onMouseLeave={(e) => {
								if (!isLoading) {
									(e.target as HTMLButtonElement).style.backgroundColor =
										"#f8f9fa";
									(e.target as HTMLButtonElement).style.borderColor = "#ddd";
								}
							}}>
							{cancelText}
						</button>

						{/* Confirm Button */}
						<button
							onClick={onConfirm}
							disabled={isLoading}
							style={{
								padding: "10px 20px",
								fontSize: "14px",
								fontWeight: "600",
								border: "none",
								borderRadius: "6px",
								backgroundColor: isDangerous ? "#dc3545" : "#007bff",
								color: "#fff",
								cursor: isLoading ? "not-allowed" : "pointer",
								transition: "all 0.2s ease",
								opacity: isLoading ? 0.7 : 1,
								minWidth: "80px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								gap: "8px",
							}}
							onMouseEnter={(e) => {
								if (!isLoading) {
									(e.target as HTMLButtonElement).style.backgroundColor =
										isDangerous ? "#c82333" : "#0056b3";
									(e.target as HTMLButtonElement).style.transform = "scale(1.02)";
								}
							}}
							onMouseLeave={(e) => {
								if (!isLoading) {
									(e.target as HTMLButtonElement).style.backgroundColor =
										isDangerous ? "#dc3545" : "#007bff";
									(e.target as HTMLButtonElement).style.transform = "scale(1)";
								}
							}}>
							{isLoading ? (
								<>
									<span
										style={{
											display: "inline-block",
											width: "12px",
											height: "12px",
											border: "2px solid #fff",
											borderTopColor: "transparent",
											borderRadius: "50%",
											animation: "spin 0.6s linear infinite",
										}}
									/>
									Memproses...
								</>
							) : (
								confirmText
							)}
						</button>
					</div>
				</div>
			</div>

			<style>{`
				@keyframes fadeIn {
					from {
						opacity: 0;
					}
					to {
						opacity: 1;
					}
				}
				@keyframes slideUp {
					from {
						transform: translate(-50%, -40%);
						opacity: 0;
					}
					to {
						transform: translate(-50%, -50%);
						opacity: 1;
					}
				}
				@keyframes spin {
					from {
						transform: rotate(0deg);
					}
					to {
						transform: rotate(360deg);
					}
				}
			`}</style>
		</>
	);
}

export default ConfirmationDialog;
