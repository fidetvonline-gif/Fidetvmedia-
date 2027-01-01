// PDF tools. pdf-lib handles structure edits; pdfjs-dist renders pages to
// canvas / extracts text. Both are loaded lazily, only when a tool runs.
import {
  ToolHandler, ToolResult, baseName, clampNumber, needFile, needFiles,
  parsePageRange, textBlob, textToDocxBlob, zipBlobs,
} from './common';

async function loadPdfLib(): Promise<any> {
  // @ts-ignore - dynamic import, types optional
  return import('pdf-lib');
}

let pdfJsPromise: Promise<any> | null = null;
async function loadPdfJs(): Promise<any> {
  if (!pdfJsPromise) {
    pdfJsPromise = (async () => {
      // @ts-ignore - dynamic import, types optional
      const pdfjs: any = await import('pdfjs-dist');
      // Worker is bundled by Vite (?url) so its version always matches the
      // installed pdfjs-dist. The asset is only fetched when a PDF tool runs.
      // @ts-ignore - Vite ?url import
      const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      return pdfjs;
    })();
  }
  return pdfJsPromise;
}

async function openWithPdfLib(file: File): Promise<any> {
  const { PDFDocument } = await loadPdfLib();
  try {
    return await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  } catch {
    throw new Error(`"${file.name}" could not be opened as a PDF. It may be damaged or password-protected.`);
  }
}

async function openWithPdfJs(file: File): Promise<any> {
  const pdfjs = await loadPdfJs();
  // Standard fonts / CMaps are fetched from CDN only if a PDF needs them,
  // pinned to the installed pdfjs version so they always match.
  const cdn = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}`;
  try {
    return await pdfjs.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      standardFontDataUrl: `${cdn}/standard_fonts/`,
      cMapUrl: `${cdn}/cmaps/`,
      cMapPacked: true,
    }).promise;
  } catch {
    throw new Error(`"${file.name}" could not be opened as a PDF. It may be damaged or password-protected.`);
  }
}

function pdfResult(bytes: Uint8Array, name: string, note?: string): ToolResult {
  return { blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }), name, note };
}

/** Page count for the reorder UI (loaded on demand from the page). */
export async function pdfPageCount(file: File): Promise<number> {
  const doc = await openWithPdfLib(file);
  return doc.getPageCount();
}

export const pdfMerge: ToolHandler = async (files, _opts, progress) => {
  needFiles(files, 2, 'PDF files to merge');
  const { PDFDocument } = await loadPdfLib();
  const out = await PDFDocument.create();
  for (let i = 0; i < files.length; i += 1) {
    progress(`Adding ${files[i].name} (${i + 1} of ${files.length})…`);
    const src = await openWithPdfLib(files[i]);
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p: any) => out.addPage(p));
  }
  return [pdfResult(await out.save(), 'merged.pdf', `${files.length} files combined, in the order you chose them.`)];
};

export const pdfSplit: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a PDF');
  const { PDFDocument } = await loadPdfLib();
  const src = await openWithPdfLib(file);
  const total = src.getPageCount();
  const mode = opts.mode || 'range';

  if (mode === 'each') {
    const items: { name: string; blob: Blob }[] = [];
    for (let i = 0; i < total; i += 1) {
      progress(`Splitting page ${i + 1} of ${total}…`);
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      items.push({
        name: `${baseName(file.name)}-page-${i + 1}.pdf`,
        blob: new Blob([(await out.save()) as BlobPart], { type: 'application/pdf' }),
      });
    }
    return [await zipBlobs(items, `${baseName(file.name)}-pages.zip`)];
  }

  const pages = parsePageRange(opts.range || '', total);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, pages);
  copied.forEach((p: any) => out.addPage(p));
  return [pdfResult(await out.save(), `${baseName(file.name)}-extracted.pdf`, `${pages.length} of ${total} pages kept.`)];
};

export const pdfRotate: ToolHandler = async (files, opts) => {
  const file = needFile(files, 'a PDF');
  const { degrees } = await loadPdfLib();
  const doc = await openWithPdfLib(file);
  const angle = clampNumber(opts.angle, 90, -270, 270);
  const pages = parsePageRange(opts.range || '', doc.getPageCount());
  for (const i of pages) {
    const page = doc.getPage(i);
    page.setRotation(degrees(((page.getRotation().angle + angle) % 360 + 360) % 360));
  }
  return [pdfResult(await doc.save(), `${baseName(file.name)}-rotated.pdf`, `${pages.length} page(s) rotated ${angle}°.`)];
};

export const pdfDeletePages: ToolHandler = async (files, opts) => {
  const file = needFile(files, 'a PDF');
  const { PDFDocument } = await loadPdfLib();
  const src = await openWithPdfLib(file);
  const total = src.getPageCount();
  const remove = new Set(parsePageRange(opts.range || '', total));
  if (remove.size >= total) throw new Error('That would delete every page. Keep at least one page.');
  const keep = src.getPageIndices().filter((i: number) => !remove.has(i));
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, keep);
  copied.forEach((p: any) => out.addPage(p));
  return [pdfResult(await out.save(), `${baseName(file.name)}-trimmed.pdf`, `${remove.size} page(s) removed, ${keep.length} kept.`)];
};

export const pdfReorder: ToolHandler = async (files, opts) => {
  const file = needFile(files, 'a PDF');
  const { PDFDocument } = await loadPdfLib();
  const src = await openWithPdfLib(file);
  const total = src.getPageCount();
  // opts.order is a comma list of 1-based page numbers set by the move up/down UI.
  let order = (opts.order || '')
    .split(',')
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => Number.isFinite(n) && n >= 1 && n <= total)
    .map((n) => n - 1);
  if (order.length !== total || new Set(order).size !== total) {
    order = src.getPageIndices();
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, order);
  copied.forEach((p: any) => out.addPage(p));
  return [pdfResult(await out.save(), `${baseName(file.name)}-reordered.pdf`, `New order: ${order.map((i) => i + 1).join(', ')}.`)];
};

/** Render one PDF page to a canvas at the given scale. */
async function renderPage(pdf: any, pageNumber: number, scale: number): Promise<HTMLCanvasElement> {
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser could not create a canvas to render this page.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, canvas, viewport }).promise;
  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('The image could not be created.'))), type, quality);
  });
}

export const pdfCompress: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a PDF');
  const { PDFDocument } = await loadPdfLib();
  const pdf = await openWithPdfJs(file);
  const total = pdf.numPages;
  const targetKb = clampNumber(opts.targetKb, 0, 0, 102400);
  let quality = clampNumber(opts.quality, 70, 20, 95) / 100;
  let scale = clampNumber(opts.scale, 150, 72, 300) / 72; // dpi -> scale

  const build = async (q: number, s: number): Promise<Uint8Array> => {
    const out = await PDFDocument.create();
    for (let i = 1; i <= total; i += 1) {
      progress(`Compressing page ${i} of ${total}…`);
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const canvas = await renderPage(pdf, i, s);
      const jpg = await canvasToBlob(canvas, 'image/jpeg', q);
      const image = await out.embedJpg(await jpg.arrayBuffer());
      const newPage = out.addPage([base.width, base.height]);
      newPage.drawImage(image, { x: 0, y: 0, width: base.width, height: base.height });
    }
    return out.save({ useObjectStreams: true });
  };

  let bytes = await build(quality, scale);
  // If a target size was given, step quality/scale down until we get close.
  let attempts = 0;
  while (targetKb > 0 && bytes.length > targetKb * 1024 && attempts < 4) {
    attempts += 1;
    quality = Math.max(0.25, quality - 0.15);
    scale = Math.max(0.8, scale * 0.8);
    progress(`Still above ${targetKb} KB — trying a stronger setting…`);
    bytes = await build(quality, scale);
  }
  const note = targetKb > 0 && bytes.length > targetKb * 1024
    ? 'This is the smallest we could make it without destroying readability. Pages are re-rendered as images, so selectable text is not kept.'
    : 'Pages are re-rendered as images, so selectable text is not kept.';
  return [pdfResult(bytes, `${baseName(file.name)}-compressed.pdf`, note)];
};

export const pdfToImages: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a PDF');
  const format = opts.format === 'png' ? 'png' : 'jpg';
  const scale = clampNumber(opts.scale, 200, 72, 400) / 72;
  const pdf = await openWithPdfJs(file);
  const pages = parsePageRange(opts.range || '', pdf.numPages);
  const items: { name: string; blob: Blob }[] = [];
  for (const index of pages) {
    progress(`Rendering page ${index + 1} of ${pdf.numPages}…`);
    const canvas = await renderPage(pdf, index + 1, scale);
    const blob = await canvasToBlob(canvas, format === 'png' ? 'image/png' : 'image/jpeg', 0.92);
    items.push({ name: `${baseName(file.name)}-page-${index + 1}.${format}`, blob });
  }
  if (items.length === 1) return [{ blob: items[0].blob, name: items[0].name }];
  return [await zipBlobs(items, `${baseName(file.name)}-images.zip`)];
};

async function extractPdfText(file: File, progress: (m: string) => void): Promise<string> {
  const pdf = await openWithPdfJs(file);
  const chunks: string[] = [];
  for (let i = 1; i <= pdf.numPages; i += 1) {
    progress(`Reading page ${i} of ${pdf.numPages}…`);
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    let text = '';
    let lastY: number | null = null;
    for (const item of content.items as any[]) {
      if (!('str' in item)) continue;
      const y = item.transform ? Math.round(item.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) text += '\n';
      text += item.str;
      if (item.hasEOL) text += '\n';
      else if (item.str && !item.str.endsWith(' ')) text += ' ';
      lastY = y;
    }
    chunks.push(text.replace(/[ \t]+\n/g, '\n').trim());
  }
  return chunks.join('\n\n');
}

export const pdfToText: ToolHandler = async (files, _opts, progress) => {
  const file = needFile(files, 'a PDF');
  const text = await extractPdfText(file, progress);
  if (!text.trim()) {
    throw new Error('No selectable text was found. This looks like a scanned PDF — the text is inside images, so there is nothing to extract here.');
  }
  return [{ blob: textBlob(text), name: `${baseName(file.name)}.txt` }];
};

export const pdfToWord: ToolHandler = async (files, _opts, progress) => {
  const file = needFile(files, 'a PDF');
  const text = await extractPdfText(file, progress);
  if (!text.trim()) {
    throw new Error('No selectable text was found. This looks like a scanned PDF, so a Word document cannot be built from its text.');
  }
  progress('Building the Word document…');
  const blob = await textToDocxBlob(baseName(file.name), text);
  return [{ blob, name: `${baseName(file.name)}.docx`, note: 'Text-based conversion: wording and paragraphs are kept, exact layout and images are not.' }];
};

export const imagesToPdf: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'images');
  const { PDFDocument } = await loadPdfLib();
  const out = await PDFDocument.create();
  const fit = opts.fit || 'a4';
  for (let i = 0; i < files.length; i += 1) {
    progress(`Adding ${files[i].name} (${i + 1} of ${files.length})…`);
    const file = files[i];
    let bytes = new Uint8Array(await file.arrayBuffer());
    let isPng = file.type === 'image/png' || /\.png$/i.test(file.name);
    if (!isPng && !(file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name))) {
      // Convert WebP/GIF/etc. through canvas to JPEG first.
      const bitmap = await createImageBitmap(file).catch(() => {
        throw new Error(`"${file.name}" could not be read as an image.`);
      });
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Your browser could not create a canvas for this image.');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0);
      bytes = new Uint8Array(await (await canvasToBlob(canvas, 'image/jpeg', 0.92)).arrayBuffer());
      isPng = false;
    }
    const image = isPng ? await out.embedPng(bytes) : await out.embedJpg(bytes);
    if (fit === 'image') {
      const page = out.addPage([image.width, image.height]);
      page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    } else {
      const pageW = 595.28;
      const pageH = 841.89;
      const margin = 36;
      const scale = Math.min((pageW - margin * 2) / image.width, (pageH - margin * 2) / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      const page = out.addPage([pageW, pageH]);
      page.drawImage(image, { x: (pageW - w) / 2, y: (pageH - h) / 2, width: w, height: h });
    }
  }
  return [pdfResult(await out.save(), 'images.pdf', `${files.length} image(s), one per page.`)];
};

export const pdfWatermark: ToolHandler = async (files, opts) => {
  const file = needFile(files, 'a PDF');
  const text = (opts.text || '').trim() || 'FideTV';
  const { StandardFonts, rgb, degrees } = await loadPdfLib();
  const doc = await openWithPdfLib(file);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const opacity = clampNumber(opts.opacity, 18, 5, 60) / 100;
  const size = clampNumber(opts.size, 48, 16, 120);
  const clean = text.replace(/[^\x20-\x7E]/g, '');
  if (!clean) throw new Error('Type watermark text using plain letters and numbers.');
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const textWidth = font.widthOfTextAtSize(clean, size);
    page.drawText(clean, {
      x: width / 2 - textWidth / 2,
      y: height / 2,
      size,
      font,
      color: rgb(0.85, 0.05, 0.05),
      opacity,
      rotate: degrees(35),
    });
  }
  return [pdfResult(await doc.save(), `${baseName(file.name)}-watermarked.pdf`)];
};

export const pdfPageNumbers: ToolHandler = async (files, opts) => {
  const file = needFile(files, 'a PDF');
  const { StandardFonts, rgb } = await loadPdfLib();
  const doc = await openWithPdfLib(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const start = Math.round(clampNumber(opts.start, 1, 0, 100000));
  const position = opts.position || 'bottom-center';
  const format = opts.format || 'plain';
  const pages = doc.getPages();
  pages.forEach((page: any, index: number) => {
    const number = start + index;
    const label = format === 'of' ? `${number} / ${start + pages.length - 1}` : format === 'page' ? `Page ${number}` : `${number}`;
    const size = 10;
    const textWidth = font.widthOfTextAtSize(label, size);
    const { width, height } = page.getSize();
    const x = position.endsWith('right') ? width - 40 - textWidth : position.endsWith('left') ? 40 : (width - textWidth) / 2;
    const y = position.startsWith('top') ? height - 32 : 28;
    page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
  });
  return [pdfResult(await doc.save(), `${baseName(file.name)}-numbered.pdf`)];
};
