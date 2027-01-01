// Document, spreadsheet and presentation tools. All parsing happens locally.
import {
  ToolHandler, baseName, extOf, htmlDocument, needFile,
  plainTextToHtml, rejectLegacyOffice, textBlob, textToDocxBlob,
  textToPdfBytes, zipBlobs,
} from './common';

/** Convert an HTML fragment to structured plain text, keeping # headings. */
export function htmlToStructuredText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const lines: string[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) return;
    const el = node as HTMLElement;
    const tag = el.tagName?.toLowerCase();
    if (!tag) return;
    if (/^h[1-6]$/.test(tag)) {
      lines.push(`${'#'.repeat(Number(tag[1]))} ${el.textContent?.trim() || ''}`, '');
      return;
    }
    if (tag === 'p' || tag === 'li' || tag === 'blockquote') {
      const prefix = tag === 'li' ? '- ' : '';
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (text) lines.push(prefix + text, '');
      return;
    }
    if (tag === 'tr') {
      const cells = [...el.querySelectorAll('th,td')].map((c) => (c.textContent || '').trim());
      if (cells.length) lines.push(cells.join(' | '));
      return;
    }
    if (tag === 'br') { lines.push(''); return; }
    el.childNodes.forEach(walk);
  };
  doc.body.childNodes.forEach(walk);
  const text = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return text || (doc.body.textContent || '').trim();
}

async function markdownToHtml(md: string): Promise<string> {
  // @ts-ignore - dynamic import, types optional
  const { marked } = await import('marked');
  return marked.parse(md) as Promise<string>;
}

async function htmlToMarkdown(html: string): Promise<string> {
  // @ts-ignore - dynamic import, types optional
  const TurndownService = (await import('turndown')).default;
  return new TurndownService({ headingStyle: 'atx' }).turndown(html);
}

export const docxConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a Word document');
  rejectLegacyOffice(file);
  if (extOf(file.name) !== 'docx') throw new Error('Choose a .docx file for this tool.');
  progress('Reading the document…');
  // @ts-ignore - mammoth ships without full types for this entry
  const mammoth: any = (await import('mammoth')).default || (await import('mammoth'));
  const arrayBuffer = await file.arrayBuffer();
  const output = opts.output || 'pdf';
  const name = baseName(file.name);

  if (output === 'html' || output === 'md' || output === 'pdf') {
    const result = await mammoth.convertToHtml({ arrayBuffer });
    const bodyHtml: string = result.value || '';
    if (output === 'html') {
      return [{ blob: textBlob(htmlDocument(name, bodyHtml), 'text/html;charset=utf-8'), name: `${name}.html` }];
    }
    if (output === 'md') {
      return [{ blob: textBlob(await htmlToMarkdown(bodyHtml), 'text/markdown;charset=utf-8'), name: `${name}.md` }];
    }
    const text = htmlToStructuredText(bodyHtml);
    if (!text) throw new Error('No readable text was found in this document.');
    const bytes = await textToPdfBytes('', text);
    return [{
      blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }),
      name: `${name}.pdf`,
      note: 'Text-based PDF: wording, headings and lists are kept; exact Word layout, fonts and images are not.',
    }];
  }
  const raw = await mammoth.extractRawText({ arrayBuffer });
  const text = (raw.value || '').trim();
  if (!text) throw new Error('No readable text was found in this document.');
  return [{ blob: textBlob(text), name: `${name}.txt` }];
};

export const textConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a text, Markdown or HTML file');
  rejectLegacyOffice(file);
  const ext = extOf(file.name);
  const raw = await file.text();
  const name = baseName(file.name);
  const output = opts.output || 'pdf';
  progress('Converting…');

  // Normalise the input to HTML + structured text.
  let html: string;
  let structured: string;
  if (ext === 'html' || ext === 'htm') {
    const doc = new DOMParser().parseFromString(raw, 'text/html');
    html = doc.body.innerHTML;
    structured = htmlToStructuredText(raw);
  } else if (ext === 'md' || ext === 'markdown') {
    html = await markdownToHtml(raw);
    structured = htmlToStructuredText(html);
  } else {
    html = plainTextToHtml(raw);
    structured = raw.trim();
  }
  if (!structured && output !== 'html') throw new Error('That file appears to be empty.');

  if (output === 'pdf') {
    const bytes = await textToPdfBytes('', structured);
    return [{ blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }), name: `${name}.pdf` }];
  }
  if (output === 'docx') {
    return [{ blob: await textToDocxBlob('', structured), name: `${name}.docx` }];
  }
  if (output === 'html') {
    return [{ blob: textBlob(htmlDocument(name, html), 'text/html;charset=utf-8'), name: `${name}.html` }];
  }
  if (output === 'md') {
    const md = ext === 'md' || ext === 'markdown' ? raw : await htmlToMarkdown(html);
    return [{ blob: textBlob(md, 'text/markdown;charset=utf-8'), name: `${name}.md` }];
  }
  return [{ blob: textBlob(structured), name: `${name}.txt` }];
};

export const spreadsheetConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a spreadsheet');
  const ext = extOf(file.name);
  if (!['xlsx', 'xls', 'ods', 'csv', 'tsv'].includes(ext)) {
    throw new Error('Choose an .xlsx, .xls, .ods, .csv or .tsv file.');
  }
  progress('Reading the spreadsheet…');
  // @ts-ignore - dynamic import, types optional
  const XLSX: any = await import('xlsx');
  const workbook = ext === 'csv' || ext === 'tsv'
    ? XLSX.read(await file.text(), { type: 'string', FS: ext === 'tsv' ? '\t' : ',' })
    : XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' });
  const sheetNames: string[] = workbook.SheetNames || [];
  if (!sheetNames.length) throw new Error('No sheets were found in that file.');
  const name = baseName(file.name);
  const output = opts.output || 'xlsx';

  if (output === 'csv' || output === 'tsv') {
    const separator = output === 'tsv' ? '\t' : ',';
    const mime = output === 'tsv' ? 'text/tab-separated-values;charset=utf-8' : 'text/csv;charset=utf-8';
    if (sheetNames.length === 1) {
      const csv = XLSX.utils.sheet_to_csv(workbook.Sheets[sheetNames[0]], { FS: separator });
      return [{ blob: textBlob(csv, mime), name: `${name}.${output}` }];
    }
    const items = sheetNames.map((sheet: string) => ({
      name: `${name}-${sheet}.${output}`,
      blob: textBlob(XLSX.utils.sheet_to_csv(workbook.Sheets[sheet], { FS: separator }), mime),
    }));
    const zipped = await zipBlobs(items, `${name}-${output}.zip`);
    return [{ ...zipped, note: `${sheetNames.length} sheets, one ${output.toUpperCase()} file each.` }];
  }

  if (output === 'pdf') {
    const sections: string[] = [];
    for (const sheet of sheetNames) {
      const rows: any[][] = XLSX.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1, defval: '' });
      sections.push(`## ${sheet}`);
      for (const row of rows.slice(0, 500)) {
        sections.push(row.map((cell) => String(cell ?? '')).join(' | '));
      }
      if (rows.length > 500) sections.push(`…and ${rows.length - 500} more rows (not shown in this PDF).`);
      sections.push('');
    }
    const bytes = await textToPdfBytes(name, sections.join('\n'));
    return [{
      blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }),
      name: `${name}.pdf`,
      note: 'Simple table layout. Very wide sheets may wrap awkwardly — CSV keeps the data exact.',
    }];
  }

  const bookType = output === 'xls' ? 'xls' : output === 'ods' ? 'ods' : 'xlsx';
  const data: ArrayBuffer = XLSX.write(workbook, { bookType, type: 'array' });
  const mime = bookType === 'ods'
    ? 'application/vnd.oasis.opendocument.spreadsheet'
    : bookType === 'xls'
      ? 'application/vnd.ms-excel'
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  return [{ blob: new Blob([data], { type: mime }), name: `${name}.${bookType}` }];
};

/** Extract slide text (and optionally notes) from a .pptx by reading its XML. */
async function pptxSlides(file: File, includeNotes: boolean): Promise<{ title: string; lines: string[] }[]> {
  // @ts-ignore - dynamic import, types optional
  const JSZip = (await import('jszip')).default;
  const zip = await JSZip.loadAsync(await file.arrayBuffer()).catch(() => {
    throw new Error('That file could not be opened as a .pptx presentation.');
  });
  const slidePaths = Object.keys(zip.files)
    .filter((p) => /^ppt\/slides\/slide\d+\.xml$/.test(p))
    .sort((a, b) => Number(a.match(/(\d+)/)?.[1] || 0) - Number(b.match(/(\d+)/)?.[1] || 0));
  if (!slidePaths.length) throw new Error('No slides were found in that presentation.');

  const parseSlide = async (path: string): Promise<string[]> => {
    const xml = await zip.file(path).async('string');
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    const paragraphs = [...doc.getElementsByTagName('a:p')];
    const lines: string[] = [];
    for (const para of paragraphs) {
      const text = [...para.getElementsByTagName('a:t')].map((t) => t.textContent || '').join('').trim();
      if (text) lines.push(text);
    }
    return lines;
  };

  const slides: { title: string; lines: string[] }[] = [];
  for (let i = 0; i < slidePaths.length; i += 1) {
    const lines = await parseSlide(slidePaths[i]);
    const slide = { title: lines[0] || `Slide ${i + 1}`, lines: lines.slice(1) };
    if (includeNotes) {
      const notePath = `ppt/notesSlides/notesSlide${i + 1}.xml`;
      if (zip.file(notePath)) {
        const notes = await parseSlide(notePath);
        const useful = notes.filter((n) => n !== slide.title && !/^\d+$/.test(n));
        if (useful.length) slide.lines.push('', 'Notes:', ...useful);
      }
    }
    slides.push(slide);
  }
  return slides;
}

export const pptxConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a PowerPoint file');
  rejectLegacyOffice(file);
  if (extOf(file.name) !== 'pptx') throw new Error('Choose a .pptx file for this tool.');
  const name = baseName(file.name);
  const output = opts.output || 'text';
  progress('Reading the presentation…');

  if (output === 'images') {
    // Honest scope: we extract the pictures embedded in the file. Rendering
    // each slide exactly as PowerPoint would is not possible in the browser.
    // @ts-ignore - dynamic import, types optional
    const JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const mediaPaths = Object.keys(zip.files).filter((p) => /^ppt\/media\/.+\.(png|jpe?g|gif|webp|bmp)$/i.test(p));
    if (!mediaPaths.length) {
      throw new Error('This presentation has no embedded pictures to extract. Slide rendering is not available in the browser — use the text or PDF option instead.');
    }
    const items = [];
    for (const path of mediaPaths) {
      items.push({ name: path.split('/').pop() || 'image', blob: await zip.file(path).async('blob') });
    }
    const zipped = await zipBlobs(items, `${name}-images.zip`);
    return [{ ...zipped, note: `${items.length} embedded picture(s) extracted. These are the original images, not rendered slides.` }];
  }

  const slides = await pptxSlides(file, opts.notes === 'yes');
  const text = slides
    .map((slide, i) => [`Slide ${i + 1}: ${slide.title}`, ...slide.lines].join('\n'))
    .join('\n\n');
  if (output === 'pdf') {
    const structured = slides
      .map((slide, i) => [`## Slide ${i + 1}: ${slide.title}`, ...slide.lines].join('\n'))
      .join('\n\n');
    const bytes = await textToPdfBytes(name, structured);
    return [{
      blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }),
      name: `${name}.pdf`,
      note: 'Text-based PDF: slide wording is kept; design, layout and animations are not.',
    }];
  }
  return [{ blob: textBlob(text), name: `${name}.txt`, note: `${slides.length} slide(s) read.` }];
};

export const textToPptx: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a text or Markdown file');
  const raw = await file.text();
  const name = baseName(file.name);
  progress('Building slides…');

  // Split on # / ## headings or --- lines; fall back to paragraph chunks.
  const sections: { title: string; lines: string[] }[] = [];
  let current: { title: string; lines: string[] } | null = null;
  for (const rawLine of raw.replace(/\r\n?/g, '\n').split('\n')) {
    const line = rawLine.trim();
    const heading = line.match(/^#{1,2}\s+(.+)$/);
    if (heading || line === '---') {
      current = { title: heading ? heading[1].trim() : 'Slide', lines: [] };
      sections.push(current);
      continue;
    }
    if (!line) continue;
    if (!current) {
      current = { title: opts.title?.trim() || name, lines: [] };
      sections.push(current);
    }
    current.lines.push(line.replace(/^[-*]\s+/, '').replace(/^#{3,6}\s+/, ''));
  }
  const usable = sections.filter((s) => s.title || s.lines.length);
  if (!usable.length) throw new Error('That file appears to be empty.');

  // @ts-ignore - dynamic import, types optional
  const PptxGenJS = (await import('pptxgenjs')).default;
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: 'WIDE', width: 13.33, height: 7.5 });
  pptx.layout = 'WIDE';
  for (const section of usable) {
    const slide = pptx.addSlide();
    slide.background = { color: '0B0E13' };
    slide.addText(section.title || 'Slide', {
      x: 0.6, y: 0.4, w: 12.1, h: 1, fontSize: 32, bold: true, color: 'F5F7FA', fontFace: 'Arial',
    });
    if (section.lines.length) {
      slide.addText(
        section.lines.slice(0, 12).map((line) => ({ text: line, options: { bullet: true, breakLine: true } })),
        { x: 0.6, y: 1.7, w: 12.1, h: 5.2, fontSize: 20, color: 'D7DCE3', fontFace: 'Arial', valign: 'top' },
      );
    }
  }
  const blob = (await pptx.write({ outputType: 'blob' })) as Blob;
  return [{ blob, name: `${name}.pptx`, note: `${usable.length} slide(s) created. Start a new slide with a # heading or a --- line.` }];
};
