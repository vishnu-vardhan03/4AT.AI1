import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';

interface DropdownItem {
  label: string;
  description: string;
  to: string;
  hash?: string;
  image: string;
}

interface NavDropdownProps {
  label: string;
  to: string;
  items: DropdownItem[];
  columns?: number;
  cardWidth?: number;
  cardHeight?: number;
  vertical?: boolean;
  centerLast?: boolean;
}

export function NavDropdown({ label, to, items, columns, cardWidth, cardHeight, vertical, centerLast }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 64, left: 0 });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const cols = columns ?? items.length;
  const cardW = cardWidth ?? 280;
  const cardH = cardHeight ?? 119;
  const gap = 12;
  const verticalPanelWidth = 298;
  const panelWidth = vertical ? verticalPanelWidth : cols * cardW + (cols - 1) * gap + 32;

  const show = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const trigger = triggerRef.current;
    const header = document.querySelector('header');
    if (trigger && header) {
      const tRect = trigger.getBoundingClientRect();
      const hRect = header.getBoundingClientRect();
      let left = tRect.left + tRect.width / 2 - panelWidth / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - panelWidth - 8));
      setPos({ top: hRect.bottom, left });
    }
    setOpen(true);
  };

  const hide = () => {
    timerRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const handleTriggerClick = () => {
    setOpen(false);
    navigate(to);
  };

  const handleItemClick = (item: DropdownItem) => {
    setOpen(false);
    if (item.hash) {
      // Navigate with hash in URL — browser handles scroll natively
      navigate(`${item.to}#${item.hash}`);
    } else {
      navigate(item.to);
      window.scrollTo({ top: 0 });
    }
  };

  const renderCard = (item: DropdownItem) => (
    <button
      key={item.label}
      onClick={() => handleItemClick(item)}
      className="group relative overflow-hidden rounded-lg border border-border text-left transition-all duration-200 hover:border-primary/60 hover:shadow-lg"
      style={{ width: cardW, height: cardH }}
    >
      <img
        src={item.image}
        alt={item.label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-2 z-10">
        <p className="text-xs font-semibold text-white leading-tight font-sans">{item.label}</p>
        <p className="text-[10px] text-white/70 font-sans mt-0.5 leading-tight line-clamp-1">{item.description}</p>
      </div>
    </button>
  );

  const panel = open ? createPortal(
    <div
      className="fixed z-[9999] rounded-xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl p-4"
      style={{ top: pos.top + 8, left: pos.left, width: panelWidth }}
      onMouseEnter={() => { if (timerRef.current) clearTimeout(timerRef.current); }}
      onMouseLeave={hide}
    >
      {vertical ? (
        <div className="flex flex-col gap-1">
          {items.map((item) => (
            <button
              key={item.label}
              onClick={() => handleItemClick(item)}
              className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted transition-colors text-left w-full"
            >
              <div className="relative shrink-0 overflow-hidden rounded-md border border-border" style={{ width: 56, height: 40 }}>
                <img src={item.image} alt={item.label} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors font-sans leading-tight truncate">{item.label}</p>
                <p className="text-[11px] text-muted-foreground font-sans mt-0.5 leading-tight line-clamp-1">{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      ) : centerLast ? (
        <div className="flex flex-col" style={{ gap }}>
          <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, ${cardW}px)`, gap }}>
            {items.slice(0, items.length - 1).map(renderCard)}
          </div>
          <div className="flex justify-center">
            {renderCard(items[items.length - 1])}
          </div>
        </div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, ${cardW}px)`, gap }}>
          {items.map(renderCard)}
        </div>
      )}
    </div>,
    document.body
  ) : null;

  return (
    <div ref={triggerRef} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        onClick={handleTriggerClick}
        className="px-4 py-2 text-sm font-medium rounded-md transition-colors font-sans text-foreground/80 hover:text-foreground hover:bg-muted"
      >
        {label}
      </button>
      {panel}
    </div>
  );
}
