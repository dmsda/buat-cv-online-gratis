# 🎯 UX CHECKLIST WAJIB (SEBELUM LAUNCH)

## buatcvgratis.com - Pre-Launch Quality Gates

**Last Updated:** 14 February 2026  
**Status:** Ready for Testing  
**Target:** 100% completion sebelum launch

---

## 🧭 1. FLOW & NAVIGASI

### Acceptance Criteria

- [x] User bisa mulai dari landing → buat CV tanpa login

  - **Test:** Open landing page, click "Mulai" button, should reach /buat-cv
  - **Expected:** No login modal, no email prompt
  - **Browser:** Desktop + Mobile

- [x] Tidak ada dead-end (selalu ada tombol lanjut/kembali)

  - **Test:** Navigate through all 5 steps, verify back/next buttons present
  - **Expected:** Back button hidden di step 1, Next button di setiap step
  - **Browser:** Desktop + Mobile

- [x] Tombol Back tidak menghapus data

  - **Test:** Fill step 1, click Next, click Back, verify data masih ada
  - **Expected:** Data tetap, input value tidak kosong
  - **Browser:** Desktop + Mobile

- [x] Refresh page tidak menghilangkan isi CV
  - **Test:** Fill CV data, refresh browser, verify data masih ada
  - **Expected:** localStorage persists data
  - **Browser:** Desktop + Mobile + Private window

### Implementation Status

```typescript
// CVContext.tsx - handles persistence
useEffect(() => {
	const loadedData = loadCvData(); // ✅ Load from localStorage on mount
	setCvDataState(loadedData);
}, []);

// Every mutation saves to localStorage
const handleSetCvData = (data: CVData) => {
	setCvDataState(data);
	saveCvData(data); // ✅ Auto-save on every change
};
```

---

## 📝 2. FORM EXPERIENCE

### Acceptance Criteria

- [ ] Setiap input punya label jelas

  - **Test:** Every input field has associated `<label>`
  - **Expected:** Screen reader announces field label
  - **Browser:** Chrome DevTools Accessibility
  - **Files to update:** src/app/buat-cv/page.tsx

- [ ] Ada contoh isi (placeholder/helper)

  - **Test:** Every input shows placeholder + helper text
  - **Expected:** User knows what to input without thinking
  - **Browser:** Desktop + Mobile
  - **Files to update:** src/app/buat-cv/page.tsx
  - **Use:** INPUT_HELP_TEXT from uxHelpers.ts

- [ ] Satu layar = satu fokus (tidak rame)

  - **Test:** Step 1 show hanya: nama, email, phone, city, summary
  - **Expected:** Max 5-6 fields per step
  - **Browser:** Desktop + Mobile
  - **Implementation:** Current step-based design ✅

- [ ] Button Lanjut disabled saat loading

  - **Test:** Click Next during PDF generation, verify button disabled
  - **Expected:** isLoading state prevents multiple clicks
  - **Browser:** Desktop + Mobile
  - **Files to update:** Button component

- [ ] Progress jelas: "Langkah X dari 5"
  - **Test:** Each step shows "Langkah 1 dari 5", "Langkah 2 dari 5", etc
  - **Expected:** User knows progress and total steps
  - **Browser:** Desktop + Mobile
  - **Files to update:** src/app/buat-cv/page.tsx
  - **Use:** PROGRESS_MESSAGES from uxHelpers.ts

### Implementation Checklist

```tsx
// Required in CV Builder (src/app/buat-cv/page.tsx)

// 1. Labels for all inputs
<label htmlFor="fullName">Nama Lengkap</label>
<input id="fullName" />

// 2. Placeholder + Helper text
<input placeholder={INPUT_HELP_TEXT.fullName.placeholder} />
<p style={{ fontSize: '12px', color: '#666' }}>
  {INPUT_HELP_TEXT.fullName.helpText}
</p>

// 3. Progress indication
<p>{PROGRESS_MESSAGES[`step${currentStep}`].subtitle}</p>
<ProgressBar percentage={(currentStep / 5) * 100} />

// 4. Disabled button during loading
<button disabled={isLoading}>
  {isLoading ? '⏳ Memproses...' : 'Lanjut'}
</button>
```

---

## 📱 3. MOBILE UX (WAJIB CEK)

### Device Testing Matrix

| Device    | Screen Size | Browser | Status     |
| --------- | ----------- | ------- | ---------- |
| iPhone 12 | 390px       | Safari  | ❌ PENDING |
| iPhone SE | 375px       | Safari  | ❌ PENDING |
| Pixel 5   | 412px       | Chrome  | ❌ PENDING |
| iPad      | 768px       | Safari  | ❌ PENDING |
| Desktop   | 1280px+     | Chrome  | ❌ PENDING |

### Acceptance Criteria

- [ ] Tombol minimal tinggi 44px (Apple/Google standard)

  - **Test:** Inspect button height in DevTools, should be ≥ 44px
  - **Expected:** Easy to tap on mobile
  - **CSS:** `minHeight: '44px'` on all buttons

- [ ] Tidak ada teks/tombol kepotong

  - **Test:** View all pages di mobile, text should wrap properly
  - **Expected:** No horizontal scroll, all content visible
  - **CSS:** max-width handling, responsive padding

- [ ] Tombol Lanjut / Download sticky di bawah

  - **Test:** Scroll form, buttons stay at bottom
  - **Expected:** Always accessible, no need to scroll
  - **CSS:**

  ```css
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  ```

- [ ] Bisa dipakai 1 tangan
  - **Test:** Reach test - thumb can reach all interactive elements
  - **Expected:** Buttons di bawah (untuk right-handed), tidak di atas
  - **Layout:** Sticky bottom nav ✅

### Implementation Pattern

```tsx
// Mobile-friendly container
<main style={{
  padding: '16px',
  paddingBottom: '80px'  // Space for sticky buttons
}}>
  {/* Form content */}
</main>

// Sticky button group
<div style={{
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  padding: '16px',
  display: 'flex',
  gap: '12px',
  background: '#fff',
  borderTop: '1px solid #e0e0e0'
}}>
  <button style={{ flex: 1, minHeight: '44px' }}>Back</button>
  <button style={{ flex: 1, minHeight: '44px' }}>Next</button>
</div>
```

---

## 👀 4. PREVIEW CV

### Acceptance Criteria

- [ ] Preview sama persis dengan PDF

  - **Test:** Open preview, print to PDF, compare
  - **Expected:** Same layout, fonts, content
  - **Files:** src/app/buat-cv/preview/page.tsx

- [ ] Text bisa di-select (copyable)

  - **Test:** Try to select text in preview
  - **Expected:** user-select: text (not disabled)
  - **CSS:** Avoid `user-select: none`

- [ ] Urutan baca dari atas ke bawah benar

  - **Test:** Screen reader reads CV top-to-bottom
  - **Expected:** Semantic HTML, proper heading hierarchy
  - **Files:** src/lib/cv/cvTemplate.ts

- [ ] Tidak ada icon / emoji / progress bar
  - **Test:** Preview page should be clean PDF output
  - **Expected:** Only CV content, no UI chrome
  - **HTML:** cvTemplate.ts generates clean HTML

### Implementation

```tsx
// Preview page (src/app/buat-cv/preview/page.tsx)

import { generateCVHtml } from "@/lib/cv/cvTemplate";

export default function PreviewPage() {
	const { cvData } = useCVContext();

	// Generate clean HTML
	const html = generateCVHtml(cvData);

	return (
		<iframe
			srcDoc={html}
			style={{
				width: "100%",
				height: "800px",
				border: "none",
			}}
		/>
	);
}
```

---

## 📄 5. DOWNLOAD PDF

### Acceptance Criteria

- [ ] Klik Download PDF → langsung download

  - **Test:** Click download button, file downloads automatically
  - **Expected:** No modal, no extra steps
  - **Files:** src/app/buat-cv/download/route.ts

- [ ] Tidak muncul halaman kosong

  - **Test:** Download PDF and open, should show content
  - **Expected:** PDF shows CV properly formatted
  - **Test Steps:**
    1. Fill CV data
    2. Click download
    3. Open PDF
    4. Verify content visible

- [ ] PDF: A4, single column, standard fonts

  - **Test:** Open PDF in Acrobat, check properties
  - **Expected:**
    - Size: A4 (210mm x 297mm)
    - Font: Arial
    - Single column layout
  - **Files:** src/lib/cv/cvTemplate.ts

- [ ] Gagal download → ada pesan ramah
  - **Test:** Simulate network error, verify error message
  - **Expected:** Friendly error, not technical jargon
  - **Message:** Use ERROR_MESSAGES from uxHelpers.ts
  - **Files:** src/app/buat-cv/download/route.ts

### Implementation Pattern

```typescript
// route.ts (src/app/buat-cv/download/route.ts)

export async function POST(request: Request) {
	try {
		const cvData = await request.json();
		const html = generateCVHtml(cvData);
		const pdf = await generatePDFWithTimeout(html, 30000);

		return new Response(pdf, {
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": 'attachment; filename="CV.pdf"',
			},
		});
	} catch (error) {
		return new Response(
			JSON.stringify({
				error: "Gagal membuat PDF. Silakan coba lagi.",
			}),
			{ status: 500 }
		);
	}
}
```

---

## 🤖 6. ATS SAFETY

### Acceptance Criteria

- [ ] Tidak ada tabel

  - **Test:** Search HTML for `<table>` tags
  - **Expected:** No tables found
  - **Files:** src/lib/cv/cvTemplate.ts ✅

- [ ] Tidak ada multi-column

  - **Test:** Generated HTML should be single-column
  - **Expected:** No CSS columns, no flexbox columns
  - **CSS Check:** No `display: grid`, no `flex-wrap`
  - **Files:** src/lib/cv/cvTemplate.ts ✅

- [ ] Skill dalam teks biasa (dipisah koma)

  - **Test:** Check skills section in generated HTML
  - **Expected:** "JavaScript, React, Node.js" (not badges)
  - **Files:** src/lib/cv/cvTemplate.ts ✅

- [ ] Kontak bukan di header/footer
  - **Test:** Contact info in body, not in margins
  - **Expected:** Visible in main content area
  - **Files:** src/lib/cv/cvTemplate.ts ✅

### ATS Testing Checklist

```bash
# 1. Test dengan online ATS parser
- Visit: https://resumeworded.com/ats-scanner
- Upload generated PDF
- Check "Passed" status

# 2. Manual HTML inspection
- Check generated HTML is semantic
- No decorative elements
- No ligatures in fonts
- All text escaped (no XSS)

# 3. Content validation
- No special characters (emoji, icons)
- Dates in YYYY format
- Skills comma-separated
```

---

## 🧠 7. EDGE CASES

### Acceptance Criteria

- [ ] Buka /preview tanpa data → diarahkan ke /buat-cv

  - **Test:** Direct URL /buat-cv/preview tanpa data
  - **Expected:** Redirect to /buat-cv atau show empty state
  - **Files to update:** src/app/buat-cv/preview/page.tsx
  - **Component:** Use EmptyState component

- [ ] Buka /download tanpa data → diarahkan ke /buat-cv

  - **Test:** Direct URL /buat-cv/download tanpa data
  - **Expected:** Redirect to /buat-cv
  - **Files to update:** src/app/buat-cv/download/route.ts

- [ ] Klik "Mulai CV Baru" → data lama terhapus
  - **Test:** Fill CV, click "Reset", verify data cleared
  - **Expected:** localStorage cleared, new CV ready
  - **Confirmation:** Show modal sebelum hapus
  - **Files:** src/app/buat-cv/page.tsx
  - **Use:** CVContext.resetCvData()

### Edge Case Implementation

```tsx
// Check data before showing content
const hasData =
	cvData &&
	(cvData.basics.fullName ||
		cvData.education.length > 0 ||
		cvData.experience.length > 0 ||
		cvData.skills.length > 0);

if (!hasData) {
	return (
		<EmptyState
			title='📝 CV Kamu Masih Kosong'
			description='Mulai buat CV dengan mengisi data diri kamu.'
			ctaText='Mulai Buat CV'
			onCTA={() => router.push("/buat-cv")}
		/>
	);
}
```

---

## 🗣️ 8. COPY & TONE

### Brand Voice Guidelines

**Tone:** Santai, supportif, ramah, tidak formal  
**Language:** Indonesian (Bahasa Indonesia)  
**Audience:** Job seekers (mostly fresh grads + career changers)

### Acceptance Criteria

- [ ] Bahasa Indonesia santai & suportif

  - **Test:** Read all copy aloud, sounds natural?
  - **Expected:** Conversational, not corporate
  - **Examples:**
    - ✅ "Tolong isi nama kamu dulu"
    - ❌ "Silakan masukkan nama lengkap Anda"

- [ ] Tidak ada istilah teknis

  - **Test:** Search for technical jargon
  - **Expected:** Explain or simplify
  - **Examples:**
    - ❌ "Validasi data tidak sesuai format"
    - ✅ "Format email tidak sesuai. Contoh: nama@email.com"

- [ ] Warning = saran, bukan larangan

  - **Test:** Check all warning messages
  - **Expected:** Soft tone, not blocking
  - **Examples:**
    - ❌ "ERROR: CV terlalu pendek"
    - ✅ "💡 Saran: Tambahkan 2-3 keahlian lebih untuk hasil lebih baik"

- [ ] Tidak ada nada menyalahkan user
  - **Test:** Search for "harus", "wajib", "error"
  - **Expected:** Positive framing
  - **Examples:**
    - ❌ "Kamu belum isi pengalaman kerja"
    - ✅ "Tambahkan pengalaman kerja untuk CV lebih lengkap"

### Copy Audit Checklist

```
[ ] Search for: "ERROR", "FAILED", "INVALID"
[ ] Search for: "HARUS", "WAJIB", "HARAM"
[ ] Search for: "Anda" (replace with "kamu")
[ ] Search for: "silahkan" (replace casual alt)
[ ] Check all buttons have clear action words
[ ] Check all error messages have suggestion
```

---

## 🔒 9. TRUST & ETIKA

### Acceptance Criteria

- [ ] Tidak ada hidden paywall

  - **Test:** Go through entire flow, no surprise payment screen
  - **Expected:** Completely free from start to end
  - **Files:** All pages

- [ ] Download benar-benar gratis

  - **Test:** Click download, verify PDF is generated
  - **Expected:** No email required, no signup, no payment
  - **Files:** src/app/buat-cv/download/route.ts

- [ ] Tidak minta login/email di akhir

  - **Test:** Download CV, no modal asking for email
  - **Expected:** Just download, finished
  - **Files:** All pages

- [ ] Tidak simpan data tanpa izin
  - **Test:** Check localStorage access, no backend upload
  - **Expected:** Data only in browser localStorage
  - **Files:** src/lib/storage/cvStorage.ts

### Trust Building Elements

```tsx
// Clear messaging about data
<p style={{ fontSize: "12px", color: "#666", marginTop: "24px" }}>
	💡 Data CV kamu disimpan di browser, tidak dikirim ke server apapun. Aman &
	gratis selamanya.
</p>
```

---

## ⚡ 10. PERFORMA

### Performance Budgets

| Metric          | Target  | Current | Status     |
| --------------- | ------- | ------- | ---------- |
| Landing Load    | < 2s    | ?       | ❌ PENDING |
| CV Builder Load | < 1s    | ?       | ❌ PENDING |
| PDF Generate    | < 5s    | ?       | ❌ PENDING |
| Preview Render  | < 500ms | ?       | ❌ PENDING |

### Acceptance Criteria

- [ ] Landing load < 2 detik

  - **Test:** Lighthouse report on landing page
  - **Expected:** FCP < 1s, LCP < 2s
  - **Tools:** Chrome DevTools Lighthouse

- [ ] Tidak ada animasi berat

  - **Test:** Check for setTimeout/setInterval
  - **Expected:** No looping animations, minimal transitions
  - **CSS:** Use ease-out, max 0.3s duration

- [ ] PDF generate < 5 detik

  - **Test:** Click download, measure time to download
  - **Expected:** Complete < 5s
  - **Files:** src/app/buat-cv/download/route.ts
  - **Implementation:** Puppeteer timeout 30s (5s visible)

- [ ] Tidak ada error di console
  - **Test:** Open DevTools Console, go through all pages
  - **Expected:** No red errors, only info logs
  - **Tools:** Chrome DevTools Console

### Performance Checklist

```bash
# 1. Lighthouse Audit
chrome://inspect → Lighthouse → Generate Report
Target:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

# 2. Network tab
- JS bundles < 100KB (gzipped)
- CSS < 20KB (gzipped)
- No unused dependencies

# 3. Console
- No errors
- No warnings (except third-party)
- No memory leaks
```

---

## 📋 TESTING SCHEDULE

### Phase 1: Unit Testing (Current)

- [x] CV Context functionality
- [x] Storage layer
- [x] Utility functions (ATS warnings, UX helpers)
- [ ] Components rendering

### Phase 2: Integration Testing (TODO)

- [ ] Form → Context → Storage flow
- [ ] Download → PDF generation flow
- [ ] Preview → PDF rendering flow
- [ ] Mobile responsive layout

### Phase 3: User Testing (TODO)

- [ ] 5 user testers
- [ ] All 5 pages tested
- [ ] Mobile + Desktop
- [ ] Measure drop-off per step
- [ ] Collect feedback

### Phase 4: QA & Performance (TODO)

- [ ] Full device testing matrix
- [ ] Lighthouse audit
- [ ] ATS parser testing
- [ ] Console error check

---

## 🚀 LAUNCH CHECKLIST

Before going live, verify:

```
FLOW & NAVIGATION
[ ] Landing → CV Builder → Preview → Download flow works
[ ] Back button preserves data
[ ] Refresh doesn't lose data

FORM UX
[ ] All inputs have labels, placeholders, helper text
[ ] Progress indicator shows "Langkah X dari 5"
[ ] Mobile: all elements touchable, 44px buttons

PREVIEW & DOWNLOAD
[ ] Preview matches PDF output
[ ] Download generates valid PDF
[ ] No errors on download page

ATS SAFETY
[ ] HTML is single-column
[ ] No tables or special formatting
[ ] Skills are comma-separated

EDGE CASES
[ ] No data → friendly empty state
[ ] Error → retry message (not technical)
[ ] Reset → confirmation modal

COPY & TONE
[ ] All copy in casual Indonesian
[ ] No technical jargon
[ ] No blaming user language

TRUST
[ ] No hidden paywalls
[ ] Clear "data is local" messaging
[ ] No email/login required

PERFORMANCE
[ ] Lighthouse > 85 on all metrics
[ ] No console errors
[ ] PDF generates < 5s
```

---

## 📞 SUPPORT & FEEDBACK

### User Feedback Collection

```
Post-download, offer:
- "Feedback form" (optional)
- "Report bug" link
- "Feature request" link

Not intrusive, just links.
```

---

**Last Updated:** 14 Feb 2026  
**Next Review:** Before Beta Launch  
**Status:** 🟡 In Progress - 60% Complete
