import ReactMarkdown from 'react-markdown';
import { splitArticleMedia } from '@/lib/articleMedia';

const frame: React.CSSProperties = { width: '100%', aspectRatio: '16/9', border: 0, borderRadius: 10, background: '#000', display: 'block', margin: '20px 0' };
const imgStyle: React.CSSProperties = { width: '100%', borderRadius: 10, margin: '16px 0', display: 'block' };

// A picture that fails to load is removed quietly — visitors never see
// a broken-image icon or a technical error.
function hideBroken(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = 'none';
}

export default function ArticleBody({ content, extraImages = [] }: { content: string; extraImages?: string[] }) {
  const blocks = splitArticleMedia(content || '');
  const inContent = new Set(blocks.filter((b: any) => b.src).map((b: any) => b.src));
  const extras = (extraImages || []).filter(u => u && !inContent.has(u)).slice(0, 6);
  const textBlockCount = blocks.filter(b => b.type === 'text').length;
  let textCount = 0;
  const extraImgs = extras.map(u => (
    <img key={u} src={u} alt="" loading="lazy" style={imgStyle} onError={hideBroken} />
  ));
  return <div>
    {blocks.map((b, i) => {
      if (b.type === 'text') {
        textCount++;
        return <div key={i}>
          <ReactMarkdown components={{
            p: ({ node, ...p }: any) => <p className="text-[#F5F7FA]/90 text-base leading-[1.6] mb-5" {...p} />,
            h2: ({ node, ...p }: any) => <h2 className="text-[24px] font-semibold mt-8 mb-3" {...p} />,
            h3: ({ node, ...p }: any) => <h3 className="text-[20px] font-semibold mt-8 mb-3" {...p} />,
            a: ({ node, ...p }: any) => <a className="text-[#3B82F6] hover:underline" target="_blank" rel="noopener noreferrer" {...p} />,
            img: ({ node, ...p }: any) => <img {...p} loading="lazy" style={imgStyle} onError={hideBroken} />,
          }}>{b.text}</ReactMarkdown>
          {textCount === 2 && extraImgs}
        </div>;
      }
      if (b.type === 'youtube') return <iframe key={i} style={frame} title="Video" loading="lazy" allowFullScreen
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        src={`https://www.youtube-nocookie.com/embed/${b.id}?rel=0`} />;
      if (b.type === 'vimeo') return <iframe key={i} style={frame} title="Video" loading="lazy" allowFullScreen
        src={`https://player.vimeo.com/video/${b.id}`} />;
      if (b.type === 'embed') return <iframe key={i} style={frame} title="Video" loading="lazy" allowFullScreen
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture" src={b.src} />;
      if (b.type === 'video') return <video key={i} style={frame} controls playsInline preload="metadata" poster={b.poster} src={b.src} />;
      return <img key={i} src={b.src} alt={b.alt || ''} loading="lazy" style={imgStyle} onError={hideBroken} />;
    })}
    {/* Short articles have fewer than two text blocks; their extra
        story images still show, after the text. */}
    {textBlockCount < 2 && extraImgs}
  </div>;
}
