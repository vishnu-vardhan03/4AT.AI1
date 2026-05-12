"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";

interface TextItem {
  text: string;
  image: string;
}

interface CircularRevealHeadingProps {
  items: TextItem[];
  centerText: React.ReactNode;
  centerImage?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeConfig = {
  sm: {
    container: 'h-[300px] w-[300px]',
    fontSize: 'text-xs',
    tracking: 'tracking-[0.25em]',
    radius: 160,
    gap: 40,
    imageSize: 'w-[75%] h-[75%]',
    textStyle: 'font-medium',
  },
  md: {
    container: 'h-[400px] w-[400px]',
    fontSize: 'text-sm',
    tracking: 'tracking-[0.3em]',
    radius: 160,
    gap: 30,
    imageSize: 'w-[75%] h-[75%]',
    textStyle: 'font-medium',
  },
  lg: {
    container: 'h-[500px] w-[500px]',
    fontSize: 'text-base',
    tracking: 'tracking-[0.35em]',
    radius: 160,
    gap: 20,
    imageSize: 'w-[75%] h-[75%]',
    textStyle: 'font-medium',
  },
};

const usePreloadImages = (images: string[]) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadImage = (url: string): Promise<void> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve();
        img.onerror = reject;
      });

    Promise.all(images.map(loadImage))
      .then(() => setLoaded(true))
      .catch((err) => console.error('Error preloading images:', err));
  }, [images]);

  return loaded;
};

const ImagePreloader = ({ images }: { images: string[] }) => (
  <div className="hidden">
    {images.map((src, index) => (
      <img key={index} src={src} alt="" />
    ))}
  </div>
);

const ImageOverlay = ({
  image,
  size = 'md',
}: {
  image: string;
  size?: 'sm' | 'md' | 'lg';
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.3 }}
    className={cn(
      'absolute rounded-full overflow-hidden',
      sizeConfig[size].imageSize
    )}
  >
    <img src={image} alt="" className="h-full w-full object-cover" />
  </motion.div>
);

export const CircularRevealHeading = ({
  items,
  centerText,
  centerImage,
  className,
  size = 'md',
}: CircularRevealHeadingProps) => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const config = sizeConfig[size];
  const imagesLoaded = usePreloadImages(items.map((item) => item.image));

  const createTextSegments = () => {
    const totalItems = items.length;
    const totalGapDegrees = config.gap * totalItems;
    const availableDegrees = 360 - totalGapDegrees;
    const segmentDegrees = availableDegrees / totalItems;
    return items.map((item, index) => {
      const startPosition = index * (segmentDegrees + config.gap);
      const startOffset = `${(startPosition / 360) * 100}%`;
      return (
        <text
          key={index}
          className={cn(
            config.fontSize,
            config.tracking,
            config.textStyle,
            'fill-current uppercase cursor-pointer select-none'
          )}
          onMouseEnter={() => imagesLoaded && setActiveImage(item.image)}
          onMouseLeave={() => setActiveImage(null)}
          style={{
            filter: 'url(#textShadow)',
            transition: 'all 0.3s ease',
          }}
        >
          <textPath href="#textCircle" startOffset={startOffset}>
            {item.text}
          </textPath>
        </text>
      );
    });
  };

  return (
    <>
      <ImagePreloader images={items.map((item) => item.image)} />
      <div
        className={cn(
          'relative flex items-center justify-center',
          config.container,
          className
        )}
      >
        {/* Image overlay */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
          <AnimatePresence mode="wait">
            {activeImage && imagesLoaded && (
              <ImageOverlay image={activeImage} size={size} />
            )}
          </AnimatePresence>
        </div>

        {/* Border circle */}
        <div className="absolute inset-0 rounded-full border border-foreground/20" />

        {/* Center image — fills the inner safe area, shown when no hover */}
        {centerImage && (
          <AnimatePresence mode="wait">
            {!activeImage && (
              <motion.div
                key="center-image"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute flex items-center justify-center"
                style={{ width: '90%', height: '90%' }}
              >
                <img
                  src={centerImage}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Center text — only shown when no centerImage */}
        {!centerImage && (
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!activeImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  {centerText}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Circular text */}
        <div className="absolute inset-0">
          <svg
            viewBox="0 0 320 320"
            className="h-full w-full animate-[spin_20s_linear_infinite]"
          >
            <defs>
              <filter id="textShadow">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="1"
                  floodOpacity="0.3"
                />
              </filter>
            </defs>
            <circle
              id="textCircle"
              cx="160"
              cy="160"
              r={config.radius}
              fill="none"
            />
            {createTextSegments()}
          </svg>
        </div>
      </div>
    </>
  );
};
