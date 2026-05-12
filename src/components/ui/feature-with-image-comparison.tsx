import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { GripVertical } from "lucide-react";

function Feature() {
  const [inset, setInset] = useState(50);
  const [onMouseDown, setOnMouseDown] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!onMouseDown) return;

    const rect = e.currentTarget.getBoundingClientRect();
    let x = 0;

    if ("touches" in e && e.touches.length > 0) {
      x = e.touches[0].clientX - rect.left;
    } else if ("clientX" in e) {
      x = (e as React.MouseEvent).clientX - rect.left;
    }
    
    const percentage = (x / rect.width) * 100;
    setInset(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4">Platform</Badge>

          <div className="mb-8">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Something new!
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
              Managing a small business today is already tough.
            </p>
          </div>

          <div className="w-full max-w-3xl mx-auto">
            <div
              className="relative w-full overflow-hidden rounded-lg border border-border cursor-col-resize"
              style={{ aspectRatio: "16/9" }}
              onMouseMove={onMouseMove}
              onMouseLeave={() => setOnMouseDown(false)}
              onTouchMove={onMouseMove}
              onTouchEnd={() => setOnMouseDown(false)}
            >
              <img
                src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=450&fit=crop"
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ width: `${inset}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=800&h=450&fit=crop"
                  alt="After"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-primary cursor-col-resize flex items-center justify-center"
                style={{ left: `${inset}%` }}
                onMouseDown={(e) => {
                  setOnMouseDown(true);
                  onMouseMove(e as any);
                }}
                onTouchStart={() => {
                  setOnMouseDown(true);
                }}
                onMouseUp={() => setOnMouseDown(false)}
              >
                <div className="bg-primary rounded-full p-2 shadow-lg">
                  <GripVertical className="w-4 h-4 text-background" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Feature };
