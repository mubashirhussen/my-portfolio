/**
 * Client-side PDF generator that converts the resume image (/Muba_resume.png)
 * into a standards-compliant A4 PDF file without external runtime dependencies.
 * Falls back to rendering a clean text-based resume on canvas if the image fails.
 */

function encodeAscii(str) {
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) {
    bytes[i] = str.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpeg(jpegBytes, imgWidth, imgHeight) {
  // Standard A4 portrait dimensions in PDF points (72 dpi)
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 12;

  const availW = pageWidth - margin * 2;
  const availH = pageHeight - margin * 2;
  const scale = Math.min(availW / imgWidth, availH / imgHeight);

  const drawW = imgWidth * scale;
  const drawH = imgHeight * scale;
  const offsetX = (pageWidth - drawW) / 2;
  const offsetY = (pageHeight - drawH) / 2;

  const contentStream = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${offsetX.toFixed(2)} ${offsetY.toFixed(2)} cm\n/Im0 Do\nQ\n`;

  const chunks = [];
  const offsets = [];
  let currentOffset = 0;

  const pushBytes = (bytes) => {
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  const pushStr = (str) => {
    pushBytes(encodeAscii(str));
  };

  // PDF Header (including binary comment bytes per PDF spec)
  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // Object 1: Catalog
  offsets[1] = currentOffset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Object 2: Pages
  offsets[2] = currentOffset;
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // Object 3: Page
  offsets[3] = currentOffset;
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // Object 4: Image XObject (DCTDecode / JPEG)
  offsets[4] = currentOffset;
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // Object 5: Page Content Stream
  const contentBytes = encodeAscii(contentStream);
  offsets[5] = currentOffset;
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // Cross-reference table
  const xrefOffset = currentOffset;
  pushStr('xref\n0 6\n');
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= 5; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  // Trailer
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  // Concatenate into single Uint8Array
  const totalLen = chunks.reduce((sum, arr) => sum + arr.length, 0);
  const pdfBytes = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of chunks) {
    pdfBytes.set(chunk, pos);
    pos += chunk.length;
  }

  return new Blob([pdfBytes], { type: 'application/pdf' });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function renderFallbackCanvas(personal, education) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1754;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(personal.name.toUpperCase(), 70, 100);

  ctx.fillStyle = '#334155';
  ctx.font = '24px sans-serif';
  ctx.fillText(`${personal.email}  |  ${personal.phone}  |  ${personal.location}`, 70, 145);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('EDUCATION', 70, 230);
  ctx.fillRect(70, 242, 1100, 2);

  const edu = education?.[0];
  if (edu) {
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`${edu.degree} (${edu.period})`, 70, 285);
    ctx.font = '22px sans-serif';
    ctx.fillText(`${edu.institution} — ${edu.cgpa}`, 70, 320);
  }

  return canvas;
}

/**
 * Generates and downloads the resume in PDF format.
 * @param {string} imagePath - Path to resume image in public/ (e.g. '/Muba_resume.png')
 * @param {string} fileName - Output PDF filename
 * @param {object} fallbackData - Optional portfolioData fallback
 */
export async function downloadResumeAsPdf(
  imagePath = '/Muba_resume.png',
  fileName = 'Sheik_Mubashir_Hussen_Resume.pdf',
  fallbackData = null
) {
  let canvas;

  try {
    const img = await loadImage(imagePath);
    const scaleFactor = Math.max(1, Math.min(2, 1654 / Math.max(img.naturalHeight, 1)));
    canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scaleFactor);
    canvas.height = Math.round(img.naturalHeight * scaleFactor);

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  } catch (err) {
    if (fallbackData) {
      canvas = renderFallbackCanvas(fallbackData.personal, fallbackData.education);
    } else {
      throw err;
    }
  }

  const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
  const base64 = dataUrl.split(',')[1];
  const jpegBytes = base64ToUint8Array(base64);
  const pdfBlob = buildPdfFromJpeg(jpegBytes, canvas.width, canvas.height);

  const blobUrl = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}
