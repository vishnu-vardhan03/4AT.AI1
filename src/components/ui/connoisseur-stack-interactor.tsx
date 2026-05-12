import { cn } from "@/lib/utils";
import { useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";

interface MenuItem {
  num: string;
  name: string;
  clipId: string;
  image: string;
}

const defaultItems: MenuItem[] = [
  {
    num: "01",
    name: "Gourmet Burgers",
    clipId: "clip-original",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    num: "02",
    name: "Fresh Desserts",
    clipId: "clip-hexagons",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    num: "03",
    name: "Artisan Waffles",
    clipId: "clip-pixels",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }
];

export const ConnoisseurStack = ({
  items = defaultItems,
  className
}: { items?: MenuItem[]; className?: string }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<SVGImageElement>(null);
  const mainGroupRef = useRef<SVGGElement>(null);
  const masterTl = useRef<gsap.core.Timeline | null>(null);

  const createLoop = (index: number) => {
    const item = items[index];
    const selector = `#${item.clipId} .path`;

    if (masterTl.current) masterTl.current.kill();

    if (imageRef.current) imageRef.current.setAttribute("href", item.image);
    if (mainGroupRef.current) mainGroupRef.current.setAttribute("clip-path", `url(#${item.clipId})`);
    
    gsap.set(selector, { scale: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

    tl.to(selector, {
      scale: 1,
      duration: 0.8,
      stagger: { amount: 0.4, from: "random" },
      ease: "expo.out",
    })
    .to(selector, {
      scale: 1.05,
      duration: 1.5,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut",
      stagger: { amount: 0.2, from: "center" }
    })
    .to(selector, {
      scale: 0,
      duration: 0.6,
      stagger: { amount: 0.3, from: "edges" },
      ease: "expo.in",
    });

    masterTl.current = tl;
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      createLoop(0);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleItemHover = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    createLoop(index);
  };

  return (
    <div ref={containerRef} className={cn("flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full max-w-6xl mx-auto", className)}>
      
      {/* LEFT SIDE: MENU */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {items.map((item, index) => (
              <div
                key={item.num}
                onMouseEnter={() => handleItemHover(index)}
                className="group cursor-pointer"
              >
                <div className="flex items-baseline gap-4">
                  <span className={cn(
                    "text-sm font-mono transition-colors duration-300",
                    activeIndex === index ? "text-primary" : "text-muted-foreground"
                  )}>
                    {item.num}
                  </span>
                  
                  <div className={cn(
                    "text-3xl md:text-5xl font-bold transition-all duration-300",
                    activeIndex === index ? "text-foreground" : "text-muted-foreground/40"
                  )}>
                    {item.name.split(' ')[0]}
                    <br />
                    {item.name.split(' ').slice(1).join(' ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: SVG */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="relative w-full aspect-square max-w-[500px]" />
        
        <svg viewBox="0 0 600 600" className="w-full max-w-[500px] absolute" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="clip-original">
              <rect className="path" x="0" y="0" width="200" height="200" rx="4" />
              <rect className="path" x="200" y="0" width="200" height="200" rx="4" />
              <rect className="path" x="400" y="0" width="200" height="200" rx="4" />
              <rect className="path" x="0" y="200" width="200" height="200" rx="4" />
              <rect className="path" x="200" y="200" width="200" height="200" rx="4" />
            </clipPath>

            <clipPath id="clip-hexagons">
              <rect className="path" x="0" y="200" width="200" height="200" rx="4" />
              <rect className="path" x="200" y="200" width="200" height="200" rx="4" />
              <rect className="path" x="400" y="200" width="200" height="200" rx="4" />
              <rect className="path" x="0" y="400" width="200" height="200" rx="4" />
              <rect className="path" x="200" y="400" width="200" height="200" rx="4" />
              <rect className="path" x="400" y="400" width="200" height="200" rx="4" />
            </clipPath>

            <clipPath id="clip-pixels">
              {Array.from({ length: 9 }).map((_, i) => (
                <rect key={i} className="path" x={(i % 3) * 200} y={Math.floor(i / 3) * 200} width="200" height="200" rx="4" />
              ))}
            </clipPath>
          </defs>

          <g ref={mainGroupRef} clipPath="url(#clip-original)">
            <image ref={imageRef} href={items[0].image} x="0" y="0" width="600" height="600" preserveAspectRatio="xMidYMid slice" />
          </g>
        </svg>
      </div>
    </div>
  );
};
