// Data format conversion (JSON / XML / YAML / CSV) and ZIP create/extract.
import {
  ToolHandler, baseName, extOf, needFile, needFiles, textBlob,
} from './common';

type Row = Record<string, unknown>;

function rowsToCsv(rows: Row[], separator = ','): string {
  if (!rows.length) return '';
  const headers: string[] = [];
  for (const row of rows) {
    for (const key of Object.keys(row)) if (!headers.includes(key)) headers.push(key);
  }
  const cell = (value: unknown): string => {
    if (value === null || value === undefined) return '';
    const text = typeof value === 'object' ? JSON.stringify(value) : String(value);
    return /[",\n]/.test(text) || text.includes(separator)
      ? `"${text.replace(/"/g, '""')}"`
      : text;
  };
  return [headers.join(separator), ...rows.map((row) => headers.map((h) => cell(row[h])).join(separator))].join('\n');
}

function parseCsv(text: string, separator = ','): Row[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  const src = text.replace(/\r\n?/g, '\n');
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === separator) { row.push(field); field = ''; }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else field += ch;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const clean = rows.filter((r) => r.some((c) => c.trim() !== ''));
  if (!clean.length) return [];
  const headers = clean[0].map((h, i) => h.trim() || `column_${i + 1}`);
  return clean.slice(1).map((r) => {
    const obj: Row = {};
    headers.forEach((h, i) => { obj[h] = r[i] ?? ''; });
    return obj;
  });
}

/** Coerce parsed data into table rows for CSV output, with an honest error. */
function asRows(data: unknown): Row[] {
  if (Array.isArray(data)) {
    if (data.every((item) => item && typeof item === 'object' && !Array.isArray(item))) return data as Row[];
    return data.map((value) => ({ value }));
  }
  if (data && typeof data === 'object') {
    // Common XML shape: { root: { item: [...] } } — unwrap one level.
    const values = Object.values(data as Row);
    if (values.length === 1 && Array.isArray(values[0])) return asRows(values[0]);
    return [data as Row];
  }
  throw new Error('This data is a single value, so it cannot become a CSV table. JSON, XML or YAML will work.');
}

export const dataConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a data file');
  const ext = extOf(file.name);
  const input = ['json', 'xml', 'yaml', 'yml', 'csv', 'tsv'].includes(ext) ? ext : opts.input;
  if (!input) throw new Error('Choose a .json, .xml, .yaml, .csv or .tsv file.');
  const output = opts.output || 'json';
  const name = baseName(file.name);
  const raw = await file.text();
  progress('Converting…');

  let data: unknown;
  try {
    if (input === 'json') data = JSON.parse(raw);
    else if (input === 'csv' || input === 'tsv') data = parseCsv(raw, input === 'tsv' ? '\t' : ',');
    else if (input === 'yaml' || input === 'yml') {
      // @ts-ignore - dynamic import, types optional
      const yaml: any = await import('js-yaml');
      data = yaml.load(raw);
    } else {
      // @ts-ignore - dynamic import, types optional
      const { XMLParser } = await import('fast-xml-parser');
      data = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' }).parse(raw);
    }
  } catch {
    throw new Error(`That file could not be read as ${input.toUpperCase()}. Check it for errors and try again.`);
  }
  if (data === undefined || data === null) throw new Error('That file appears to be empty.');

  if (output === 'json') {
    return [{ blob: textBlob(JSON.stringify(data, null, 2), 'application/json;charset=utf-8'), name: `${name}.json` }];
  }
  if (output === 'yaml') {
    // @ts-ignore - dynamic import, types optional
    const yaml: any = await import('js-yaml');
    return [{ blob: textBlob(yaml.dump(data), 'text/yaml;charset=utf-8'), name: `${name}.yaml` }];
  }
  if (output === 'xml') {
    // @ts-ignore - dynamic import, types optional
    const { XMLBuilder } = await import('fast-xml-parser');
    const builder = new XMLBuilder({ ignoreAttributes: false, attributeNamePrefix: '@_', format: true });
    const payload = Array.isArray(data) ? { root: { item: data } } : data;
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${builder.build(payload)}`;
    return [{ blob: textBlob(xml, 'application/xml;charset=utf-8'), name: `${name}.xml` }];
  }
  if (output === 'csv' || output === 'tsv') {
    const rows = asRows(data);
    const separator = output === 'tsv' ? '\t' : ',';
    const mime = output === 'tsv' ? 'text/tab-separated-values;charset=utf-8' : 'text/csv;charset=utf-8';
    return [{ blob: textBlob(rowsToCsv(rows, separator), mime), name: `${name}.${output}`, note: `${rows.length} row(s).` }];
  }
  throw new Error('Choose an output format.');
};

export const zipCreate: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'files to zip');
  // @ts-ignore - dynamic import, types optional
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  const used = new Map<string, number>();
  for (const file of files) {
    progress(`Adding ${file.name}…`);
    let entryName = file.name;
    const count = used.get(entryName) || 0;
    if (count > 0) {
      const dot = entryName.lastIndexOf('.');
      entryName = dot > 0 ? `${entryName.slice(0, dot)} (${count})${entryName.slice(dot)}` : `${entryName} (${count})`;
    }
    used.set(file.name, count + 1);
    zip.file(entryName, file);
  }
  const level = opts.level === 'store' ? 0 : 6;
  const blob = await zip.generateAsync(
    { type: 'blob', compression: level === 0 ? 'STORE' : 'DEFLATE', compressionOptions: { level } },
    (meta: any) => progress(`Zipping… ${Math.round(meta.percent)}%`),
  );
  const zipName = (opts.name || '').trim().replace(/[^\w\- ]/g, '') || 'fide-files';
  return [{ blob, name: `${zipName}.zip`, note: `${files.length} file(s) inside.` }];
};

export const zipExtract: ToolHandler = async (files, _opts, progress) => {
  const file = needFile(files, 'a ZIP file');
  // @ts-ignore - dynamic import, types optional
  const JSZip = (await import('jszip')).default;
  const zip = await JSZip.loadAsync(await file.arrayBuffer()).catch(() => {
    throw new Error('That file could not be opened as a ZIP archive. It may be damaged or password-protected.');
  });
  const entries = Object.values(zip.files).filter((entry: any) => !entry.dir);
  if (!entries.length) throw new Error('That ZIP file is empty.');
  if (entries.length > 200) {
    throw new Error(`That ZIP has ${entries.length} files. Extracting more than 200 at once would flood your downloads — split it into smaller archives first.`);
  }
  const results = [];
  for (let i = 0; i < entries.length; i += 1) {
    const entry: any = entries[i];
    progress(`Extracting ${entry.name} (${i + 1} of ${entries.length})…`);
    results.push({ blob: await entry.async('blob'), name: entry.name.split('/').pop() || entry.name });
  }
  return results;
};
