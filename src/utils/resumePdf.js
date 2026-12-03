/**
 * Pure JavaScript Vector PDF 1.4 Generator matching Sheik Mubashir Hussen's
 * latest updated resume (A4 single-page selectable, ATS-friendly vector PDF
 * with clickable URI link annotations).
 */

function encodeAscii(str) {
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) {
    bytes[i] = str.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function toPdfLiteral(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\u2013|\u2014/g, '\\226') // en-dash / em-dash in WinAnsi
    .replace(/\u2022/g, '\\225'); // bullet in WinAnsi
}

function createTextMeasurer() {
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      return (text, fontKey, sizePt) => {
        const style =
          fontKey === 'F2'
            ? `bold ${sizePt}px "Times New Roman", Times, serif`
            : fontKey === 'F3'
            ? `italic ${sizePt}px "Times New Roman", Times, serif`
            : `${sizePt}px "Times New Roman", Times, serif`;
        ctx.font = style;
        return ctx.measureText(text).width;
      };
    }
  }
  return (text, _fontKey, sizePt) => text.length * sizePt * 0.48;
}

function wrapText(measure, text, fontKey, sizePt, maxWidthPt) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate, fontKey, sizePt) <= maxWidthPt || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildUpdatedResumePdfBlob() {
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const marginX = 40;
  const contentWidth = pageWidth - marginX * 2;
  const measure = createTextMeasurer();

  const ops = [];
  const linkAnnots = [];

  const setColor = (r, g, b) => {
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
  };

  const drawText = (text, x, y, fontKey, sizePt, color = [0.08, 0.09, 0.12]) => {
    setColor(color[0], color[1], color[2]);
    ops.push(`BT /${fontKey} ${sizePt.toFixed(2)} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${toPdfLiteral(text)}) Tj ET`);
  };

  const drawRightText = (text, rightX, y, fontKey, sizePt, color = [0.08, 0.09, 0.12]) => {
    const w = measure(text, fontKey, sizePt);
    drawText(text, rightX - w, y, fontKey, sizePt, color);
  };

  const drawRule = (x1, y, x2, thickness = 0.75) => {
    ops.push(`0.15 0.18 0.24 RG ${thickness.toFixed(2)} w ${x1.toFixed(2)} ${y.toFixed(2)} m ${x2.toFixed(2)} ${y.toFixed(2)} l S`);
  };

  const addUriLink = (x, y, w, h, uri) => {
    linkAnnots.push({
      rect: [x, y - 2, x + w, y + h],
      uri,
    });
  };

  let y = 804;

  // 1. Header Name
  const fullName = 'SHEIK MUBASHIR HUSSEN';
  const nameWidth = measure(fullName, 'F2', 18.5);
  drawText(fullName, (pageWidth - nameWidth) / 2, y, 'F2', 18.5, [0.05, 0.06, 0.09]);
  y -= 16;

  // Contact / Links Row
  const contactSegments = [
    { text: '+91-7869298181', uri: 'tel:+917869298181', color: [0.1, 0.12, 0.18] },
    { text: '   |   ', uri: null, color: [0.45, 0.48, 0.55] },
    { text: 'mubashirhussensk786@gmail.com', uri: 'mailto:mubashirhussensk786@gmail.com', color: [0.11, 0.31, 0.85] },
    { text: '   |   ', uri: null, color: [0.45, 0.48, 0.55] },
    { text: 'LinkedIn', uri: 'https://www.linkedin.com/in/mubashir-hussen-sk-7b3453294/', color: [0.11, 0.31, 0.85] },
    { text: '   |   ', uri: null, color: [0.45, 0.48, 0.55] },
    { text: 'GitHub', uri: 'https://github.com/mubashirhussen', color: [0.11, 0.31, 0.85] },
    { text: '   |   ', uri: null, color: [0.45, 0.48, 0.55] },
    { text: 'Portfolio', uri: 'https://mubashirhussen-my-portfolio.vercel.app/', color: [0.11, 0.31, 0.85] },
  ];

  const totalContactWidth = contactSegments.reduce(
    (sum, seg) => sum + measure(seg.text, 'F1', 9.2),
    0
  );
  let cx = (pageWidth - totalContactWidth) / 2;
  for (const seg of contactSegments) {
    const segW = measure(seg.text, 'F1', 9.2);
    drawText(seg.text, cx, y, 'F1', 9.2, seg.color);
    if (seg.uri) {
      addUriLink(cx, y, segW, 10, seg.uri);
    }
    cx += segW;
  }
  y -= 18;

  const drawSectionHeading = (title) => {
    drawText(title, marginX, y, 'F2', 11.2, [0.05, 0.06, 0.09]);
    y -= 4;
    drawRule(marginX, y, pageWidth - marginX, 0.75);
    y -= 13;
  };

  // 2. Professional Summary
  drawSectionHeading('Professional Summary');
  const summary =
    'Computer Science and Engineering graduate with strong knowledge of Python, Object-Oriented Programming, Data Structures, Algorithms, and Software Engineering fundamentals. Hands-on experience in developing frontend applications, using Python. Skilled in software testing, debugging, secure coding, Git, Agile development, and building scalable software solutions with a passion for solving real-world problems.';
  const summaryLines = wrapText(measure, summary, 'F1', 9.4, contentWidth);
  for (const line of summaryLines) {
    drawText(line, marginX, y, 'F1', 9.4);
    y -= 12.2;
  }
  y -= 6;

  // 3. Education
  drawSectionHeading('Education');
  drawText('B.Tech in Computer Science and Engineering', marginX, y, 'F2', 9.6);
  drawRightText('2022 \u2013 2026', pageWidth - marginX, y, 'F1', 9.4);
  y -= 12.5;
  drawText('Sasi Institute of Technology and Engineering', marginX, y, 'F3', 9.4);
  drawRightText('CGPA: 7.7', pageWidth - marginX, y, 'F3', 9.4);
  y -= 16;

  // 4. Technical Skills
  drawSectionHeading('Technical Skills');
  const skillRows = [
    ['Programming Languages:', 'Python, Java, SQL, C'],
    ['Python Technologies:', 'Flask, FastAPI, REST APIs, Pandas, NumPy'],
    ['Databases:', 'MySQL, MongoDB'],
    ['Machine Learning & NLP:', 'TF-IDF, Sentence Transformers, Cosine Similarity, all-mpnet-base-v2'],
    ['Developer Tools:', 'Git, GitHub, Postman, VS Code, Jupyter Notebook'],
    ['Testing & Debugging:', 'Unit Testing, Debugging, Code Optimization'],
  ];

  for (const [label, items] of skillRows) {
    const prefix = `\u2022  ${label} `;
    const prefixW = measure(prefix, 'F2', 9.4);
    drawText(prefix, marginX + 6, y, 'F2', 9.4);
    drawText(items, marginX + 6 + prefixW, y, 'F1', 9.4);
    y -= 13;
  }
  y -= 6;

  // 5. Projects
  drawSectionHeading('Projects');

  // Project 1: AI RESUME SCREENING
  drawText('\u2022  AI RESUME SCREENING', marginX + 4, y, 'F2', 9.6, [0.11, 0.31, 0.85]);
  y -= 12.5;
  const proj1Text =
    'Developed an AI-powered Resume Screening and Ranking System using NLP and Machine Learning to automate candidate evaluation and improve recruitment efficiency. Implemented Named Entity Recognition (NER), semantic search using Sentence Transformers, TF-IDF, Cosine Similarity, and all-mpnet-base-v2 embeddings to extract candidate information and improve intelligent resume ranking. Designed scalable REST APIs, optimized model performance through testing and debugging, and managed version control using Git while following Agile software development practices.';
  const proj1Lines = wrapText(measure, proj1Text, 'F1', 9.15, contentWidth - 18);
  for (const line of proj1Lines) {
    drawText(line, marginX + 16, y, 'F1', 9.15);
    y -= 11.8;
  }
  y -= 4;

  // Project 2: INSTA-SHARE
  drawText('\u2022  INSTA-SHARE', marginX + 4, y, 'F2', 9.6, [0.11, 0.31, 0.85]);
  const liveDemoLabel = 'Live Demo';
  const liveDemoW = measure(liveDemoLabel, 'F2', 9.2);
  drawText(liveDemoLabel, pageWidth - marginX - liveDemoW, y, 'F2', 9.2, [0.11, 0.31, 0.85]);
  addUriLink(pageWidth - marginX - liveDemoW, y, liveDemoW, 10, 'https://instashare-olive.vercel.app');
  y -= 12.5;
  const proj2Text =
    'Built a responsive Instagram-inspired social media platform with authentication, profiles, posts, reels, stories, messaging, likes, comments, and notifications. Integrated backend APIs for user management, content publishing, media uploads, and social interactions. Implemented AI-powered multilingual toxic content detection to identify profanity, abusive language, and inappropriate content before publishing comments and messages. Developed personalized feeds, duplicate-content prevention, and user-level authorization for secure content management.';
  const proj2Lines = wrapText(measure, proj2Text, 'F1', 9.15, contentWidth - 18);
  for (const line of proj2Lines) {
    drawText(line, marginX + 16, y, 'F1', 9.15);
    y -= 11.8;
  }
  y -= 6;

  // 6. Internships
  drawSectionHeading('Internships');

  // Internship 1: Data Science Intern - CITD
  drawText('\u2022  Data Science Intern \u2013 CITD', marginX + 4, y, 'F2', 9.5);
  drawRightText('(May 2025 \u2013 June 2025)', pageWidth - marginX, y, 'F1', 9.2);
  y -= 12.5;
  const intern1Text =
    'Analyzed large datasets using Python, Pandas, and NumPy while performing data collection, cleaning, transformation, and validation activities. Built semantic similarity models using TF-IDF Vectorizer, Sentence Transformers, Cosine Similarity, and all-mpnet-base-v2 embeddings. Applied data preprocessing and visualization techniques using Matplotlib and Seaborn to identify trends and anomalies. Strengthened skills in data engineering workflows, data quality management, and model evaluation.';
  const intern1Lines = wrapText(measure, intern1Text, 'F1', 9.15, contentWidth - 18);
  for (const line of intern1Lines) {
    drawText(line, marginX + 16, y, 'F1', 9.15);
    y -= 11.8;
  }
  y -= 4;

  // Internship 2: AI Annotation Specialist Intern - TAO Digital Solutions
  drawText('\u2022  AI Annotation Specialist Intern \u2013 TAO Digital Solutions', marginX + 4, y, 'F2', 9.5);
  drawRightText('(May 2026 \u2013 July 2026)', pageWidth - marginX, y, 'F1', 9.2);
  y -= 12.5;
  const intern2Text =
    'Worked on AI and Machine Learning projects involving data annotation, dataset validation, and training data preparation. Collaborated with data science and engineering teams to prepare high-quality training data. Contributed to AI model improvement through structured data processing and annotation workflows, strengthening understanding of AI workflows, data processing, and real-world industry applications.';
  const intern2Lines = wrapText(measure, intern2Text, 'F1', 9.15, contentWidth - 18);
  for (const line of intern2Lines) {
    drawText(line, marginX + 16, y, 'F1', 9.15);
    y -= 11.8;
  }
  y -= 6;

  // 7. Certifications
  drawSectionHeading('Certifications');
  const leftColX = marginX + 6;
  const rightColX = marginX + contentWidth * 0.52;

  drawText('\u2022  Google Cloud: Agentic Applications', leftColX, y, 'F2', 9.3);
  drawText('\u2022  AI Skills \u2013 EY, Microsoft & IBM', rightColX, y, 'F2', 9.3);
  y -= 14;
  drawText('\u2022  Serverless Computing \u2013 NIT Andhra Pradesh', leftColX, y, 'F2', 9.3);
  drawText('\u2022  Data Science Internship \u2013 CITD', rightColX, y, 'F2', 9.3);
  y -= 18;

  // 8. Achievements
  drawSectionHeading('Achievements');
  const achRows = [
    'Google Cloud Swag Winner - Legend Tier (Season 2) and Novice Tier (Season 1).',
    'Finalist in a National-Level Hackathon focused on DevOps and AWS Deployment.',
    'Earned the Gold Certificate in CCBP 4.0 Intensive from FutureSkills Prime and Nasscom.',
  ];
  for (const ach of achRows) {
    drawText(`\u2022  ${ach}`, marginX + 6, y, 'F1', 9.25);
    y -= 13;
  }

  // Build PDF 1.4 objects cleanly with exact byte offsets
  const contentStream = ops.join('\n') + '\n';
  const contentBytes = encodeAscii(contentStream);

  // Object IDs:
  // 1: Catalog
  // 2: Pages
  // 3: Page
  // 4: Content stream
  // 5: F1 (Times-Roman)
  // 6: F2 (Times-Bold)
  // 7: F3 (Times-Italic)
  // 8..N: Link Annotations
  const annotStartId = 8;
  const annotIds = linkAnnots.map((_, idx) => annotStartId + idx);
  const totalObjects = 7 + linkAnnots.length;

  const chunks = [];
  const offsets = new Array(totalObjects + 1).fill(0);
  let currentOffset = 0;

  const pushStr = (str) => {
    const b = encodeAscii(str);
    chunks.push(b);
    currentOffset += b.length;
  };

  pushStr('%PDF-1.4\n');

  offsets[1] = currentOffset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = currentOffset;
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets[3] = currentOffset;
  const annotsRef = annotIds.length > 0 ? `/Annots [${annotIds.map((id) => `${id} 0 R`).join(' ')}]` : '';
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(
      2
    )}] /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> ${annotsRef} /Contents 4 0 R >>\nendobj\n`
  );

  offsets[4] = currentOffset;
  pushStr(`4 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  chunks.push(contentBytes);
  currentOffset += contentBytes.length;
  pushStr('endstream\nendobj\n');

  offsets[5] = currentOffset;
  pushStr('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>\nendobj\n');

  offsets[6] = currentOffset;
  pushStr('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

  offsets[7] = currentOffset;
  pushStr('7 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>\nendobj\n');

  linkAnnots.forEach((annot, idx) => {
    const objId = annotStartId + idx;
    offsets[objId] = currentOffset;
    const [x1, y1, x2, y2] = annot.rect.map((n) => n.toFixed(2));
    pushStr(
      `${objId} 0 obj\n<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /S /URI /URI (${toPdfLiteral(
        annot.uri
      )}) >> >>\nendobj\n`
    );
  });

  const xrefOffset = currentOffset;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const totalLen = chunks.reduce((sum, arr) => sum + arr.length, 0);
  const pdfBytes = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of chunks) {
    pdfBytes.set(chunk, pos);
    pos += chunk.length;
  }

  return new Blob([pdfBytes], { type: 'application/pdf' });
}

/**
 * Generates and downloads the latest updated resume in vector PDF format.
 */
export async function downloadResumeAsPdf(
  _legacyPath = '',
  fileName = 'Sheik_Mubashir_Hussen_Resume.pdf'
) {
  const pdfBlob = buildUpdatedResumePdfBlob();
  const blobUrl = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}
