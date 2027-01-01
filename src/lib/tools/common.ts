// Shared helpers for the in-browser file tools.
// Everything here runs locally: files are read with the File API and results
// are handed back as Blobs. Nothing is uploaded anywhere.

export type ToolResult = { blob: Blob; name: string; note?: string };
export type ProgressFn = (message: string) => void;
export type ToolOptions = Record<string, string>;
export type ToolHandler = (files: File[], opts: ToolOptions, progress: ProgressFn) => Promise<ToolResult[]>;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return ', ';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unit = units[0];
  for (let i = 1; i < units.length && value >= 1024; i += 1) {
    value /= 1024;
    unit = units[i];
  }
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} ${unit}`;
}

export function baseName(name: string): string {
  const clean = name.split(/[\\/]/).pop() || 'file';
  const dot = clean.lastIndexOf('.');
  return (dot > 0 ? clean.slice(0, dot) : clean) || 'file';
}

export function extOf(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : '';
}

export function textBlob(text: string, type = 'text/plain;charset=utf-8'): Blob {
  return new Blob([text], { type });
}

export function needFile(files: File[], label = 'a file'): File {
  if (!files.length) throw new Error(`Choose ${label} first, then run the tool.`);
  return files[0];
}

export function needFiles(files: File[], min = 1, label = 'files'): File[] {
  if (files.length < min) throw new Error(`Choose at least ${min} ${label} first, then run the tool.`);
  return files;
}

/** Reject legacy binary Office formats with an honest, calm message. */
export function rejectLegacyOffice(file: File): void {
  const ext = extOf(file.name);
  if (ext === 'doc') {
    throw new Error('Old .doc files are not supported here. Open it in Word or Google Docs, save it as .docx, then try again.');
  }
  if (ext === 'ppt') {
    throw new Error('Old .ppt files are not supported here. Open it in PowerPoint or Google Slides, save it as .pptx, then try again.');
  }
  if (ext === 'xls') return; // SheetJS reads legacy .xls fine.
}

/**
 * Parse a page range like "1-3, 5, 8-" against a page count.
 * Returns sorted unique 0-based page indexes. Empty input = all pages.
 */
export function parsePageRange(input: string, pageCount: number): number[] {
  const raw = (input || '').trim();
  if (!raw) return Array.from({ length: pageCount }, (_, i) => i);
  const pages = new Set<number>();
  for (const part of raw.split(',')) {
    const piece = part.trim();
    if (!piece) continue;
    const match = piece.match(/^(\d+)?\s*-\s*(\d+)?$/) || piece.match(/^(\d+)$/);
    if (!match) throw new Error(`"${piece}" is not a page range we understand. Use something like 1-3, 5, 8-`);
    let start: number;
    let end: number;
    if (match.length === 2) {
      start = end = parseInt(match[1], 10);
    } else {
      start = match[1] ? parseInt(match[1], 10) : 1;
      end = match[2] ? parseInt(match[2], 10) : pageCount;
    }
    if (start < 1 || end < start || end > pageCount) {
      throw new Error(`Pages ${piece} are outside this document, which has ${pageCount} page${pageCount === 1 ? '' : 's'}.`);
    }
    for (let p = start; p <= end; p += 1) pages.add(p - 1);
  }
  if (!pages.size) throw new Error('That range did not include any pages.');
  return [...pages].sort((a, b) => a - b);
}

/** Escape text for safe inclusion in generated HTML. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Split plain text into paragraphs (blank-line separated), keeping single line breaks. */
export function textToParagraphs(text: string): string[] {
  return text
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Wrap an HTML body fragment in a small standalone document. */
export function htmlDocument(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6;color:#111}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px 10px}img{max-width:100%}</style>
</head>
<body>
${bodyHtml}
</body>
</html>
`;
}

/** Turn plain text / markdown-ish lines into simple HTML paragraphs + headings. */
export function plainTextToHtml(text: string): string {
  return textToParagraphs(text)
    .map((para) => {
      const heading = para.match(/^(#{1,6})\s+(.+)$/);
      if (heading && !para.includes('\n')) {
        const level = heading[1].length;
        return `<h${level}>${escapeHtml(heading[2].trim())}</h${level}>`;
      }
      return `<p>${escapeHtml(para).replace(/\n/g, '<br>')}</p>`;
    })
    .join('\n');
}

/**
 * Render text lines into a simple, clean PDF using pdf-lib.
 * Handles wrapping, headings (#), and page breaks. Returns PDF bytes.
 */
export async function textToPdfBytes(title: string, text: string): Promise<Uint8Array> {
  // @ts-ignore - types ship with the package; ignore keeps older installs happy
  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const margin = 56;
  const maxWidth = pageWidth - margin * 2;
  let page = doc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  const clean = (s: string) => s.replace(/[^\x20-\x7E]/g, (ch) => {
    const map: Record<string, string> = { '₦': 'NGN ', ', ': '-', '–': '-', '‘': "'", '’': "'", '“': '"', '”': '"', '…': '...', '•': '-' };
    return map[ch] ?? '';
  });

  const drawLine = (line: string, size: number, useBold: boolean, gapAfter: number) => {
    if (y < margin + size) {
      page = doc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
    page.drawText(clean(line), { x: margin, y, size, font: useBold ? bold : font, color: rgb(0.07, 0.07, 0.07) });
    y -= size + gapAfter;
  };

  const wrap = (line: string, size: number, useBold: boolean): string[] => {
    const f = useBold ? bold : font;
    const words = clean(line).split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const trial = current ? `${current} ${word}` : word;
      if (f.widthOfTextAtSize(trial, size) > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = trial;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  if (title.trim()) {
    for (const line of wrap(title.trim(), 18, true)) drawLine(line, 18, true, 8);
    y -= 6;
  }
  for (const para of textToParagraphs(text)) {
    const heading = para.match(/^(#{1,6})\s+(.+)$/);
    if (heading && !para.includes('\n')) {
      const size = heading[1].length <= 1 ? 16 : heading[1].length === 2 ? 14 : 12;
      y -= 6;
      for (const line of wrap(heading[2], size, true)) drawLine(line, size, true, 6);
      continue;
    }
    for (const rawLine of para.split('\n')) {
      for (const line of wrap(rawLine, 11, false)) drawLine(line, 11, false, 5);
    }
    y -= 6;
  }
  return doc.save();
}

/** Build a text-based .docx from a title + plain text (headings via # lines). */
export async function textToDocxBlob(title: string, text: string): Promise<Blob> {
  // @ts-ignore - dynamic import, types optional
  const docx: any = await import('docx');
  const children: any[] = [];
  if (title.trim()) {
    children.push(new docx.Paragraph({ text: title.trim(), heading: docx.HeadingLevel.TITLE }));
  }
  for (const para of textToParagraphs(text)) {
    const heading = para.match(/^(#{1,6})\s+(.+)$/);
    if (heading && !para.includes('\n')) {
      const level = [docx.HeadingLevel.HEADING_1, docx.HeadingLevel.HEADING_2, docx.HeadingLevel.HEADING_3][Math.min(heading[1].length, 3) - 1];
      children.push(new docx.Paragraph({ text: heading[2].trim(), heading: level }));
      continue;
    }
    for (const line of para.split('\n')) {
      children.push(new docx.Paragraph({ children: [new docx.TextRun(line)] }));
    }
  }
  if (!children.length) children.push(new docx.Paragraph({ children: [new docx.TextRun('')] }));
  const doc = new docx.Document({ sections: [{ children }] });
  return docx.Packer.toBlob(doc);
}

/** Zip a set of named blobs into one .zip result. */
export async function zipBlobs(items: { name: string; blob: Blob }[], zipName: string): Promise<ToolResult> {
  // @ts-ignore - dynamic import, types optional
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const item of items) zip.file(item.name, item.blob);
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  return { blob, name: zipName };
}

export function clampNumber(value: string, fallback: number, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}
