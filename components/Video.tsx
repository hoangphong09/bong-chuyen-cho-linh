// Khung video. Truyền link YouTube hoặc file .mp4/.webm vào `src`;
// để trống thì hiện khung chờ "Video sắp có".

function youtubeId(url: string) {
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/,
  );
  return m ? m[1] : null;
}

export default function Video({ src, title }: { src?: string; title: string }) {
  const id = src ? youtubeId(src) : null;
  if (id) {
    return (
      <div className="video has-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  if (src && /\.(mp4|webm)(\?|$)/i.test(src)) {
    return (
      <div className="video has-video">
        <video src={src} controls preload="metadata" aria-label={title} />
      </div>
    );
  }
  return (
    <div className="video">
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#FFD339" />
        <path d="M25 19 L47 32 L25 45 Z" fill="#12235E" />
      </svg>
      <strong>{title}</strong>
      <span>Video sắp có</span>
    </div>
  );
}
