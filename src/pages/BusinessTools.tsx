import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { SEO } from '@/components/SEO';

const input = 'w-full border border-[#2A323E] rounded-[4px] bg-[#0B0E13] px-3 py-3 text-base outline-none focus:border-[#E10600]';
const label = 'block text-sm font-medium mb-1';
const btn = 'bg-[#E10600] text-white font-medium px-5 py-3 rounded-[4px] min-h-[44px] hover:bg-[#B80500]';

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function textPdf(title: string, lines: string[], file: string) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([595, 842]);
  let y = 790;
  const draw = (text: string, size = 11, f = font) => {
    for (const part of text.split('\n')) {
      if (y < 50) { page = doc.addPage([595, 842]); y = 790; }
      page.drawText(part.slice(0, 110), { x: 50, y, size, font: f, color: rgb(0.07, 0.09, 0.11) });
      y -= size + 7;
    }
  };
  draw(title, 20, bold); y -= 6;
  page.drawRectangle({ x: 50, y: y + 8, width: 42, height: 3, color: rgb(0.88, 0.02, 0) });
  y -= 14;
  lines.forEach((l) => draw(l, l.startsWith('## ') ? 13 : 11, l.startsWith('## ') ? bold : font));
  const bytes = await doc.save();
  download(new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' }), file);
}

function Shell({ title, desc, url, children }: { title: string; desc: string; url: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO title={`${title} – Free | FideTV Tools`} description={desc} url={url} image="/og-tools.png" />
      <section className="py-8 md:py-12 border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <p className="text-sm text-[#9AA3AF]"><Link className="underline" to="/tools">Free File Tools</Link></p>
          <div className="w-10 h-[3px] bg-[#E10600] mt-4" />
          <h1 className="font-display font-bold text-3xl md:text-4xl mt-4">{title}</h1>
          <p className="text-[#9AA3AF] mt-2 max-w-[620px]">{desc} Everything runs in your browser — nothing you type or upload is sent to us.</p>
        </div>
      </section>
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-8">{children}</section>
    </div>
  );
}

function CvBuilder() {
  const [f, setF] = useState({ name: '', role: '', phone: '', email: '', location: '', summary: '', experience: '', education: '', skills: '' });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const make = () => textPdf(f.name || 'Curriculum Vitae', [
    f.role, [f.phone, f.email, f.location].filter(Boolean).join('  |  '), '',
    '## Summary', f.summary, '', '## Experience', f.experience, '',
    '## Education', f.education, '', '## Skills', f.skills,
  ], `${(f.name || 'cv').replace(/\s+/g, '-').toLowerCase()}-cv.pdf`);
  return (
    <Shell title="CV Builder" desc="Build a clean one-page CV and download it as PDF, free." url="/tools/cv-builder">
      <div className="grid gap-4 sm:grid-cols-2">
        {([['name', 'Full name'], ['role', 'Job title you want'], ['phone', 'Phone (WhatsApp)'], ['email', 'Email'], ['location', 'City, State']] as const).map(([k, l]) => (
          <label key={k}><span className={label}>{l}</span><input className={input} value={f[k]} onChange={set(k)} /></label>
        ))}
      </div>
      {([['summary', 'Summary — 2 or 3 lines about you'], ['experience', 'Experience — one job per line: Role, Company, Years, what you did'], ['education', 'Education — one per line'], ['skills', 'Skills — separated by commas']] as const).map(([k, l]) => (
        <label key={k} className="block mt-4"><span className={label}>{l}</span>
          <textarea className={input} rows={k === 'summary' ? 3 : 5} value={f[k]} onChange={set(k)} /></label>
      ))}
      <button type="button" className={`${btn} mt-6`} onClick={make}>Download CV as PDF</button>
      <p className="text-sm text-[#9AA3AF] mt-3">Tip: keep it honest and specific. Employers check certificates and referees.</p>
    </Shell>
  );
}

function Invoice() {
  const [f, setF] = useState({ business: '', customer: '', number: '001', kind: 'Invoice', notes: 'Payment by bank transfer. Thank you for your business.' });
  const [items, setItems] = useState([{ name: '', qty: '1', price: '' }]);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const total = items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.price) || 0), 0);
  const naira = (n: number) => `NGN ${n.toLocaleString('en-NG')}`;
  const make = () => textPdf(`${f.kind} ${f.number}`, [
    f.business, '', `Billed to: ${f.customer}`, `Date: ${new Date().toLocaleDateString('en-NG')}`, '',
    '## Items',
    ...items.filter((i) => i.name).map((i) => `${i.name}  x${i.qty}  —  ${naira((Number(i.qty) || 0) * (Number(i.price) || 0))}`),
    '', `## Total: ${naira(total)}`, '', f.notes,
  ], `${f.kind.toLowerCase()}-${f.number}.pdf`);
  return (
    <Shell title="Invoice & Receipt Maker" desc="Make a clean invoice or receipt in naira and download it as PDF, free." url="/tools/invoice-maker">
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className={label}>Your business name</span><input className={input} value={f.business} onChange={set('business')} /></label>
        <label><span className={label}>Customer name</span><input className={input} value={f.customer} onChange={set('customer')} /></label>
        <label><span className={label}>Document</span>
          <select className={input} value={f.kind} onChange={set('kind')}><option>Invoice</option><option>Receipt</option></select></label>
        <label><span className={label}>Number</span><input className={input} value={f.number} onChange={set('number')} /></label>
      </div>
      <h2 className="font-display font-semibold text-lg mt-8 mb-3">Items</h2>
      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-[1fr_70px_110px] gap-2 mb-2">
          <input className={input} placeholder="Item or service" value={item.name}
            onChange={(e) => setItems(items.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} />
          <input className={input} inputMode="numeric" placeholder="Qty" value={item.qty}
            onChange={(e) => setItems(items.map((x, j) => j === i ? { ...x, qty: e.target.value } : x))} />
          <input className={input} inputMode="numeric" placeholder="Price ₦" value={item.price}
            onChange={(e) => setItems(items.map((x, j) => j === i ? { ...x, price: e.target.value } : x))} />
        </div>
      ))}
      <button type="button" className="text-sm underline" onClick={() => setItems([...items, { name: '', qty: '1', price: '' }])}>Add another item</button>
      <p className="font-display font-bold text-xl mt-6">Total: ₦{total.toLocaleString('en-NG')}</p>
      <label className="block mt-4"><span className={label}>Notes (bank details, thank-you message)</span>
        <textarea className={input} rows={2} value={f.notes} onChange={set('notes')} /></label>
      <button type="button" className={`${btn} mt-6`} onClick={make}>Download {f.kind.toLowerCase()} as PDF</button>
    </Shell>
  );
}

function WhatsappLink() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('Hello, I saw your page on FideTV. I want to ask about…');
  const [qr, setQr] = useState('');
  const digits = phone.replace(/\D/g, '').replace(/^0/, '234');
  const link = digits.length >= 10 ? `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}` : '';
  useEffect(() => {
    if (!link) { setQr(''); return; }
    QRCode.toDataURL(link, { width: 512, margin: 2 }).then(setQr).catch(() => setQr(''));
  }, [link]);
  return (
    <Shell title="WhatsApp Link & QR Code Generator" desc="Turn your WhatsApp number into a tap-to-chat link and a QR code for your shop, flyer or status." url="/tools/whatsapp-link">
      <label className="block max-w-[420px]"><span className={label}>WhatsApp number</span>
        <input className={input} inputMode="tel" placeholder="0803 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
      <label className="block mt-4 max-w-[620px]"><span className={label}>Pre-filled message (optional)</span>
        <textarea className={input} rows={2} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
      {link && (
        <div className="mt-6">
          <p className="text-sm text-[#9AA3AF]">Your link:</p>
          <p className="break-all font-medium mt-1">{link}</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <button type="button" className={btn} onClick={() => navigator.clipboard?.writeText(link)}>Copy link</button>
            <a className="border border-[#2A323E] px-5 py-3 rounded-[4px] min-h-[44px] inline-flex items-center" href={link} target="_blank" rel="noreferrer">Test it</a>
          </div>
          {qr && (
            <div className="mt-8">
              <img src={qr} alt="QR code for your WhatsApp link" className="w-52 h-52 bg-white p-2" />
              <button type="button" className="block underline text-sm mt-3"
                onClick={() => fetch(qr).then((r) => r.blob()).then((b) => download(b, 'whatsapp-qr.png'))}>
                Download QR code (PNG)
              </button>
            </div>
          )}
        </div>
      )}
      <p className="text-sm text-[#9AA3AF] mt-6">Only share a number you want customers to message. The QR code is made on your device.</p>
    </Shell>
  );
}

function PassportPhoto() {
  const [preview, setPreview] = useState('');
  const [sizeKb, setSizeKb] = useState('50');
  const [note, setNote] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onFile = (file: File) => {
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      canvas.width = 413; canvas.height = 531; // 35x45mm at 300dpi
      const ctx = canvas.getContext('2d')!;
      const scale = Math.max(413 / img.width, 531 / img.height);
      const w = img.width * scale, h = img.height * scale;
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 413, 531);
      ctx.drawImage(img, (413 - w) / 2, Math.min(0, (531 - h) / 4), w, h);
      setPreview(canvas.toDataURL('image/jpeg', 0.92));
      setNote('Cropped to 35 × 45 mm (413 × 531 px). Check your face is centred and fully visible before downloading.');
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };

  const save = () => {
    const canvas = canvasRef.current!;
    const target = (Number(sizeKb) || 0) * 1024;
    let quality = 0.92;
    const attempt = () => canvas.toBlob((blob) => {
      if (!blob) return;
      if (target && blob.size > target && quality > 0.3) { quality -= 0.08; attempt(); return; }
      download(blob, 'passport-photo.jpg');
      setNote(`Downloaded at ${Math.round(blob.size / 1024)} KB.`);
    }, 'image/jpeg', quality);
    attempt();
  };

  return (
    <Shell title="Passport Photo Resizer" desc="Crop a photo to passport size (35 × 45 mm) and shrink it to the KB limit for JAMB, NYSC and job forms." url="/tools/passport-photo">
      <label className="block max-w-[420px]"><span className={label}>Choose your photo</span>
        <input className={input} type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} /></label>
      <canvas ref={canvasRef} className="hidden" />
      {preview && <img src={preview} alt="Passport photo preview" className="mt-6 w-[180px] border border-[#2A323E]" />}
      {note && <p className="text-sm text-[#9AA3AF] mt-3">{note}</p>}
      <label className="block mt-6 max-w-[260px]"><span className={label}>Maximum size in KB (0 = best quality)</span>
        <input className={input} inputMode="numeric" value={sizeKb} onChange={(e) => setSizeKb(e.target.value)} /></label>
      <button type="button" className={`${btn} mt-6`} disabled={!preview} onClick={save}>Download passport photo</button>
      <p className="text-sm text-[#9AA3AF] mt-3">Use a plain background and face the camera. This tool crops and resizes only — it does not change your background, and forms may still reject photos that break their rules.</p>
    </Shell>
  );
}

export default function BusinessTools() {
  const { tool } = useParams();
  if (tool === 'cv-builder') return <CvBuilder />;
  if (tool === 'invoice-maker') return <Invoice />;
  if (tool === 'whatsapp-link') return <WhatsappLink />;
  if (tool === 'passport-photo') return <PassportPhoto />;
  return <CvBuilder />;
}
