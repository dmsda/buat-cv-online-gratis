import puppeteer from "puppeteer";
import { generateCVHtml } from "@/lib/cv/cvTemplate";

// ==================== TYPE DEFINITIONS ====================
// Struktur data CV yang diterima dari client

interface CVData {
	basics: {
		fullName: string;
		email: string;
		phone: string;
		city: string;
		linkedin?: string;
		summary?: string;
	};
	education: Array<{
		id: string;
		school: string;
		major: string;
		yearStart: string;
		yearEnd: string;
	}>;
	experience: Array<{
		id: string;
		company: string;
		position: string;
		yearStart: string;
		yearEnd: string;
		description: string;
	}>;
	skills: string[];
	summary?: string;
	templateMode?: "ats" | "modern";
}

// ==================== HELPER FUNCTION ====================
// Helper function untuk escape filename dan prevent XSS

function escapeFilename(text: string): string {
	const map: { [key: string]: string } = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#039;",
	};
	return text.replace(/[&<>"']/g, (char) => map[char]);
}

// ==================== ROUTE HANDLER ====================
// Route handler ini langsung generate PDF dan return Response
// Menggunakan template dari cvTemplate.ts sebagai single source of truth

export async function GET(request: Request) {
	try {
		// Extract query parameter dari URL
		const url = new URL(request.url);
		const cvDataParam = url.searchParams.get("data");

		if (!cvDataParam) {
			// Return error jika data tidak ada
			return new Response(
				JSON.stringify({
					error: "Data CV tidak ditemukan",
				}),
				{
					status: 400,
					headers: {
						"Content-Type": "application/json",
						"Cache-Control": "no-cache, no-store, must-revalidate",
					},
				}
			);
		}

		// Decode dan parse CV data dari base64
		let cvData: CVData;
		try {
			const decodedData = Buffer.from(cvDataParam, "base64").toString("utf-8");
			cvData = JSON.parse(decodedData);
		} catch (error) {
			console.error("Error decoding CV data:", error);
			return new Response(
				JSON.stringify({
					error: "Data CV tidak valid",
				}),
				{
					status: 400,
					headers: {
						"Content-Type": "application/json",
						"Cache-Control": "no-cache, no-store, must-revalidate",
					},
				}
			);
		}

		// Backward compatibility: beberapa versi client menyimpan summary di root object.
		cvData = {
			...cvData,
			basics: {
				...cvData.basics,
				summary: cvData.basics?.summary ?? cvData.summary ?? "",
			},
		};

		// Validasi minimal CV data
		if (!cvData.basics || !cvData.basics.fullName) {
			return new Response(
				JSON.stringify({
					error: "Data CV tidak lengkap",
				}),
				{
					status: 400,
					headers: {
						"Content-Type": "application/json",
						"Cache-Control": "no-cache, no-store, must-revalidate",
					},
				}
			);
		}

		// Generate HTML dari CV data menggunakan template
		const htmlContent = generateCVHtml(cvData);

		// Launch Puppeteer browser (headless)
		// CATATAN: Dalam produksi, gunakan browser pool untuk performa lebih baik
		const browser = await puppeteer.launch({
			headless: true,
			args: [
				"--no-sandbox",
				"--disable-setuid-sandbox",
				"--disable-gpu",
				"--disable-dev-shm-usage",
			],
		});

		let pdfBuffer: Uint8Array;

		try {
			const page = await browser.newPage();

			// Set viewport untuk A4 paper size
			await page.setViewport({
				width: 794, // 8.5 inches @ 96 DPI
				height: 1123, // 11 inches @ 96 DPI
				deviceScaleFactor: 1,
			});

			// Inject HTML content
			await page.setContent(htmlContent, {
				waitUntil: "networkidle0",
			});

			// Generate PDF dengan A4 size
			const pdf = await page.pdf({
				format: "A4",
				margin: {
					top: "20mm",
					right: "20mm",
					bottom: "20mm",
					left: "20mm",
				},
				printBackground: true,
				displayHeaderFooter: false,
			});

			pdfBuffer = pdf;
			await page.close();
		} finally {
			await browser.close();
		}

		// Return PDF response dengan header yang tepat
		return new Response(Buffer.from(pdfBuffer), {
			status: 200,
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": `attachment; filename="${escapeFilename(
					cvData.basics.fullName
				).replace(/[^a-zA-Z0-9\s]/g, "")}_CV.pdf"`,
				"Cache-Control": "no-cache, no-store, must-revalidate",
				Pragma: "no-cache",
				Expires: "0",
				"X-Content-Type-Options": "nosniff",
			},
		});
	} catch (error) {
		console.error("Error generating PDF:", error);

		// Return error response
		return new Response(
			JSON.stringify({
				error: "Gagal membuat PDF. Silahkan coba lagi.",
				message: error instanceof Error ? error.message : "Unknown error",
			}),
			{
				status: 500,
				headers: {
					"Content-Type": "application/json",
					"Cache-Control": "no-cache, no-store, must-revalidate",
				},
			}
		);
	}
}
