import { useEffect, useRef, useState } from 'react';

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleVideoEnd = () => {
      setFadeOut(true);
      setTimeout(() => {
        document.body.style.overflow = '';
        onComplete();
      }, 1000);
    };

    videoRef.current?.addEventListener('ended', handleVideoEnd);

    return () => {
      videoRef.current?.removeEventListener('ended', handleVideoEnd);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 9999,
        backgroundColor: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 1s ease-out',
      }}
    >
      <video
        ref={videoRef}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        src="/lovable-uploads/new animation.webm"
        autoPlay
        muted
        playsInline
      />
    </div>
  );
};

export default Loader;
