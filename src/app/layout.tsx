import type { Metadata } from "next";
import "./globals.css";
import { CVProvider } from "@/context/CVContext";

export const metadata: Metadata = {
	title: "Buat CV Profesional Gratis - buatcvgratis.com",
	description:
		"Bikin CV ATS-friendly dalam hitungan menit. Tanpa login. Tanpa ribet. 100% Gratis untuk semua pengguna.",
	keywords: ["CV", "resume", "pembuat CV", "CV gratis", "ATS friendly"],
	openGraph: {
		title: "Buat CV Profesional Gratis - buatcvgratis.com",
		description: "Bikin CV ATS-friendly dalam hitungan menit. Tanpa login.",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='id'>
			<body
				className='antialiased bg-white text-gray-900'
				suppressHydrationWarning>
				<CVProvider>{children}</CVProvider>
			</body>
		</html>
	);
}
