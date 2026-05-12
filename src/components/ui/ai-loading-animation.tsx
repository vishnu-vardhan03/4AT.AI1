import { useEffect, useState } from 'react';

export function AILoadingAnimation() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500"
      style={{
        backgroundColor: '#0B0F19',
        opacity: isVisible ? 1 : 0,
      }}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo SVG Animation */}
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          className="animate-pulse"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4DA3FF" />
              <stop offset="100%" stopColor="#007BFF" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            strokeDasharray="283"
            strokeDashoffset="283"
            className="animate-[stroke-reveal_2s_ease-out_forwards]"
          />
          <path
            d="M 30 50 L 50 30 L 70 50 L 50 70 Z"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            strokeDasharray="113"
            strokeDashoffset="113"
            className="animate-[stroke-reveal_2s_ease-out_0.3s_forwards]"
          />
        </svg>

        {/* Text Animation */}
        <div className="text-4xl font-bold">
          <span
            className="inline-block animate-[fade-in-up_0.8s_ease-out_0.5s_forwards] opacity-0"
            style={{
              background: 'linear-gradient(90deg, #4DA3FF 0%, #007BFF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            4AT.AI
          </span>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#007BFF]"
              style={{
                animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes stroke-reveal {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
