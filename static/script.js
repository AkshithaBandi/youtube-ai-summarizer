document.addEventListener("DOMContentLoaded", function () {
  const errorBanner = document.getElementById('error-banner');
  if (errorBanner) errorBanner.hidden = true;
});
document.addEventListener("DOMContentLoaded", function () {
/* ─────────────────────────────────────────────
   YouTube AI Summarizer — script.js
───────────────────────────────────────────── */

const urlInput = document.getElementById('youtube-url');
const generateBtn = document.getElementById('generate-btn');
const loadingState = document.getElementById('loading-state');
const errorBanner = document.getElementById('error-banner');
const errorMessage = document.getElementById('error-message');
const errorClose = document.getElementById('error-close');
const resultSection = document.getElementById('result-section');
const resultBody = document.getElementById('result-body');
const copyBtn = document.getElementById('copy-btn');
const pdfBtn = document.getElementById('pdf-btn');
const featurePills = document.getElementById('feature-pills');

// ✅ ADD THESE CHECKS
if (!generateBtn || !urlInput) {
  console.error("Critical elements missing!");
}

if (!pdfBtn) {
  console.error("PDF button not found!");
}

// Stores the latest API result text for PDF download
let latestResult = '';
 
/* ── Helpers ─────────────────────────────── */
 
function isValidYouTubeUrl(url) {
  try {
    const u = new URL(url.trim());
    return (
      (u.hostname === 'www.youtube.com' || u.hostname === 'youtube.com') && u.searchParams.has('v') ||
      u.hostname === 'youtu.be' && u.pathname.length > 1 ||
      u.hostname.endsWith('youtube.com') && u.pathname.startsWith('/shorts/')
    );
  } catch {
    return false;
  }
}
 
function show(el)   { el.hidden = false; }
function hide(el)   { el.hidden = true;  }
 
function setLoading(active) {
  generateBtn.disabled = active;
  if (active) {
    generateBtn.querySelector('.btn-label').textContent = 'Processing…';
    show(loadingState);
    hide(resultSection);
    hide(errorBanner);
    hide(featurePills);
  } else {
    generateBtn.querySelector('.btn-label').textContent = 'Generate';
    hide(loadingState);
  }
}
 
function showError(msg) {
  errorMessage.textContent = msg;
  show(errorBanner);
  hide(loadingState);
  // Scroll to error
  errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
 
function hideError() { hide(errorBanner); }
 
/* ── Text → HTML formatter ───────────────── */
 
/**
 * Converts plain-text AI output into readable HTML.
 * Handles:
 *  - Markdown-style headings (#, ##, ###)
 *  - Horizontal rules (--- or ***)
 *  - Bold (**text**)
 *  - Italic (*text*)
 *  - Unordered lists (- item or * item)
 *  - Ordered lists (1. item)
 *  - Blockquotes (> text)
 *  - Section labels (ALL CAPS standalone lines → styled h3)
 *  - Empty lines → paragraph breaks
 */
function formatResult(rawText) {
  if (!rawText || !rawText.trim()) return '<p>No content returned.</p>';
 
  const lines = rawText.trim().split('\n');
  const html  = [];
  let inUl = false, inOl = false, inP = false, pBuffer = [];
 
  function flushParagraph() {
    if (pBuffer.length) {
      const content = pBuffer.join(' ').trim();
      if (content) html.push(`<p>${content}</p>`);
      pBuffer = [];
      inP = false;
    }
  }
 
  function closeList() {
    if (inUl) { html.push('</ul>'); inUl = false; }
    if (inOl) { html.push('</ol>'); inOl = false; }
  }
 
  function inlineFormat(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')   // **bold**
      .replace(/\*(.+?)\*/g, '<em>$1</em>')               // *italic*
      .replace(/__(.+?)__/g, '<strong>$1</strong>')       // __bold__
      .replace(/_(.+?)_/g, '<em>$1</em>');                // _italic_
  }
 
  for (let i = 0; i < lines.length; i++) {
    const raw  = lines[i];
    const line = raw.trim();
 
    // ── Blank line → flush paragraph ──
    if (!line) {
      flushParagraph();
      closeList();
      continue;
    }
 
    // ── Markdown headings ──
    const h1 = line.match(/^#\s+(.+)$/);
    const h2 = line.match(/^##\s+(.+)$/);
    const h3 = line.match(/^###\s+(.+)$/);
 
    if (h1 || h2 || h3) {
      flushParagraph(); closeList();
      if (h1) html.push(`<h1>${inlineFormat(h1[1])}</h1>`);
      else if (h2) html.push(`<h2>${inlineFormat(h2[1])}</h2>`);
      else html.push(`<h3>${inlineFormat(h3[1])}</h3>`);
      continue;
    }
 
    // ── Horizontal rule ──
    if (/^[-*_]{3,}$/.test(line)) {
      flushParagraph(); closeList();
      html.push('<hr/>');
      continue;
    }
 
    // ── Blockquote ──
    if (line.startsWith('>')) {
      flushParagraph(); closeList();
      html.push(`<blockquote>${inlineFormat(line.slice(1).trim())}</blockquote>`);
      continue;
    }
 
    // ── Unordered list ──
    const ulMatch = line.match(/^[-*+]\s+(.+)$/);
    if (ulMatch) {
      flushParagraph();
      if (!inUl) { if (inOl) { html.push('</ol>'); inOl = false; } html.push('<ul>'); inUl = true; }
      html.push(`<li>${inlineFormat(ulMatch[1])}</li>`);
      continue;
    }
 
    // ── Ordered list ──
    const olMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (olMatch) {
      flushParagraph();
      if (!inOl) { if (inUl) { html.push('</ul>'); inUl = false; } html.push('<ol>'); inOl = true; }
      html.push(`<li>${inlineFormat(olMatch[1])}</li>`);
      continue;
    }
 
    // ── ALL-CAPS label line (e.g. "SUMMARY", "KEY TAKEAWAYS") ──
    if (/^[A-Z][A-Z\s:]{4,}$/.test(line)) {
      flushParagraph(); closeList();
      html.push(`<div class="result-section-break">${line}</div>`);
      continue;
    }
 
    // ── Regular text → buffer into paragraph ──
    closeList();
    pBuffer.push(inlineFormat(line));
    inP = true;
  }
 
  flushParagraph();
  closeList();
 
  return html.join('\n') || '<p>No content returned.</p>';
}
 
/* ── Copy to Clipboard ───────────────────── */
 
async function handleCopy() {
  const rawText = resultBody.innerText || resultBody.textContent;
  try {
    await navigator.clipboard.writeText(rawText);
    copyBtn.classList.add('copied');
    copyBtn.querySelector('span:last-child') && null;
    const originalHTML = copyBtn.innerHTML;
    copyBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Copied!`;
    setTimeout(() => {
      copyBtn.innerHTML = originalHTML;
      copyBtn.classList.remove('copied');
    }, 2000);
  } catch {
    showError('Could not copy to clipboard. Please select and copy manually.');
  }
}
 
/* ── Main fetch handler ──────────────────── */
 
async function handleGenerate() {
  const url = urlInput.value.trim();
 
  // Validate input
  if (!url) {
    urlInput.focus();
    showError('Please paste a YouTube URL first.');
    return;
  }
  if (!isValidYouTubeUrl(url)) {
    showError('That doesn\'t look like a valid YouTube URL. Try something like: https://www.youtube.com/watch?v=...');
    urlInput.focus();
    return;
  }
 
  hideError();
  setLoading(true);
 
  try {
    const response = await fetch('/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
 
    if (!response.ok) {
      let errMsg = `Server error (${response.status})`;
      try {
        const errBody = await response.json();
        if (errBody.error || errBody.message) errMsg = errBody.error || errBody.message;
      } catch { /* ignore parse error */ }
      throw new Error(errMsg);
    }
 
    const data = await response.json();
 
    if (!data || (!data.result && !data.summary)) {
      throw new Error('The server returned an unexpected response. Please try again.');
    }
 
    const resultText = data.result || data.summary || '';
    resultBody.innerHTML = formatResult(resultText);
 
    // Save for PDF download and enable the button
    latestResult = resultText;
    pdfBtn.disabled = false;
 
    // Reveal result, hide any lingering error
    hideError();
    show(resultSection);
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
 
  } catch (err) {
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      showError('Could not reach the server. Make sure your Flask backend is running.');
    } else {
      showError(err.message || 'An unexpected error occurred. Please try again.');
    }
    show(featurePills);
  } finally {
    setLoading(false);
  }
}
 
/* ── Event listeners ─────────────────────── */
 
generateBtn.addEventListener('click', handleGenerate);
 
urlInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleGenerate();
});
 
// Clear error on input change
urlInput.addEventListener('input', () => {
  if (!errorBanner.hidden) hideError();
});
 
errorClose.addEventListener('click', hideError);
 
copyBtn.addEventListener('click', handleCopy);
 
// Paste + auto-trigger option: if user pastes a URL, enable the button visually
urlInput.addEventListener('paste', () => {
  // Slight delay to let the paste fill the input value
  setTimeout(() => {
    if (urlInput.value.trim()) generateBtn.focus();
  }, 60);
});
 
/* ── PDF Download ────────────────────────── */
 
async function handleDownloadPdf() {
  if (!latestResult) return;
 
  // Visual feedback — loading state
  const originalHTML = pdfBtn.innerHTML;
  pdfBtn.classList.add('loading');
  pdfBtn.disabled = true;
  pdfBtn.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="animation:spin 1s linear infinite">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
    Generating…`;
 
  try {
    const response = await fetch('/download_pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: latestResult }),
    });
 
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
 
    // Receive PDF blob and trigger browser download
    const blob = await response.blob();
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'summary.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
 
    // Brief success state
    pdfBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Downloaded!`;
    pdfBtn.classList.remove('loading');
    pdfBtn.disabled = false;
 
    setTimeout(() => {
      pdfBtn.innerHTML = originalHTML;
    }, 2500);
 
  } catch (err) {
    pdfBtn.classList.remove('loading');
    pdfBtn.disabled = false;
    pdfBtn.innerHTML = originalHTML;
    showError('PDF download failed: ' + (err.message || 'Please try again.'));
  }
}
 
pdfBtn.addEventListener('click', handleDownloadPdf);
 
/* Spinner keyframe (injected once) */
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);
 
});