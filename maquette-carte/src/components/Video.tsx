/**
 * Vidéo d'ambiance. Les fichiers sont servis depuis /public ;
 * un dégradé reste visible derrière tant qu'ils ne sont pas chargés.
 */
export function Video({ src, poster, className = '' }: { src: string; poster?: string; className?: string }) {
  return (
    <div className={`absolute inset-0 video-fallback ${className}`}>
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        onError={(e) => (e.currentTarget.style.display = 'none')}
      />
    </div>
  )
}
