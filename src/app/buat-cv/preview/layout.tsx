import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Preview CV | Buat CV Gratis",
	robots: {
		index: false,
		follow: false,
	},
};

export default function PreviewLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <>{children}</>;
}
