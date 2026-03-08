// ==================== TOAST NOTIFICATION COMPONENT ====================
// Component untuk menampilkan toast notifications
// Digunakan untuk feedback user (success, error, warning, info)
//
// TUJUAN:
// - Non-blocking notifications (tidak modal)
// - Auto-dismiss setelah beberapa detik
// - Support multiple toasts
// - Accessible dengan screen readers
//
// USAGE:
// const { showToast } = useToast();
// showToast("Success!", "success", 3000);

"use client";

import React, { useState, useCallback, useEffect } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
	id: string;
	message: string;
	type: ToastType;
	duration?: number;
}

// Context untuk global toast management
export const ToastContext = React.createContext<{
	showToast: (message: string, type?: ToastType, duration?: number) => void;
} | null>(null);

// Hook untuk menggunakan toast
export const useToast = () => {
	const context = React.useContext(ToastContext);
	if (!context) {
		throw new Error("useToast harus digunakan dalam ToastProvider");
	}
	return context;
};

// Provider component
export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const showToast = useCallback(
		(message: string, type: ToastType = "info", duration: number = 3000) => {
			const id = `toast-${Date.now()}-${Math.random()}`;
			const newToast: Toast = { id, message, type, duration };

			setToasts((prev) => [...prev, newToast]);

			// Auto-remove setelah duration
			if (duration > 0) {
				const timer = setTimeout(() => {
					setToasts((prev) => prev.filter((t) => t.id !== id));
				}, duration);

				return () => clearTimeout(timer);
			}
		},
		[]
	);

	const removeToast = useCallback((id: string) => {
		setToasts((prev) => prev.filter((t) => t.id !== id));
	}, []);

	return (
		<ToastContext.Provider value={{ showToast }}>
			{children}
			<ToastContainer toasts={toasts} onRemove={removeToast} />
		</ToastContext.Provider>
	);
}

// Toast Container (menampilkan semua toasts)
function ToastContainer({
	toasts,
	onRemove,
}: {
	toasts: Toast[];
	onRemove: (id: string) => void;
}) {
	return (
		<div
			style={{
				position: "fixed",
				bottom: "20px",
				right: "20px",
				zIndex: 9999,
				pointerEvents: "none",
			}}>
			{toasts.map((toast) => (
				<ToastItem
					key={toast.id}
					toast={toast}
					onClose={() => onRemove(toast.id)}
				/>
			))}
		</div>
	);
}

// Individual Toast Item
function ToastItem({
	toast,
	onClose,
}: {
	toast: Toast;
	onClose: () => void;
}) {
	const [isExiting, setIsExiting] = useState(false);

	useEffect(() => {
		if (toast.duration === 0) return;

		const timer = setTimeout(() => {
			setIsExiting(true);
			setTimeout(onClose, 300); // Wait for animation
		}, toast.duration || 3000);

		return () => clearTimeout(timer);
	}, [toast.duration, onClose]);

	const getIcon = (type: ToastType) => {
		switch (type) {
			case "success":
				return (
					<svg
						className="w-5 h-5"
						fill="currentColor"
						viewBox="0 0 20 20">
						<path
							fillRule="evenodd"
							d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
							clipRule="evenodd"
						/>
					</svg>
				);
			case "error":
				return (
					<svg
						className="w-5 h-5"
						fill="currentColor"
						viewBox="0 0 20 20">
						<path
							fillRule="evenodd"
							d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
							clipRule="evenodd"
						/>
					</svg>
				);
			case "warning":
				return (
					<svg
						className="w-5 h-5"
						fill="currentColor"
						viewBox="0 0 20 20">
						<path
							fillRule="evenodd"
							d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
							clipRule="evenodd"
						/>
					</svg>
				);
			default:
				return (
					<svg
						className="w-5 h-5"
						fill="currentColor"
						viewBox="0 0 20 20">
						<path
							fillRule="evenodd"
							d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0zm6 0a1 1 0 11-2 0 1 1 0 012 0zm-6 4a1 1 0 100 2h6a1 1 0 100-2H7z"
							clipRule="evenodd"
						/>
					</svg>
				);
		}
	};

	const getStyles = () => {
		const baseStyle = {
			display: "flex",
			alignItems: "center",
			gap: "12px",
			padding: "12px 16px",
			borderRadius: "8px",
			marginTop: "8px",
			minWidth: "300px",
			boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
			pointerEvents: "auto" as const,
			animation: isExiting
				? "slideOut 0.3s ease-out forwards"
				: "slideIn 0.3s ease-out",
			fontFamily: "inherit",
		};

		const typeStyles = {
			success: {
				backgroundColor: "#d4edda",
				color: "#155724",
				borderLeft: "4px solid #28a745",
			},
			error: {
				backgroundColor: "#f8d7da",
				color: "#721c24",
				borderLeft: "4px solid #dc3545",
			},
			warning: {
				backgroundColor: "#fff3cd",
				color: "#856404",
				borderLeft: "4px solid #ffc107",
			},
			info: {
				backgroundColor: "#d1ecf1",
				color: "#0c5460",
				borderLeft: "4px solid #17a2b8",
			},
		};

		return { ...baseStyle, ...typeStyles[toast.type] };
	};

	return (
		<>
			<style>{`
				@keyframes slideIn {
					from {
						transform: translateX(400px);
						opacity: 0;
					}
					to {
						transform: translateX(0);
						opacity: 1;
					}
				}
				@keyframes slideOut {
					from {
						transform: translateX(0);
						opacity: 1;
					}
					to {
						transform: translateX(400px);
						opacity: 0;
					}
				}
			`}</style>
			<div
				style={getStyles()}
				role="status"
				aria-live="polite"
				aria-atomic="true">
				<div style={{ flexShrink: 0, display: "flex" }}>
					{getIcon(toast.type)}
				</div>
				<div style={{ flex: 1, fontSize: "14px", fontWeight: "500" }}>
					{toast.message}
				</div>
				<button
					onClick={onClose}
					style={{
						background: "none",
						border: "none",
						cursor: "pointer",
						padding: "4px",
						display: "flex",
						color: "inherit",
						opacity: 0.7,
						transition: "opacity 0.2s",
					}}
					onMouseEnter={(e) => {
						(e.target as HTMLButtonElement).style.opacity = "1";
					}}
					onMouseLeave={(e) => {
						(e.target as HTMLButtonElement).style.opacity = "0.7";
					}}
					aria-label="Tutup notifikasi">
					<svg
						className="w-4 h-4"
						fill="currentColor"
						viewBox="0 0 20 20">
						<path
							fillRule="evenodd"
							d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
							clipRule="evenodd"
						/>
					</svg>
				</button>
			</div>
		</>
	);
}
