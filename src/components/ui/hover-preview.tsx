"use client"

import type React from "react"
import { useState, useCallback, useRef, useEffect } from "react"

export interface PreviewDataItem {
  image: string;
  title: string;
  subtitle: string;
}

export interface HoverPreviewProps {
  previewData: Record<string, PreviewDataItem>;
  children: (props: {
    onHoverStart: (key: string, e: React.MouseEvent) => void;
    onHoverMove: (e: React.MouseEvent) => void;
    onHoverEnd: () => void;
  }) => React.ReactNode;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&family=Syne:wght@400;700;800&display=swap');

  .hover-preview-container {
    position: relative;
    font-family: 'Space Grotesk', sans-serif;
  }

  .hover-link {
    color: hsl(var(--primary));
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    cursor: pointer;
    position: relative;
    display: inline-block;
    transition: color 0.3s ease;
  }

  .hover-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)));
    transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  .hover-link:hover::after {
    width: 100%;
  }

  .preview-card {
    position: fixed;
    pointer-events: none;
    z-index: 1000;
    opacity: 0;
    transform: translateY(10px) scale(0.95);
    transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform, opacity;
  }

  .preview-card.visible {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  .preview-card-inner {
    background: hsl(var(--card));
    border-radius: 16px;
    padding: 8px;
    box-shadow: 
      0 25px 50px -12px rgba(0, 0, 0, 0.8),
      0 0 0 1px hsl(var(--border)),
      0 0 60px hsl(var(--primary) / 0.1);
    overflow: hidden;
    backdrop-filter: blur(10px);
  }

  .preview-card img {
    width: 280px;
    height: auto;
    border-radius: 10px;
    display: block;
  }

  .preview-card-title {
    padding: 12px 8px 8px;
    font-size: 0.85rem;
    color: hsl(var(--foreground));
    font-weight: 600;
    font-family: 'Syne', sans-serif;
  }

  .preview-card-subtitle {
    padding: 0 8px 8px;
    font-size: 0.75rem;
    color: hsl(var(--muted-foreground));
  }
`

const PreviewCard = ({
  data,
  position,
  isVisible,
  cardRef,
}: {
  data: PreviewDataItem | null
  position: { x: number; y: number }
  isVisible: boolean
  cardRef: React.RefObject<HTMLDivElement | null>
}) => {
  if (!data) return null

  return (
    <div
      ref={cardRef}
      className={`preview-card ${isVisible ? "visible" : ""}`}
      style={{ left: position.x, top: position.y }}
    >
      <div className="preview-card-inner">
        <img src={data.image} alt={data.title} loading="lazy" />
        <p className="preview-card-title">{data.title}</p>
        <p className="preview-card-subtitle">{data.subtitle}</p>
      </div>
    </div>
  )
}

export function HoverPreview({ previewData, children }: HoverPreviewProps) {
  const [activePreview, setActivePreview] = useState<PreviewDataItem | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    Object.entries(previewData).forEach(([, data]) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.src = data.image
    })
  }, [previewData])

  const updatePosition = useCallback((e: React.MouseEvent | MouseEvent) => {
    const cardWidth = 300
    const cardHeight = 250
    const offsetY = 20

    let x = e.clientX - cardWidth / 2
    let y = e.clientY - cardHeight - offsetY

    if (x + cardWidth > window.innerWidth - 20) x = window.innerWidth - cardWidth - 20
    if (x < 20) x = 20
    if (y < 20) y = e.clientY + offsetY

    setPosition({ x, y })
  }, [])

  const handleHoverStart = useCallback(
    (key: string, e: React.MouseEvent) => {
      setActivePreview(previewData[key])
      setIsVisible(true)
      updatePosition(e)
    },
    [updatePosition, previewData],
  )

  const handleHoverMove = useCallback(
    (e: React.MouseEvent) => {
      if (isVisible) updatePosition(e)
    },
    [isVisible, updatePosition],
  )

  const handleHoverEnd = useCallback(() => {
    setIsVisible(false)
  }, [])

  return (
    <>
      <style>{styles}</style>
      <div className="hover-preview-container">
        {children({ onHoverStart: handleHoverStart, onHoverMove: handleHoverMove, onHoverEnd: handleHoverEnd })}
        <PreviewCard data={activePreview} position={position} isVisible={isVisible} cardRef={cardRef} />
      </div>
    </>
  )
}

export const HoverLink = ({
  previewKey,
  children,
  onHoverStart,
  onHoverMove,
  onHoverEnd,
}: {
  previewKey: string
  children: React.ReactNode
  onHoverStart: (key: string, e: React.MouseEvent) => void
  onHoverMove: (e: React.MouseEvent) => void
  onHoverEnd: () => void
}) => (
  <span
    className="hover-link"
    onMouseEnter={(e) => onHoverStart(previewKey, e)}
    onMouseMove={onHoverMove}
    onMouseLeave={onHoverEnd}
  >
    {children}
  </span>
)
