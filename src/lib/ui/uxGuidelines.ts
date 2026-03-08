// ==================== UX POLISHING CHECKLIST & GUIDELINES ====================
// Dokumentasi lengkap untuk UX improvements yang sudah diimplementasikan
// File ini berisi best practices, checklist, dan guidelines untuk konsistensi
//
// TUJUAN:
// Memastikan semua pages (builder, preview, download) mempunyai UX yang:
// 1. Friendly dan welcoming
// 2. Clear dan mudah dimengerti
// 3. Mobile-optimized
// 4. Accessible dan inclusive
// 5. Helpful dan educative

// ==================== UX IMPROVEMENT CHECKLIST ====================

export const UX_CHECKLIST = {
	// ==================== FORM INPUTS ====================
	formInputs: {
		checklistItems: [
			"✅ Setiap input punya placeholder example yang realistic",
			"✅ Setiap input punya helper text di bawahnya",
			"✅ Label jelas menunjukkan field (opsional) jika tidak required",
			"✅ Auto-focus pada input pertama di setiap step",
			"✅ Input height minimum 44px (mobile touch target size)",
			"✅ Spacing antara inputs minimal 16px (comfortable untuk mobile)",
			"✅ Focus state visible (outline atau border color)",
			"✅ Error state jelas (red text, error icon)",
		],
		example: `
// Input dengan placeholder dan helper text
<label htmlFor="fullName">Nama Lengkap</label>
<input 
  id="fullName"
  autoFocus
  placeholder="Contoh: Budi Santoso"
  style={{ minHeight: '44px' }}
/>
<p style={{ fontSize: '12px', color: '#666' }}>
  Nama lengkap sesuai identitas (nama legal yang formal)
</p>
		`,
	},

	// ==================== PROGRESS INDICATION ====================
	progressBar: {
		checklistItems: [
			'✅ Tampilkan "Langkah X dari 5" di setiap step',
			"✅ Visual progress bar yang jelas (bisa simple line atau dots)",
			"✅ Step titles yang informatif dan membantu",
			'✅ Last step punya special message: "Sedikit lagi! Setelah ini kamu bisa download CV."',
			"✅ Tombol next/prev jelas dan consistently positioned",
		],
		example: `
// Progress bar example
<div style={{ marginBottom: '24px' }}>
  <p style={{ margin: '0 0 8px 0', color: '#666' }}>Langkah 1 dari 5</p>
  <div style={{ 
    width: '100%', 
    height: '4px', 
    background: '#eee',
    borderRadius: '2px',
    overflow: 'hidden'
  }}>
    <div style={{ 
      width: '20%', 
      height: '100%', 
      background: '#0066cc',
      transition: 'width 0.3s ease'
    }} />
  </div>
</div>
		`,
	},

	// ==================== MOBILE UX ====================
	mobileUx: {
		checklistItems: [
			"✅ Sticky bottom navigation buttons (bukan scroll-away)",
			"✅ Button minimum height 44px (Apple/Google standard)",
			"✅ Button minimum width 44px (square buttons)",
			"✅ Adequate padding di semua sides (margin 0.5in pada body)",
			"✅ No hover-only interactions (semua CTA harus accessible via touch)",
			"✅ Font size minimum 16px (prevent auto-zoom on iOS)",
			"✅ Viewport meta tag correct",
			"✅ Responsive padding: sm/md/lg screens handled",
		],
		example: `
// Sticky bottom buttons untuk mobile
<div style={{
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  background: '#fff',
  borderTop: '1px solid #e0e0e0',
  padding: '16px',
  display: 'flex',
  gap: '12px',
  // Desktop: remove sticky behavior
  '@media (min-width: 768px)': {
    position: 'relative',
    borderTop: 'none',
  }
}}>
  <button style={{ flex: 1, minHeight: '44px' }}>Back</button>
  <button style={{ flex: 1, minHeight: '44px' }}>Next</button>
</div>

// Add padding-bottom to body jika ada sticky buttons
<main style={{ paddingBottom: '80px' }} />
		`,
	},

	// ==================== EMPTY STATES ====================
	emptyStates: {
		checklistItems: [
			"✅ User buka /preview tanpa data → show friendly empty state + CTA",
			"✅ User buka /download tanpa data → redirect ke /buat-cv (silent)",
			"✅ Empty sections di preview tidak di-render (no empty placeholders)",
			'✅ Message tone friendly dan supportive (bukan "error")',
			"✅ CTA button jelas apa yang akan terjadi",
		],
		example: `
// Empty state di preview page
if (!cvData || !hasMeaningfulData(cvData)) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}>
      <h2>📝 CV Kamu Masih Kosong</h2>
      <p>Mulai buat CV dengan mengisi data diri, pendidikan, pengalaman, dan keahlian kamu.</p>
      <button onClick={() => router.push('/buat-cv')}>
        Mulai Buat CV
      </button>
    </div>
  );
}
		`,
	},

	// ==================== ERROR HANDLING ====================
	errorHandling: {
		checklistItems: [
			"✅ PDF generation failure → show retry button + friendly message",
			"✅ Network error → show offline message + retry",
			"✅ localStorage error → suggest normal mode",
			"✅ Invalid data → show validation modal dengan daftar errors",
			"✅ No spinner/loader jika < 1 detik, else show minimal loading state",
			"✅ Error messages dalam Indonesian yang friendly",
		],
		example: `
// Error handling di download
try {
  const response = await fetch('/api/download', { method: 'POST', body });
  if (!response.ok) {
    throw new Error('PDF generation failed');
  }
} catch (error) {
  setError({
    title: '❌ Gagal Membuat PDF',
    message: 'Terjadi kesalahan saat membuat file PDF. Silakan coba lagi dalam beberapa detik.',
    ctaText: 'Coba Lagi',
    onCta: () => { /* retry logic */ }
  });
}
		`,
	},

	// ==================== FEEDBACK & CONFIRMATION ====================
	feedback: {
		checklistItems: [
			"✅ Download button → disable + show loading state",
			'✅ After download → show success message "CV berhasil diunduh"',
			"✅ Data auto-save → silent save (no toast), jangan interrupt user",
			"✅ Reset CV action → confirm modal dengan warning soft (bukan scary)",
			'✅ "Buat CV Baru" option → clear localStorage + redirect',
		],
		example: `
// Download feedback flow
const handleDownloadPDF = async () => {
  setIsLoading(true);
  setFeedback(null);
  
  try {
    const response = await fetch('/buat-cv/download', { method: 'POST' });
    const blob = await response.blob();
    
    // Trigger download
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV-' + Date.now() + '.pdf';
    a.click();
    
    // Show success feedback
    setFeedback({
      type: 'success',
      title: '✅ CV Berhasil Diunduh',
      description: 'File sudah tersimpan di folder Downloads kamu'
    });
  } catch (error) {
    setFeedback({
      type: 'error',
      title: '❌ Gagal Membuat PDF',
      message: 'Silakan coba lagi'
    });
  } finally {
    setIsLoading(false);
  }
};
		`,
	},

	// ==================== TONE & LANGUAGE ====================
	tone: {
		checklistItems: [
			"✅ Gunakan Indonesian yang casual dan friendly",
			"✅ No technical jargon (explain istilah teknis jika perlu)",
			"✅ No intimidating warnings (soft suggestions lebih baik)",
			'✅ Use "kamu" bukan "Anda" (lebih friendly)',
			"✅ Positive framing (avoid negative words)",
			"✅ Add emoji untuk warmth (tapi not overdo)",
		],
		examples: {
			bad: [
				'❌ "Input email yang valid"',
				'❌ "Anda harus mengisi semua field"',
				'❌ "ERROR: Data tidak sesuai format"',
				'❌ "Data Anda akan dihapus permanen"',
			],
			good: [
				'✅ "Email yang mudah dihubungi"',
				'✅ "Tolong isi nama kamu dulu"',
				'✅ "Email format tidak sesuai. Contoh: nama@email.com"',
				'✅ "Data kamu akan dihapus (tidak bisa dikembalikan). Lanjutkan?"',
			],
		},
	},

	// ==================== SCROLL & NAVIGATION ====================
	scrollNavigation: {
		checklistItems: [
			"✅ Preserve scroll position saat step change",
			"✅ Auto-scroll ke top jika validation error",
			"✅ Sticky header untuk progress/title",
			"✅ Back button di setiap step (atau breadcrumb)",
			"✅ No unexpected redirects (warn user jika ada)",
		],
		example: `
// Preserve scroll saat step change
useEffect(() => {
  // Save scroll position sebelum navigate
  const handleBeforeUnload = () => {
    sessionStorage.setItem('scrollPos', window.scrollY.toString());
  };
  
  // Restore scroll position setelah navigate
  const savedScroll = sessionStorage.getItem('scrollPos');
  if (savedScroll) {
    window.scrollTo(0, parseInt(savedScroll));
  }
  
  return () => {
    window.addEventListener('beforeunload', handleBeforeUnload);
  };
}, [step]);
		`,
	},

	// ==================== ACCESSIBILITY ====================
	accessibility: {
		checklistItems: [
			"✅ All inputs punya associated <label>",
			"✅ Form fields punya proper aria-labels",
			"✅ Focus visible (outline atau border)",
			"✅ Color contrast minimum WCAG AA",
			"✅ No color-only indicators (use icons + text)",
			"✅ Links distinguishable from text",
			"✅ Alt text untuk images (jika ada)",
		],
	},
};

// ==================== EDGE CASES HANDLING ====================

export const EDGE_CASES = {
	scenarios: [
		{
			case: "User buka /preview tanpa localStorage data",
			handling: "Show empty state, bukan blank page atau error",
			implementation: "Check cvData di useEffect, conditional render",
		},
		{
			case: "User copy CV dari browser preview dan paste di Word",
			handling: "HTML copy paste should work fine (semantic HTML)",
			implementation: "Use <p>, <h2>, simple structure",
		},
		{
			case: "User input very long text (> 1000 chars)",
			handling: "Allow input, tapi warn di preview tentang readability",
			implementation: "Check length, show info toast",
		},
		{
			case: "User navigate away without saving",
			handling: "Auto-save on every change, no warning needed",
			implementation: "CVContext auto-save to localStorage",
		},
		{
			case: "User open CV app di multiple tabs",
			handling: "Last write wins (localStorage sync across tabs)",
			implementation: "No complex sync needed for MVP",
		},
		{
			case: "Puppeteer timeout saat generate PDF",
			handling: "Show friendly timeout message, suggest retry",
			implementation: "Set timeout 30sec, graceful error handling",
		},
		{
			case: "User on slow network saat download",
			handling: "Show progress, allow cancel, clear messaging",
			implementation: "Fetch progress, AbortController",
		},
		{
			case: "Browser incognito mode (no localStorage)",
			handling: "Graceful fallback, suggest normal mode",
			implementation: "Try-catch localStorage, show warning",
		},
	],
};

// ==================== IMPLEMENTATION GUIDE ====================

export const IMPLEMENTATION_GUIDE = {
	step1Builder: {
		title: "CV Builder Form Page",
		improvements: [
			"Add INPUT_HELP_TEXT untuk setiap field",
			"Add PROGRESS_MESSAGES di header",
			"Add auto-focus pada input pertama",
			"Add soft validation feedback (no blocking)",
			"Add ATS warnings di sidebar atau modal",
			"Add sticky bottom buttons untuk mobile",
			"Add helpful tips section",
		],
	},

	step2Preview: {
		title: "Preview Page",
		improvements: [
			"Render HTML template menggunakan iframe",
			"Show empty state jika no data",
			"Add validation modal jika ada missing fields",
			"Add helpful message di bottom",
			'Add "Buat CV Baru" option dengan confirmation',
		],
	},

	step3Download: {
		title: "Download Handler",
		improvements: [
			"Show loading state saat membuat PDF",
			"Handle Puppeteer timeout gracefully",
			"Show success message setelah download",
			'Offer "Buat CV Lagi" atau social share (future)',
			"Log errors untuk debugging",
		],
	},
};

// ==================== FINAL RECOMMENDATIONS ====================

export const FINAL_RECOMMENDATIONS = {
	immediate: [
		"✅ Implement INPUT_HELP_TEXT di form inputs",
		'✅ Add progress bar showing "Langkah X dari 5"',
		"✅ Make buttons sticky di bottom pada mobile",
		"✅ Handle empty states dengan friendly messages",
		"✅ Add ATS warnings system (optional, not blocking)",
	],

	shortTerm: [
		"📊 Add analytics untuk understand user dropoff",
		"🎯 A/B test different CTA texts",
		"📱 Test extensively di mobile browsers",
		"♿ Full accessibility audit (WCAG 2.1 AA)",
		"🌐 Multi-language support (if expanding)",
	],

	longTerm: [
		"🔄 Auto-save with visual feedback",
		"💾 Cloud sync (if moving beyond MVP)",
		"📝 Template selection (different CV styles)",
		"🎨 Customization options (colors, fonts)",
		"📊 Performance analytics dashboard",
	],
};
