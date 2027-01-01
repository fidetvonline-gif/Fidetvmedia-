import { storyCover } from '@/lib/articleMedia';

// A news card picture: the story's own image when it has one, and a
// plain labelled block when it does not. Never a stock stand-in photo
// that has nothing to do with the story.
export default function StoryImage({
  item,
  className = 'w-full h-full object-cover',
}: {
  item: any;
  className?: string;
}) {
  const cover = storyCover(item);
  if (!cover) {
    return (
      <div className="flex h-full w-full items-end bg-[#171D27] p-4" aria-hidden="true">
        <span className="text-xs font-medium text-[#9AA3AF]">{item?.category || 'News'}</span>
      </div>
    );
  }
  return (
    <img
      src={cover}
      alt={item?.title || ''}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
      }}
    />
  );
}
