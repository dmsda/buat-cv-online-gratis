import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/buat-cv/preview", "/buat-cv/download", "/private"],
		},
		sitemap: "https://buatcvgratis.com/sitemap.xml",
	};
}
