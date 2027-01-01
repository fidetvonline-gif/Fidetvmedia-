import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Download, Search, Upload, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { ToolsBanner } from '@/components/FeaturedBanners';
import { ToolArtwork } from '@/components/ToolArtwork';
import { ToolHandler, ToolResult, formatBytes } from '@/lib/tools/common';
import {
  imagesToPdf, pdfCompress, pdfDeletePages, pdfMerge, pdfPageCount, pdfPageNumbers,
  pdfReorder, pdfRotate, pdfSplit, pdfToImages, pdfToText, pdfToWord, pdfWatermark,
} from '@/lib/tools/pdf';
import {
  docxConvert, pptxConvert, spreadsheetConvert, textConvert, textToPptx,
} from '@/lib/tools/documents';
import { heicToJpg, imageCompress, imageConvert, imageResize } from '@/lib/tools/images';
import { dataConvert, zipCreate, zipExtract } from '@/lib/tools/data';
import {
  audioCompress, audioConvert, videoCompress, videoConvert, videoToMp3,
} from '@/lib/tools/media';

type OptionDef = {
  key: string;
  label: string;
  type: 'select' | 'text' | 'number';
  choices?: { value: string; label: string }[];
  defaultValue: string;
  placeholder?: string;
  help?: string;
};

type ToolDef = {
  id: string;
  name: string;
  description: string;
  category: string;
  keywords: string;
  accept: string;
  multiple?: boolean;
  fileHint: string;
  note?: string;
  options: OptionDef[];
  run: ToolHandler;
};

const rangeOption = (help: string): OptionDef => ({
  key: 'range', label: 'Pages', type: 'text', defaultValue: '', placeholder: 'All pages, or e.g. 1-3, 5', help,
});
const qualityOption = (def = '90'): OptionDef => ({
  key: 'quality', label: 'Quality (10–100)', type: 'number', defaultValue: def,
});

const TOOLS: ToolDef[] = [
  // ---- PDF ----
  {
    id: 'pdf-merge', name: 'Merge PDF', category: 'PDF',
    description: 'Combine two or more PDFs into one, in the order you choose them.',
    keywords: 'combine join pdfs together', accept: 'application/pdf,.pdf', multiple: true,
    fileHint: 'Choose 2 or more PDF files', options: [], run: pdfMerge,
  },
  {
    id: 'pdf-split', name: 'Split / extract PDF pages', category: 'PDF',
    description: 'Pull out a page range, or split every page into its own PDF.',
    keywords: 'extract pages separate range', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [
      { key: 'mode', label: 'How', type: 'select', defaultValue: 'range', choices: [
        { value: 'range', label: 'Extract a page range' },
        { value: 'each', label: 'Every page as its own PDF (ZIP)' },
      ] },
      rangeOption('For example 1-3, 5, 8-  (leave empty for all pages)'),
    ],
    run: pdfSplit,
  },
  {
    id: 'pdf-compress', name: 'Compress PDF', category: 'PDF',
    description: 'Make a PDF smaller by quality, or aim for a target size in KB.',
    keywords: 'reduce shrink size smaller kb', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    note: 'Pages are re-rendered as images, so selectable text is not kept. Best for scanned or image-heavy PDFs.',
    options: [
      { key: 'targetKb', label: 'Target size in KB (0 = use quality)', type: 'number', defaultValue: '0', help: 'For example 500 for about 500 KB' },
      { key: 'quality', label: 'Image quality (20–95)', type: 'number', defaultValue: '70' },
      { key: 'scale', label: 'Resolution in DPI (72–300)', type: 'number', defaultValue: '150' },
    ],
    run: pdfCompress,
  },
  {
    id: 'pdf-rotate', name: 'Rotate PDF pages', category: 'PDF',
    description: 'Turn all pages, or only the pages you list.',
    keywords: 'turn sideways upside down orientation', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [
      { key: 'angle', label: 'Rotate by', type: 'select', defaultValue: '90', choices: [
        { value: '90', label: '90° clockwise' }, { value: '180', label: '180°' }, { value: '-90', label: '90° anti-clockwise' },
      ] },
      rangeOption('Leave empty to rotate every page'),
    ],
    run: pdfRotate,
  },
  {
    id: 'pdf-delete-pages', name: 'Delete PDF pages', category: 'PDF',
    description: 'Remove the pages you list and keep the rest.',
    keywords: 'remove pages trim', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [{ ...rangeOption('For example 2, 4-6'), placeholder: 'e.g. 2, 4-6' }],
    run: pdfDeletePages,
  },
  {
    id: 'pdf-reorder', name: 'Reorder PDF pages', category: 'PDF',
    description: 'Move pages up or down into a new order.',
    keywords: 'arrange move order sort pages', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file', options: [], run: pdfReorder,
  },
  {
    id: 'pdf-to-images', name: 'PDF to JPG / PNG', category: 'PDF',
    description: 'Turn each page into an image. Several pages arrive as a ZIP.',
    keywords: 'pdf to jpg png image picture', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [
      { key: 'format', label: 'Image format', type: 'select', defaultValue: 'jpg', choices: [
        { value: 'jpg', label: 'JPG' }, { value: 'png', label: 'PNG' },
      ] },
      { key: 'scale', label: 'Resolution in DPI (72–400)', type: 'number', defaultValue: '200' },
      rangeOption('Leave empty for every page'),
    ],
    run: pdfToImages,
  },
  {
    id: 'pdf-to-text', name: 'PDF to text', category: 'PDF',
    description: 'Extract the selectable text from a PDF.',
    keywords: 'extract text txt copy', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    note: 'Scanned PDFs have no selectable text, so there is nothing to extract from them here.',
    options: [], run: pdfToText,
  },
  {
    id: 'pdf-to-word', name: 'PDF to Word', category: 'PDF',
    description: 'Build an editable .docx from the text in a PDF.',
    keywords: 'pdf to docx word editable', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    note: 'Text-based conversion: wording and paragraphs are kept, exact layout and images are not.',
    options: [], run: pdfToWord,
  },
  {
    id: 'images-to-pdf', name: 'Images to PDF', category: 'PDF',
    description: 'Put JPG, PNG or WebP images into one PDF, one image per page.',
    keywords: 'jpg png to pdf photos combine', accept: 'image/*,.heic,.heif', multiple: true,
    fileHint: 'Choose one or more images',
    options: [
      { key: 'fit', label: 'Page size', type: 'select', defaultValue: 'a4', choices: [
        { value: 'a4', label: 'A4 page, image fitted inside' },
        { value: 'image', label: 'Page matches each image' },
      ] },
    ],
    run: imagesToPdf,
  },
  {
    id: 'pdf-watermark', name: 'Add PDF watermark', category: 'PDF',
    description: 'Stamp text diagonally across every page.',
    keywords: 'stamp draft confidential mark', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [
      { key: 'text', label: 'Watermark text', type: 'text', defaultValue: 'FideTV', placeholder: 'e.g. DRAFT' },
      { key: 'opacity', label: 'Opacity % (5–60)', type: 'number', defaultValue: '18' },
      { key: 'size', label: 'Text size (16–120)', type: 'number', defaultValue: '48' },
    ],
    run: pdfWatermark,
  },
  {
    id: 'pdf-page-numbers', name: 'Add PDF page numbers', category: 'PDF',
    description: 'Number every page, top or bottom.',
    keywords: 'numbering footer pagination', accept: 'application/pdf,.pdf',
    fileHint: 'Choose a PDF file',
    options: [
      { key: 'position', label: 'Position', type: 'select', defaultValue: 'bottom-center', choices: [
        { value: 'bottom-center', label: 'Bottom centre' }, { value: 'bottom-right', label: 'Bottom right' },
        { value: 'bottom-left', label: 'Bottom left' }, { value: 'top-center', label: 'Top centre' },
        { value: 'top-right', label: 'Top right' }, { value: 'top-left', label: 'Top left' },
      ] },
      { key: 'format', label: 'Format', type: 'select', defaultValue: 'plain', choices: [
        { value: 'plain', label: '1, 2, 3…' }, { value: 'page', label: 'Page 1, Page 2…' }, { value: 'of', label: '1 / 10, 2 / 10…' },
      ] },
      { key: 'start', label: 'Start numbering at', type: 'number', defaultValue: '1' },
    ],
    run: pdfPageNumbers,
  },

  // ---- Documents ----
  {
    id: 'docx-convert', name: 'Word (DOCX) converter', category: 'Documents',
    description: 'Convert a .docx to PDF, HTML, Markdown or plain text.',
    keywords: 'docx to pdf html markdown text word', accept: '.docx,.doc',
    fileHint: 'Choose a .docx file',
    note: 'Old .doc files are not supported. Save as .docx in Word or Google Docs first. PDF output keeps wording and headings, not exact layout.',
    options: [
      { key: 'output', label: 'Convert to', type: 'select', defaultValue: 'pdf', choices: [
        { value: 'pdf', label: 'PDF' }, { value: 'html', label: 'HTML' },
        { value: 'md', label: 'Markdown' }, { value: 'text', label: 'Plain text' },
      ] },
    ],
    run: docxConvert,
  },
  {
    id: 'text-convert', name: 'Text / Markdown / HTML converter', category: 'Documents',
    description: 'Convert .txt, .md or .html files to PDF, Word, HTML, Markdown or text.',
    keywords: 'markdown html text to pdf docx word', accept: '.txt,.md,.markdown,.html,.htm,text/plain,text/markdown,text/html',
    fileHint: 'Choose a .txt, .md or .html file',
    options: [
      { key: 'output', label: 'Convert to', type: 'select', defaultValue: 'pdf', choices: [
        { value: 'pdf', label: 'PDF' }, { value: 'docx', label: 'Word (.docx)' },
        { value: 'html', label: 'HTML' }, { value: 'md', label: 'Markdown' }, { value: 'text', label: 'Plain text' },
      ] },
    ],
    run: textConvert,
  },
  {
    id: 'spreadsheet-convert', name: 'Spreadsheet converter', category: 'Documents',
    description: 'Convert between XLSX, XLS, ODS, CSV and TSV, or make a PDF.',
    keywords: 'excel xlsx xls ods csv tsv sheet to pdf', accept: '.xlsx,.xls,.ods,.csv,.tsv',
    fileHint: 'Choose a spreadsheet file',
    note: 'CSV/TSV hold one sheet each, so multi-sheet files arrive as a ZIP of one file per sheet.',
    options: [
      { key: 'output', label: 'Convert to', type: 'select', defaultValue: 'xlsx', choices: [
        { value: 'xlsx', label: 'Excel (.xlsx)' }, { value: 'xls', label: 'Excel 97 (.xls)' },
        { value: 'ods', label: 'OpenDocument (.ods)' }, { value: 'csv', label: 'CSV' },
        { value: 'tsv', label: 'TSV' }, { value: 'pdf', label: 'PDF' },
      ] },
    ],
    run: spreadsheetConvert,
  },
  {
    id: 'pptx-convert', name: 'PowerPoint (PPTX) converter', category: 'Documents',
    description: 'Extract slide text, make a text PDF, or pull out embedded pictures.',
    keywords: 'pptx powerpoint slides to text pdf images', accept: '.pptx,.ppt',
    fileHint: 'Choose a .pptx file',
    note: 'Old .ppt files are not supported. Save as .pptx first. This reads slide wording and embedded pictures — it cannot render slides exactly as PowerPoint does.',
    options: [
      { key: 'output', label: 'Convert to', type: 'select', defaultValue: 'text', choices: [
        { value: 'text', label: 'Plain text' }, { value: 'pdf', label: 'PDF (text-based)' },
        { value: 'images', label: 'Embedded pictures (ZIP)' },
      ] },
      { key: 'notes', label: 'Include speaker notes', type: 'select', defaultValue: 'no', choices: [
        { value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' },
      ] },
    ],
    run: pptxConvert,
  },
  {
    id: 'text-to-pptx', name: 'Text / Markdown to PowerPoint', category: 'Documents',
    description: 'Turn headings and lines into a simple .pptx deck.',
    keywords: 'markdown text to pptx slides presentation', accept: '.txt,.md,.markdown,text/plain,text/markdown',
    fileHint: 'Choose a .txt or .md file',
    note: 'Start each slide with a # heading, or separate slides with a --- line.',
    options: [
      { key: 'title', label: 'First slide title (if no heading)', type: 'text', defaultValue: '', placeholder: 'Optional' },
    ],
    run: textToPptx,
  },

  // ---- Images ----
  {
    id: 'image-convert', name: 'Image converter', category: 'Images',
    description: 'Convert between JPG, PNG and WebP. AVIF where your browser supports it.',
    keywords: 'jpg png webp avif convert format', accept: 'image/*,.heic,.heif', multiple: true,
    fileHint: 'Choose one or more images',
    options: [
      { key: 'format', label: 'Convert to', type: 'select', defaultValue: 'jpg', choices: [
        { value: 'jpg', label: 'JPG' }, { value: 'png', label: 'PNG' },
        { value: 'webp', label: 'WebP' }, { value: 'avif', label: 'AVIF (if browser supports it)' },
      ] },
      qualityOption('90'),
    ],
    run: imageConvert,
  },
  {
    id: 'heic-to-jpg', name: 'HEIC to JPG', category: 'Images',
    description: 'Convert iPhone HEIC/HEIF photos to JPG.',
    keywords: 'heic heif iphone photo to jpg', accept: '.heic,.heif,image/heic,image/heif', multiple: true,
    fileHint: 'Choose one or more HEIC photos',
    options: [qualityOption('90')],
    run: heicToJpg,
  },
  {
    id: 'image-compress', name: 'Compress image', category: 'Images',
    description: 'Shrink images by quality, or aim for a target size in KB.',
    keywords: 'reduce shrink size kb smaller photo', accept: 'image/*', multiple: true,
    fileHint: 'Choose one or more images',
    options: [
      { key: 'targetKb', label: 'Target size in KB (0 = use quality)', type: 'number', defaultValue: '0', help: 'For example 200 for about 200 KB' },
      { key: 'quality', label: 'Quality (10–100)', type: 'number', defaultValue: '80' },
      { key: 'format', label: 'Save as', type: 'select', defaultValue: 'jpg', choices: [
        { value: 'jpg', label: 'JPG' }, { value: 'webp', label: 'WebP' }, { value: 'png', label: 'PNG' },
      ] },
      { key: 'maxWidth', label: 'Max width in px (0 = keep)', type: 'number', defaultValue: '0' },
    ],
    run: imageCompress,
  },
  {
    id: 'image-resize', name: 'Resize image', category: 'Images',
    description: 'Set a new width; height follows the original shape.',
    keywords: 'resize width dimensions scale photo', accept: 'image/*', multiple: true,
    fileHint: 'Choose one or more images',
    options: [
      { key: 'width', label: 'New width in px', type: 'number', defaultValue: '1080' },
      { key: 'format', label: 'Save as', type: 'select', defaultValue: 'jpg', choices: [
        { value: 'jpg', label: 'JPG' }, { value: 'png', label: 'PNG' }, { value: 'webp', label: 'WebP' },
      ] },
      qualityOption('90'),
    ],
    run: imageResize,
  },

  // ---- Data & ZIP ----
  {
    id: 'data-convert', name: 'JSON / XML / YAML / CSV converter', category: 'Data & ZIP',
    description: 'Convert between JSON, XML, YAML, CSV and TSV.',
    keywords: 'json xml yaml yml csv tsv data convert', accept: '.json,.xml,.yaml,.yml,.csv,.tsv,application/json,text/csv',
    fileHint: 'Choose a data file',
    options: [
      { key: 'output', label: 'Convert to', type: 'select', defaultValue: 'json', choices: [
        { value: 'json', label: 'JSON' }, { value: 'xml', label: 'XML' },
        { value: 'yaml', label: 'YAML' }, { value: 'csv', label: 'CSV' }, { value: 'tsv', label: 'TSV' },
      ] },
    ],
    run: dataConvert,
  },
  {
    id: 'zip-create', name: 'Create ZIP', category: 'Data & ZIP',
    description: 'Pack several files into one .zip archive.',
    keywords: 'zip compress archive pack files', accept: '', multiple: true,
    fileHint: 'Choose the files to pack',
    options: [
      { key: 'name', label: 'ZIP file name', type: 'text', defaultValue: 'fide-files', placeholder: 'fide-files' },
      { key: 'level', label: 'Compression', type: 'select', defaultValue: 'normal', choices: [
        { value: 'normal', label: 'Normal' }, { value: 'store', label: 'None (faster, larger)' },
      ] },
    ],
    run: zipCreate,
  },
  {
    id: 'zip-extract', name: 'Extract ZIP', category: 'Data & ZIP',
    description: 'Unpack a .zip and download the files inside.',
    keywords: 'unzip extract archive open zip', accept: '.zip,application/zip',
    fileHint: 'Choose a ZIP file',
    note: 'Each file downloads separately. Archives with more than 200 files are refused so your downloads are not flooded.',
    options: [], run: zipExtract,
  },

  // ---- Audio & video ----
  {
    id: 'video-convert', name: 'Video converter (MP4 / WebM)', category: 'Audio & video',
    description: 'Convert video to MP4 or WebM, with optional width.',
    keywords: 'mp4 webm mov mkv avi video convert', accept: 'video/*,.mkv,.avi,.mov,.webm,.mp4',
    fileHint: 'Choose a video file',
    note: 'Runs on your device. The media engine (about 30 MB) downloads once, the first time you use an audio/video tool. Large videos take time and memory — keep this tab open.',
    options: [
      { key: 'format', label: 'Convert to', type: 'select', defaultValue: 'mp4', choices: [
        { value: 'mp4', label: 'MP4' }, { value: 'webm', label: 'WebM' },
      ] },
      { key: 'quality', label: 'Quality (16 best – 36 smallest)', type: 'number', defaultValue: '23' },
      { key: 'width', label: 'Width in px (0 = keep)', type: 'number', defaultValue: '0' },
    ],
    run: videoConvert,
  },
  {
    id: 'video-compress', name: 'Compress video', category: 'Audio & video',
    description: 'Make a video smaller for sharing: width, quality and audio bitrate.',
    keywords: 'reduce shrink video size whatsapp share', accept: 'video/*,.mkv,.avi,.mov,.webm,.mp4',
    fileHint: 'Choose a video file',
    note: 'Runs on your device. The media engine (about 30 MB) downloads once, the first time you use an audio/video tool. Large videos take time — keep this tab open.',
    options: [
      { key: 'width', label: 'Max width in px', type: 'number', defaultValue: '854', help: '854 is about 480p, 1280 is 720p' },
      { key: 'quality', label: 'Quality (18 best – 40 smallest)', type: 'number', defaultValue: '28' },
      { key: 'audioBitrate', label: 'Audio bitrate kbps', type: 'number', defaultValue: '96' },
    ],
    run: videoCompress,
  },
  {
    id: 'video-to-mp3', name: 'Video to MP3', category: 'Audio & video',
    description: 'Extract the audio from a video as an MP3.',
    keywords: 'extract audio mp3 from video song', accept: 'video/*,.mkv,.avi,.mov,.webm,.mp4',
    fileHint: 'Choose a video file',
    note: 'Runs on your device. The media engine (about 30 MB) downloads once, the first time you use an audio/video tool.',
    options: [
      { key: 'bitrate', label: 'Bitrate kbps', type: 'select', defaultValue: '192', choices: [
        { value: '128', label: '128' }, { value: '192', label: '192' }, { value: '256', label: '256' }, { value: '320', label: '320' },
      ] },
    ],
    run: videoToMp3,
  },
  {
    id: 'audio-convert', name: 'Audio converter', category: 'Audio & video',
    description: 'Convert between MP3, WAV, OGG and M4A.',
    keywords: 'mp3 wav ogg m4a audio convert', accept: 'audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac',
    fileHint: 'Choose an audio file',
    note: 'Runs on your device. The media engine (about 30 MB) downloads once, the first time you use an audio/video tool.',
    options: [
      { key: 'format', label: 'Convert to', type: 'select', defaultValue: 'mp3', choices: [
        { value: 'mp3', label: 'MP3' }, { value: 'wav', label: 'WAV' },
        { value: 'ogg', label: 'OGG' }, { value: 'm4a', label: 'M4A' },
      ] },
      { key: 'bitrate', label: 'Bitrate kbps (not WAV)', type: 'select', defaultValue: '192', choices: [
        { value: '96', label: '96' }, { value: '128', label: '128' }, { value: '192', label: '192' }, { value: '320', label: '320' },
      ] },
    ],
    run: audioConvert,
  },
  {
    id: 'audio-compress', name: 'Compress audio', category: 'Audio & video',
    description: 'Shrink an audio file by lowering its bitrate.',
    keywords: 'reduce shrink audio mp3 size bitrate', accept: 'audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac',
    fileHint: 'Choose an audio file',
    note: 'Runs on your device. The media engine (about 30 MB) downloads once, the first time you use an audio/video tool.',
    options: [
      { key: 'bitrate', label: 'Bitrate kbps', type: 'select', defaultValue: '96', choices: [
        { value: '48', label: '48 (voice)' }, { value: '64', label: '64' }, { value: '96', label: '96' },
        { value: '128', label: '128' }, { value: '192', label: '192' },
      ] },
      { key: 'format', label: 'Save as', type: 'select', defaultValue: 'mp3', choices: [
        { value: 'mp3', label: 'MP3' }, { value: 'm4a', label: 'M4A' },
      ] },
    ],
    run: audioCompress,
  },
];

const CATEGORIES = ['PDF', 'Documents', 'Images', 'Data & ZIP', 'Audio & video'];

type ResultItem = ToolResult & { url: string };

function defaultOptions(tool: ToolDef): Record<string, string> {
  return Object.fromEntries(tool.options.map((o) => [o.key, o.defaultValue]));
}

export default function Tools() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const id = new URLSearchParams(window.location.search).get('tool');
    return id && TOOLS.some((t) => t.id === id) ? id : null;
  });
  const [files, setFiles] = useState<File[]>([]);
  const [opts, setOpts] = useState<Record<string, string>>({});
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [results, setResults] = useState<ResultItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [pageOrder, setPageOrder] = useState<number[] | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = TOOLS.find((t) => t.id === selectedId) || null;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter((t) => `${t.name} ${t.description} ${t.keywords} ${t.category}`.toLowerCase().includes(q));
  }, [query]);

  const clearResults = () => {
    setResults((prev) => {
      prev.forEach((r) => URL.revokeObjectURL(r.url));
      return [];
    });
  };

  const selectTool = (tool: ToolDef) => {
    setSelectedId(tool.id);
    setFiles([]);
    setOpts(defaultOptions(tool));
    setError('');
    setProgress('');
    setPageOrder(null);
    clearResults();
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  useEffect(() => {
    if (selected && Object.keys(opts).length === 0 && selected.options.length) {
      setOpts(defaultOptions(selected));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // For the reorder tool, read the page count as soon as a file is chosen.
  useEffect(() => {
    let cancelled = false;
    if (selectedId === 'pdf-reorder' && files.length === 1) {
      setPageOrder(null);
      pdfPageCount(files[0])
        .then((count) => { if (!cancelled) setPageOrder(Array.from({ length: count }, (_, i) => i + 1)); })
        .catch(() => { if (!cancelled) setError('That file could not be opened as a PDF.'); });
    } else {
      setPageOrder(null);
    }
    return () => { cancelled = true; };
  }, [selectedId, files]);

  useEffect(() => () => { results.forEach((r) => URL.revokeObjectURL(r.url)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addFiles = (incoming: FileList | File[]) => {
    if (!selected) return;
    const list = [...incoming];
    if (!list.length) return;
    setFiles(selected.multiple ? [...files, ...list] : [list[0]]);
    setError('');
    clearResults();
  };

  const movePage = (index: number, direction: -1 | 1) => {
    if (!pageOrder) return;
    const target = index + direction;
    if (target < 0 || target >= pageOrder.length) return;
    const next = [...pageOrder];
    [next[index], next[target]] = [next[target], next[index]];
    setPageOrder(next);
  };

  const runTool = async () => {
    if (!selected || running) return;
    if (!files.length) {
      setError(`${selected.fileHint} first, then run the tool.`);
      return;
    }
    setRunning(true);
    setError('');
    setProgress('Starting…');
    clearResults();
    try {
      const runOpts = { ...opts };
      if (selected.id === 'pdf-reorder' && pageOrder) runOpts.order = pageOrder.join(',');
      const output = await selected.run(files, runOpts, setProgress);
      setResults(output.map((r) => ({ ...r, url: URL.createObjectURL(r.blob) })));
      setProgress('');
    } catch (err) {
      setProgress('');
      setError(err instanceof Error ? err.message : 'Something went wrong with that file. Try again, or try a different file.');
    } finally {
      setRunning(false);
    }
  };

  const inputSize = files.reduce((sum, f) => sum + f.size, 0);
  const outputSize = results.reduce((sum, r) => sum + r.blob.size, 0);

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Free File Tools – Convert & Compress PDF, Images, Audio, Video"
        description="Free online file converter and compressor by FideTV: merge, split and compress PDF, convert Word, Excel, images, HEIC, JSON, ZIP, MP3 and video. Files are processed in your browser and never uploaded."
        url="/tools"
        image="/og-tools.png"
      />
      <section className="py-8 md:py-12 border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <ToolsBanner />
          <label className="block mt-6 max-w-[520px]">
            <span className="sr-only">Search tools</span>
            <span className="flex items-center gap-2 border border-[#1E242E] rounded-lg bg-[#12161D] px-3 focus-within:border-[#E10600]">
              <Search className="w-4 h-4 shrink-0 text-[#9AA3AF]" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools — try “merge”, “heic”, “mp3”…"
                className="w-full bg-transparent py-3 text-base outline-none placeholder:text-[#6B7280]"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="shrink-0 text-[#9AA3AF] hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center">
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </span>
          </label>
        </div>
      </section>

      {selected && (
        <section className="py-8 border-b border-[#1E242E]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6" ref={panelRef}>
            <div className="border border-[#1E242E] rounded-lg bg-[#12161D] p-4 sm:p-6 scroll-mt-24">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display font-semibold text-xl">{selected.name}</h2>
                  <p className="text-sm text-[#9AA3AF] mt-1">{selected.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close tool"
                  className="shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9AA3AF] hover:text-white"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {selected.note && <p className="text-sm text-[#9AA3AF] mt-3 leading-relaxed">{selected.note}</p>}

              <div
                role="button"
                tabIndex={0}
                aria-label={selected.fileHint}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); } }}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
                className={`mt-5 border border-dashed rounded-lg px-4 py-8 text-center cursor-pointer transition-colors ${dragOver ? 'border-[#E10600] bg-[#171D27]' : 'border-[#2A323E] hover:bg-[#171D27]'}`}
              >
                <Upload className="w-6 h-6 mx-auto text-[#9AA3AF]" aria-hidden="true" />
                <p className="mt-2 font-medium">{selected.fileHint}</p>
                <p className="text-sm text-[#9AA3AF] mt-1">Tap to choose, or drop {selected.multiple ? 'files' : 'a file'} here. Processed on this device.</p>
              </div>
              <input
                ref={inputRef}
                type="file"
                accept={selected.accept}
                multiple={Boolean(selected.multiple)}
                className="hidden"
                onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }}
              />

              {files.length > 0 && (
                <ul className="mt-4 divide-y divide-[#1E242E] border border-[#1E242E] rounded-lg">
                  {files.map((file, index) => (
                    <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">{file.name}</span>
                        <span className="block text-xs text-[#9AA3AF]">{formatBytes(file.size)}</span>
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => { setFiles(files.filter((_, i) => i !== index)); clearResults(); }}
                        className="shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9AA3AF] hover:text-white"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {selected.id === 'pdf-reorder' && files.length === 1 && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Page order</p>
                  {pageOrder ? (
                    <ol className="divide-y divide-[#1E242E] border border-[#1E242E] rounded-lg">
                      {pageOrder.map((page, index) => (
                        <li key={`${page}-${index}`} className="flex items-center justify-between gap-3 px-3 py-1">
                          <span className="text-sm">Page {page}</span>
                          <span className="flex">
                            <button type="button" aria-label={`Move page ${page} up`} disabled={index === 0} onClick={() => movePage(index, -1)} className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9AA3AF] hover:text-white disabled:opacity-30">
                              <ChevronUp className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button type="button" aria-label={`Move page ${page} down`} disabled={index === pageOrder.length - 1} onClick={() => movePage(index, 1)} className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9AA3AF] hover:text-white disabled:opacity-30">
                              <ChevronDown className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-sm text-[#9AA3AF]">Reading pages…</p>
                  )}
                </div>
              )}

              {selected.options.length > 0 && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {selected.options.map((option) => (
                    <label key={option.key} className="block">
                      <span className="block text-sm font-medium mb-1">{option.label}</span>
                      {option.type === 'select' ? (
                        <select
                          value={opts[option.key] ?? option.defaultValue}
                          onChange={(e) => setOpts({ ...opts, [option.key]: e.target.value })}
                          className="w-full border border-[#2A323E] rounded-lg bg-[#0B0E13] px-3 py-3 text-base outline-none focus:border-[#E10600]"
                        >
                          {option.choices?.map((choice) => (
                            <option key={choice.value} value={choice.value}>{choice.label}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={option.type}
                          inputMode={option.type === 'number' ? 'numeric' : undefined}
                          value={opts[option.key] ?? option.defaultValue}
                          placeholder={option.placeholder}
                          onChange={(e) => setOpts({ ...opts, [option.key]: e.target.value })}
                          className="w-full border border-[#2A323E] rounded-lg bg-[#0B0E13] px-3 py-3 text-base outline-none focus:border-[#E10600] placeholder:text-[#6B7280]"
                        />
                      )}
                      {option.help && <span className="block text-xs text-[#9AA3AF] mt-1">{option.help}</span>}
                    </label>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={runTool}
                disabled={running}
                className="mt-6 w-full sm:w-auto min-h-[48px] px-6 rounded-lg bg-[#E10600] text-white font-semibold hover:bg-[#B90500] disabled:opacity-50 transition-colors"
              >
                {running ? 'Working…' : 'Run tool'}
              </button>

              {progress && <p className="text-sm text-[#9AA3AF] mt-3" role="status">{progress}</p>}
              {error && (
                <p className="text-sm mt-4 border border-[#E10600] rounded-lg px-3 py-3 leading-relaxed" role="alert">{error}</p>
              )}

              {results.length > 0 && (
                <div className="mt-6 border-t border-[#1E242E] pt-5">
                  <p className="text-sm text-[#9AA3AF]">
                    Before: <span className="text-[#F5F7FA] font-medium">{formatBytes(inputSize)}</span>
                    {'  →  '}After: <span className="text-[#F5F7FA] font-medium">{formatBytes(outputSize)}</span>
                    {inputSize > 0 && outputSize !== inputSize && (
                      <span> ({outputSize < inputSize ? `${Math.round((1 - outputSize / inputSize) * 100)}% smaller` : `${Math.round((outputSize / inputSize - 1) * 100)}% larger`})</span>
                    )}
                  </p>
                  <ul className="mt-3 divide-y divide-[#1E242E] border border-[#1E242E] rounded-lg">
                    {results.map((result, index) => (
                      <li key={`${result.name}-${index}`} className="px-3 py-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-medium">{result.name}</span>
                            <span className="block text-xs text-[#9AA3AF]">{formatBytes(result.blob.size)}</span>
                          </span>
                          <a
                            href={result.url}
                            download={result.name}
                            className="shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#E10600] text-white text-sm font-semibold hover:bg-[#B90500] transition-colors"
                          >
                            <Download className="w-4 h-4" aria-hidden="true" /> Download
                          </a>
                        </div>
                        {result.note && <p className="text-xs text-[#9AA3AF] mt-2 leading-relaxed">{result.note}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {visible.length === 0 && (
        <section className="py-10">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <p className="text-[#9AA3AF]">No tool matches “{query}”. Try a file type, like PDF, HEIC, Excel or MP3.</p>
          </div>
        </section>
      )}


      <section className="py-10 border-b border-[#1E242E]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="font-display font-semibold text-lg mb-4">Business &amp; everyday</h2>
          <ul className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ['cv-builder', 'CV Builder', 'Build a clean CV and download it as PDF.'],
              ['invoice-maker', 'Invoice & Receipt Maker', 'Invoice or receipt in naira, downloaded as PDF.'],
              ['whatsapp-link', 'WhatsApp Link & QR Code', 'Tap-to-chat link and QR code for your business number.'],
              ['passport-photo', 'Passport Photo Resizer', 'Crop to 35 × 45 mm and shrink to the KB limit for forms.'],
            ].map(([id, name, description]) => (
              <li key={id}>
                <Link to={`/tools/${id}`} className="group block w-full h-full overflow-hidden rounded-[4px] border border-[#1E242E] bg-[#12161D] text-left transition-colors hover:border-[#9AA3AF]">
                  <ToolArtwork id={id} name={name} />
                  <span className="block px-4 py-4">
                    <span className="font-medium">{name}</span>
                    <span className="block text-sm leading-relaxed text-[#9AA3AF] mt-1">{description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {CATEGORIES.map((category) => {
        const tools = visible.filter((t) => t.category === category);
        if (!tools.length) return null;
        return (
          <section key={category} className="py-10 border-b border-[#1E242E]">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
              <h2 className="font-display font-semibold text-lg mb-4">{category}</h2>
              <ul className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.map((tool) => (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => selectTool(tool)}
                      aria-pressed={selectedId === tool.id}
                      className={`group block w-full h-full overflow-hidden rounded-[4px] border text-left transition-colors hover:border-[#9AA3AF] ${selectedId === tool.id ? 'border-[#E10600] bg-[#12161D]' : 'border-[#1E242E] bg-[#12161D]'}`}
                    >
                      <ToolArtwork id={tool.id} name={tool.name} />
                      <span className="block px-4 py-4">
                        <span className={`flex items-center justify-between gap-3 font-medium ${selectedId === tool.id ? 'text-[#FF4D42]' : ''}`}>
                          <span>{tool.name}</span>
                          <ChevronDown className="w-5 h-5 shrink-0 text-[#9AA3AF] -rotate-90 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                        <span className="block text-sm leading-relaxed text-[#9AA3AF] mt-1">{tool.description}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="py-10">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <h2 className="font-display font-semibold text-lg mb-3">Good to know</h2>
          <div className="text-sm text-[#9AA3AF] leading-relaxed space-y-2 max-w-[680px]">
            <p>Everything runs in your browser, so your files stay on your device. The only download is the tool code itself — and, for audio/video, a media engine fetched once.</p>
            <p>Old .doc and .ppt files cannot be opened here; save them as .docx or .pptx first. Scanned PDFs have no selectable text, so text and Word extraction will come up empty for them.</p>
            <p>Very large files are limited by your device memory. If a conversion fails, try a smaller file or a lower quality setting.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
