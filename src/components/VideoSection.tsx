interface VideoSectionProps {
  videoUrl: string;
}

export const VideoSection = ({ videoUrl }: VideoSectionProps) => {
  return (
    <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
      <video 
        className="w-full h-auto aspect-video" 
        autoPlay 
        muted 
        loop 
        playsInline
        loading="lazy"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  );
};
