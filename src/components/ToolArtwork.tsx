import React from 'react';

// Original flat SVG scenes for every tool card. Each scene portrays
// the action itself (files merging, shrinking, converting), drawn in
// the site palette: dark ground, paper-white files, one red accent.

const RED = '#E10600';
const PAPER = '#F5F7FA';
const MUTED = '#9AA3AF';
const LINE = '#2A323E';
const PANEL = '#171D27';
const BLUE = '#5B6675';
const GREEN = '#6B7684';
const AMBER = '#E10600';

function Doc({ x, y, w = 74, h = 96, label, color = RED, rotate = 0, lines = 3 }: {
  x: number; y: number; w?: number; h?: number; label: string; color?: string; rotate?: number; lines?: number;
}) {
  return (
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={PAPER} />
      <path d={`M${x + w - 18} ${y} h13 a5 5 0 0 1 5 5 v13 z`} fill="#D8DEE7" />
      <rect x={x + 10} y={y + 12} width={Math.min(w - 20, 42)} height={17} rx={3} fill={color} />
      <text x={x + 10 + Math.min(w - 20, 42) / 2} y={y + 24.5} textAnchor="middle" fontSize={label.length > 4 ? 9 : 11} fontWeight={700} fill="#fff" fontFamily="inherit">{label}</text>
      {Array.from({ length: lines }).map((_, i) => (
        <rect key={i} x={x + 10} y={y + 40 + i * 13} width={w - 20 - (i % 2) * 14} height={5} rx={2.5} fill="#C4CCD8" />
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - 11 * Math.cos(angle - 0.45);
  const hy = y2 - 11 * Math.sin(angle - 0.45);
  const hx2 = x2 - 11 * Math.cos(angle + 0.45);
  const hy2 = y2 - 11 * Math.sin(angle + 0.45);
  return (
    <g stroke={RED} strokeWidth={5} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={`M${hx} ${hy} L${x2} ${y2} L${hx2} ${hy2}`} />
    </g>
  );
}

function Picture({ x, y, w = 104, h = 82, label }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#232B36" />
      <circle cx={x + w * 0.72} cy={y + h * 0.3} r={Math.min(w, h) * 0.13} fill={AMBER} />
      <path d={`M${x} ${y + h} L${x + w * 0.36} ${y + h * 0.42} L${x + w * 0.58} ${y + h * 0.68} L${x + w * 0.76} ${y + h * 0.5} L${x + w} ${y + h} Z`} fill={GREEN} />
      {label && (
        <>
          <rect x={x + 8} y={y + 8} width={44} height={18} rx={3} fill={RED} />
          <text x={x + 30} y={y + 21} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">{label}</text>
        </>
      )}
    </g>
  );
}

function Sheet({ x, y, w = 104, h = 88, label = 'XLSX' }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={PAPER} />
      <rect x={x} y={y} width={w} height={22} rx={5} fill={GREEN} />
      <text x={x + 10} y={y + 15.5} fontSize={11} fontWeight={700} fill="#fff">{label}</text>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}-${c}`} x={x + 8 + c * ((w - 16) / 3)} y={y + 30 + r * ((h - 38) / 3)} width={(w - 16) / 3 - 4} height={(h - 38) / 3 - 4} rx={2} fill={r === 0 ? '#BFD9CC' : '#E3E9F0'} />
      )))}
    </g>
  );
}

function Slide({ x, y, w = 116, h = 84, label = 'PPTX' }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={PAPER} />
      <rect x={x} y={y} width={w} height={20} rx={6} fill={AMBER} />
      <text x={x + 10} y={y + 14.5} fontSize={11} fontWeight={700} fill="#fff">{label}</text>
      <rect x={x + 12} y={y + h - 18 - 34} width={16} height={34} fill={RED} />
      <rect x={x + 36} y={y + h - 18 - 50} width={16} height={50} fill={BLUE} />
      <rect x={x + 60} y={y + h - 18 - 26} width={16} height={26} fill={GREEN} />
      <rect x={x + 84} y={y + 32} width={w - 96} height={6} rx={3} fill="#C4CCD8" />
      <rect x={x + 84} y={y + 46} width={w - 104} height={6} rx={3} fill="#C4CCD8" />
    </g>
  );
}

function VideoFrame({ x, y, w = 124, h = 86, label = 'MP4' }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill="#0B0E13" stroke={LINE} strokeWidth={2} />
      <path d={`M${x} ${y + h} L${x + w * 0.34} ${y + h * 0.45} L${x + w * 0.55} ${y + h * 0.68} L${x + w * 0.74} ${y + h * 0.5} L${x + w} ${y + h} Z`} fill="#243447" />
      <circle cx={x + w / 2} cy={y + h / 2 - 6} r={17} fill={RED} />
      <path d={`M${x + w / 2 - 5} ${y + h / 2 - 15} L${x + w / 2 + 9} ${y + h / 2 - 6} L${x + w / 2 - 5} ${y + h / 2 + 3} Z`} fill="#fff" />
      <rect x={x + 10} y={y + h - 16} width={w - 20} height={5} rx={2.5} fill={LINE} />
      <rect x={x + 10} y={y + h - 16} width={(w - 20) * 0.45} height={5} rx={2.5} fill={RED} />
      <rect x={x + 8} y={y + 8} width={42} height={18} rx={3} fill={PAPER} />
      <text x={x + 29} y={y + 21} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0B0E13">{label}</text>
    </g>
  );
}

function Wave({ x, y, w = 110, label = 'MP3', color = RED }: { x: number; y: number; w?: number; label?: string; color?: string }) {
  const heights = [18, 34, 52, 30, 62, 44, 24, 54, 36, 20];
  return (
    <g>
      <rect x={x} y={y} width={w} height={82} rx={7} fill={PAPER} />
      <rect x={x + 9} y={y + 8} width={42} height={18} rx={3} fill={color} />
      <text x={x + 30} y={y + 21} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">{label}</text>
      {heights.map((h, i) => (
        <rect key={i} x={x + 12 + i * ((w - 24) / heights.length)} y={y + 74 - h * 0.62} width={5} height={h * 0.62} rx={2.5} fill={i % 3 === 0 ? RED : '#8FA0B5'} />
      ))}
    </g>
  );
}

function ZipBox({ x, y, w = 108, h = 88 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y + 12} width={w} height={h - 12} rx={7} fill={AMBER} />
      <path d={`M${x} ${y + 24} v-7 a7 7 0 0 1 7-7 h34 l10 14 z`} fill="#B97E1D" />
      <line x1={x + w / 2} y1={y + 12} x2={x + w / 2} y2={y + h} stroke="#8A5E12" strokeWidth={4} strokeDasharray="5 5" />
      <rect x={x + w / 2 - 24} y={y + h - 30} width={48} height={19} rx={3} fill="#0B0E13" />
      <text x={x + w / 2} y={y + h - 16.5} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff">ZIP</text>
    </g>
  );
}

function SizeTag({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={text.length * 8.4 + 16} height={22} rx={4} fill="#0B0E13" stroke={LINE} />
      <text x={x + (text.length * 8.4 + 16) / 2} y={y + 15.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAPER}>{text}</text>
    </g>
  );
}

function Scene({ id }: { id: string }) {
  switch (id) {
    case 'pdf-merge':
      return (<>
        <Doc x={34} y={48} w={62} h={84} label="PDF" rotate={-7} lines={2} />
        <Doc x={92} y={72} w={62} h={84} label="PDF" rotate={6} lines={2} />
        <Arrow x1={168} y1={112} x2={218} y2={112} />
        <Doc x={238} y={42} w={92} h={126} label="PDF" lines={4} />
        <path d="M258 150 h52 M284 137 v26" stroke={RED} strokeWidth={6} strokeLinecap="round" />
      </>);
    case 'pdf-split':
      return (<>
        <Doc x={42} y={48} w={88} h={118} label="PDF" lines={4} />
        <line x1={86} y1={40} x2={86} y2={174} stroke={RED} strokeWidth={4} strokeDasharray="7 6" />
        <Arrow x1={150} y1={106} x2={198} y2={106} />
        <Doc x={218} y={38} w={58} h={78} label="1" lines={2} />
        <Doc x={290} y={66} w={58} h={78} label="2" lines={2} />
        <Doc x={252} y={112} w={58} h={78} label="3" lines={2} />
      </>);
    case 'pdf-compress':
      return (<>
        <Doc x={48} y={34} w={98} h={132} label="PDF" lines={5} />
        <SizeTag x={58} y={178} text="8 MB" />
        <Arrow x1={168} y1={104} x2={224} y2={104} />
        <Doc x={252} y={70} w={64} h={86} label="PDF" lines={2} />
        <SizeTag x={254} y={168} text="900 KB" />
      </>);
    case 'pdf-rotate':
      return (<>
        <Doc x={70} y={76} w={112} h={80} label="PDF" lines={2} />
        <path d="M128 52 a58 58 0 0 1 52 34" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <path d="M168 74 L182 90 L160 92" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <Arrow x1={214} y1={116} x2={258} y2={116} />
        <Doc x={282} y={58} w={74} h={104} label="PDF" lines={3} />
      </>);
    case 'pdf-delete-pages':
      return (<>
        <Doc x={48} y={52} w={66} h={90} label="1" lines={2} />
        <Doc x={132} y={52} w={66} h={90} label="2" lines={2} />
        <g stroke={RED} strokeWidth={8} strokeLinecap="round">
          <line x1={146} y1={68} x2={184} y2={126} />
          <line x1={184} y1={68} x2={146} y2={126} />
        </g>
        <Doc x={216} y={52} w={66} h={90} label="3" lines={2} />
        <Arrow x1={108} y1={172} x2={292} y2={172} />
      </>);
    case 'pdf-reorder':
      return (<>
        <Doc x={42} y={66} w={62} h={84} label="3" lines={2} />
        <Doc x={122} y={66} w={62} h={84} label="1" lines={2} />
        <Doc x={202} y={66} w={62} h={84} label="2" lines={2} />
        <path d="M76 48 q38 -24 76 0" fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" />
        <path d="M140 38 L154 50 L132 54" fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={318} y={102} fontSize={15} fontWeight={700} fill={PAPER}>1 → 2 → 3</text>
        <text x={318} y={126} fontSize={12} fill={MUTED}>new order</text>
      </>);
    case 'pdf-to-images':
      return (<>
        <Doc x={52} y={48} w={84} h={112} label="PDF" lines={4} />
        <Arrow x1={156} y1={104} x2={204} y2={104} />
        <Picture x={226} y={42} w={118} h={88} label="JPG" />
        <Picture x={252} y={108} w={104} h={76} label="PNG" />
      </>);
    case 'pdf-to-text':
      return (<>
        <Doc x={52} y={46} w={86} h={116} label="PDF" lines={4} />
        <Arrow x1={158} y1={104} x2={206} y2={104} />
        <rect x={228} y={50} width={112} height={108} rx={6} fill="#0B0E13" stroke={LINE} strokeWidth={2} />
        <text x={242} y={78} fontSize={13} fill={PAPER} fontFamily="monospace">The quick</text>
        <text x={242} y={100} fontSize={13} fill={PAPER} fontFamily="monospace">brown fox…</text>
        <rect x={242} y={118} width={52} height={20} rx={3} fill={RED} />
        <text x={268} y={132.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">TXT</text>
      </>);
    case 'pdf-to-word':
      return (<>
        <Doc x={58} y={48} w={86} h={114} label="PDF" lines={4} />
        <Arrow x1={164} y1={105} x2={212} y2={105} />
        <Doc x={236} y={48} w={86} h={114} label="DOCX" color={BLUE} lines={4} />
        <path d="M292 146 l22 -22 10 10 -22 22 -13 3 z" fill={AMBER} />
      </>);
    case 'images-to-pdf':
      return (<>
        <Picture x={36} y={44} w={96} h={74} label="JPG" />
        <Picture x={62} y={112} w={96} h={74} label="PNG" />
        <Arrow x1={176} y1={112} x2={224} y2={112} />
        <Doc x={246} y={42} w={92} h={128} label="PDF" lines={1} />
        <Picture x={258} y={86} w={68} h={50} />
      </>);
    case 'pdf-watermark':
      return (<>
        <Doc x={132} y={36} w={136} h={154} label="PDF" lines={5} />
        <text x={200} y={128} textAnchor="middle" fontSize={27} fontWeight={800} fill={RED} opacity={0.42} transform="rotate(-24 200 118)">DRAFT</text>
      </>);
    case 'pdf-page-numbers':
      return (<>
        <Doc x={54} y={48} w={72} h={100} label="PDF" lines={3} />
        <Doc x={164} y={48} w={72} h={100} label="PDF" lines={3} />
        <Doc x={274} y={48} w={72} h={100} label="PDF" lines={3} />
        {[90, 200, 310].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={174} r={15} fill={RED} />
            <text x={cx} y={180} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff">{i + 1}</text>
          </g>
        ))}
      </>);
    case 'docx-convert':
      return (<>
        <Doc x={46} y={50} w={84} h={112} label="DOCX" color={BLUE} lines={4} />
        <Arrow x1={150} y1={106} x2={196} y2={106} />
        <Doc x={216} y={36} w={62} h={82} label="PDF" lines={2} />
        <Doc x={292} y={66} w={62} h={82} label="HTML" color={AMBER} lines={2} />
        <Doc x={252} y={118} w={62} h={82} label="MD" color={GREEN} lines={2} />
      </>);
    case 'text-convert':
      return (<>
        <rect x={44} y={52} width={104} height={108} rx={6} fill="#0B0E13" stroke={LINE} strokeWidth={2} />
        <text x={60} y={84} fontSize={15} fontWeight={700} fill={PAPER} fontFamily="monospace"># Notes</text>
        <text x={60} y={108} fontSize={12} fill={MUTED} fontFamily="monospace">plain text</text>
        <text x={60} y={130} fontSize={12} fill={MUTED} fontFamily="monospace">markdown</text>
        <Arrow x1={166} y1={106} x2={212} y2={106} />
        <Doc x={234} y={42} w={64} h={86} label="PDF" lines={2} />
        <Doc x={300} y={86} w={64} h={86} label="DOCX" color={BLUE} lines={2} />
      </>);
    case 'spreadsheet-convert':
      return (<>
        <Sheet x={40} y={62} w={118} h={98} label="XLSX" />
        <Arrow x1={176} y1={110} x2={220} y2={110} />
        <Sheet x={242} y={42} w={104} h={84} label="CSV" />
        <Doc x={276} y={118} w={58} h={76} label="PDF" lines={2} />
      </>);
    case 'pptx-convert':
      return (<>
        <Slide x={38} y={64} w={128} h={94} />
        <Arrow x1={184} y1={110} x2={228} y2={110} />
        <Doc x={250} y={38} w={60} h={80} label="TXT" color={GREEN} lines={2} />
        <Picture x={282} y={112} w={88} h={66} label="JPG" />
      </>);
    case 'text-to-pptx':
      return (<>
        <rect x={40} y={54} width={104} height={106} rx={6} fill="#0B0E13" stroke={LINE} strokeWidth={2} />
        <text x={56} y={86} fontSize={15} fontWeight={700} fill={PAPER} fontFamily="monospace"># Title</text>
        <text x={56} y={110} fontSize={12} fill={MUTED} fontFamily="monospace">- point one</text>
        <text x={56} y={132} fontSize={12} fill={MUTED} fontFamily="monospace">- point two</text>
        <Arrow x1={162} y1={106} x2={206} y2={106} />
        <Slide x={228} y={62} w={132} h={96} />
      </>);
    case 'image-convert':
      return (<>
        <Picture x={42} y={62} w={118} h={92} label="JPG" />
        <Arrow x1={178} y1={108} x2={224} y2={108} />
        <Picture x={246} y={40} w={108} h={82} label="PNG" />
        <Picture x={268} y={112} w={96} h={72} label="WebP" />
      </>);
    case 'heic-to-jpg':
      return (<>
        <rect x={72} y={30} width={76} height={152} rx={12} fill="#0B0E13" stroke={LINE} strokeWidth={3} />
        <Picture x={82} y={52} w={56} h={72} />
        <rect x={88} y={136} width={44} height={18} rx={3} fill={RED} />
        <text x={110} y={149.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">HEIC</text>
        <Arrow x1={170} y1={106} x2={218} y2={106} />
        <Picture x={240} y={60} w={124} h={94} label="JPG" />
      </>);
    case 'image-compress':
      return (<>
        <Picture x={38} y={44} w={132} h={100} label="JPG" />
        <SizeTag x={64} y={158} text="5 MB" />
        <Arrow x1={190} y1={104} x2={238} y2={104} />
        <Picture x={266} y={72} w={92} h={70} label="JPG" />
        <SizeTag x={272} y={156} text="300 KB" />
      </>);
    case 'image-resize':
      return (<>
        <Picture x={52} y={58} w={124} h={94} label="JPG" />
        <g stroke={RED} strokeWidth={4} strokeLinecap="round">
          <line x1={52} y1={172} x2={176} y2={172} />
          <line x1={52} y1={164} x2={52} y2={180} />
          <line x1={176} y1={164} x2={176} y2={180} />
        </g>
        <text x={114} y={196} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAPER}>2400 px</text>
        <Arrow x1={198} y1={104} x2={240} y2={104} />
        <Picture x={262} y={76} w={88} h={66} label="JPG" />
        <text x={306} y={164} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAPER}>1080 px</text>
      </>);
    case 'data-convert':
      return (<>
        <rect x={42} y={52} width={112} height={108} rx={6} fill="#0B0E13" stroke={LINE} strokeWidth={2} />
        <text x={58} y={84} fontSize={16} fontWeight={700} fill={AMBER} fontFamily="monospace">{'{ }'}</text>
        <text x={58} y={110} fontSize={12} fill={PAPER} fontFamily="monospace">"name": "Fide"</text>
        <text x={58} y={132} fontSize={12} fill={MUTED} fontFamily="monospace">"city": "Uyo"</text>
        <Arrow x1={172} y1={106} x2={216} y2={106} />
        <Sheet x={238} y={44} w={108} h={86} label="CSV" />
        <text x={292} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAPER}>XML · YAML</text>
      </>);
    case 'zip-create':
      return (<>
        <Doc x={36} y={44} w={58} h={78} label="PDF" lines={2} />
        <Picture x={86} y={104} w={82} h={62} label="JPG" />
        <Doc x={122} y={34} w={58} h={78} label="DOCX" color={BLUE} lines={2} />
        <Arrow x1={190} y1={106} x2={232} y2={106} />
        <ZipBox x={254} y={62} w={112} h={96} />
      </>);
    case 'zip-extract':
      return (<>
        <ZipBox x={48} y={62} w={112} h={96} />
        <Arrow x1={182} y1={106} x2={226} y2={106} />
        <Doc x={248} y={36} w={58} h={78} label="PDF" lines={2} />
        <Picture x={292} y={104} w={84} h={64} label="JPG" />
        <Doc x={238} y={118} w={54} h={72} label="TXT" color={GREEN} lines={2} />
      </>);
    case 'video-convert':
      return (<>
        <VideoFrame x={38} y={62} w={128} h={92} label="MOV" />
        <Arrow x1={184} y1={108} x2={228} y2={108} />
        <VideoFrame x={250} y={62} w={128} h={92} label="MP4" />
        <text x={314} y={178} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>or WebM</text>
      </>);
    case 'video-compress':
      return (<>
        <VideoFrame x={34} y={48} w={140} h={100} label="MP4" />
        <SizeTag x={70} y={162} text="80 MB" />
        <Arrow x1={192} y1={104} x2={238} y2={104} />
        <VideoFrame x={262} y={72} w={104} h={76} label="MP4" />
        <SizeTag x={276} y={160} text="12 MB" />
      </>);
    case 'video-to-mp3':
      return (<>
        <VideoFrame x={38} y={62} w={128} h={92} label="MP4" />
        <Arrow x1={184} y1={108} x2={228} y2={108} />
        <Wave x={250} y={66} w={118} label="MP3" />
      </>);
    case 'audio-convert':
      return (<>
        <Wave x={44} y={66} w={118} label="WAV" color={BLUE} />
        <Arrow x1={180} y1={106} x2={224} y2={106} />
        <Wave x={246} y={66} w={118} label="MP3" />
        <text x={305} y={172} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>OGG · M4A</text>
      </>);
    case 'audio-compress':
      return (<>
        <Wave x={40} y={58} w={126} label="MP3" />
        <SizeTag x={70} y={156} text="9 MB" />
        <Arrow x1={184} y1={104} x2={230} y2={104} />
        <Wave x={252} y={72} w={104} label="MP3" color={GREEN} />
        <SizeTag x={274} y={166} text="2 MB" />
      </>);
    case 'cv-builder':
      return <Doc x={163} y={48} w={74} h={110} label="CV" lines={5} />;
    case 'invoice-maker':
      return (<><Doc x={140} y={52} w={74} h={102} label="NGN" lines={4} /><text x={232} y={112} fontSize={30} fontWeight={700} fill={PAPER}>₦</text></>);
    case 'whatsapp-link':
      return (<><rect x={150} y={48} width={100} height={100} rx={6} fill={PAPER} />{[0,1,2,3].map(r=>[0,1,2,3].map(c=>(r+c)%2===0?<rect key={r+'-'+c} x={162+c*20} y={60+r*20} width={14} height={14} fill="#0B0E13"/>:null))}</>);
    case 'passport-photo':
      return (<><rect x={158} y={42} width={84} height={108} rx={4} fill={PAPER} /><circle cx={200} cy={82} r={20} fill={BLUE} /><path d="M168 150 a32 26 0 0 1 64 0 z" fill={BLUE} /><rect x={158} y={42} width={84} height={108} rx={4} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="7 6" /></>);
    default:
      return <Doc x={163} y={58} w={74} h={100} label="FILE" lines={3} />;
  }
}

export function ToolArtwork({ id, name }: { id: string; name: string }) {
  return (
    <svg
      viewBox="0 0 400 225"
      role="img"
      aria-label={`${name} illustration`}
      className="block h-auto w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={400} height={225} fill={PANEL} />
      <rect y={196} width={400} height={29} fill="#12161D" />
      <Scene id={id} />
    </svg>
  );
}
