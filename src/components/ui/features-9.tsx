'use client';
import { Activity, Map as MapIcon, MessageCircle } from 'lucide-react';
import DottedMap from 'dotted-map';
import { Area, AreaChart, CartesianGrid } from 'recharts';
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

interface Features9Props {
  heading?: string;
  subheading?: string;
}

export function Features9({ heading, subheading }: Features9Props) {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        {heading && (
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{heading}</h2>
            {subheading && <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">{subheading}</p>}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Map Section - spans 2 cols */}
          <div className="md:col-span-2 rounded-xl border border-border bg-card p-6 flex flex-col">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <MapIcon className="size-4 text-primary" />
                <span className="text-sm font-semibold text-foreground font-sans">Real time location tracking</span>
              </div>
              <p className="text-xs text-muted-foreground font-sans">Advanced tracking system. Instantly locate all your assets.</p>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              <div className="text-[10px] font-sans text-muted-foreground bg-secondary/50 rounded px-2 py-1 w-fit">
                🇺🇸 Last connection from USA
              </div>
              <div className="flex-1 min-h-[120px]">
                <Map />
              </div>
            </div>
          </div>

          {/* Support Section */}
          <div className="md:col-span-1 rounded-xl border border-border bg-card p-6 flex flex-col">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="size-4 text-primary" />
                <span className="text-sm font-semibold text-foreground font-sans">Support</span>
              </div>
              <p className="text-xs text-muted-foreground font-sans">Reach out via email or web for assistance.</p>
            </div>
            <div className="flex-1 space-y-3">
              <div className="rounded-lg bg-secondary/30 p-3">
                <p className="text-xs text-foreground font-sans">Having trouble with my account.</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <p className="text-xs text-muted-foreground font-sans">Our team will assist you shortly.</p>
                <span className="text-[10px] text-muted-foreground">Now</span>
              </div>
            </div>
          </div>

          {/* Uptime + Activity - spans 2 cols */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="rounded-xl border border-border bg-card p-6 flex items-center justify-center">
              <p className="text-2xl font-bold text-foreground">99.99% <span className="text-sm font-normal text-muted-foreground">Uptime</span></p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 flex-1 flex flex-col">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="size-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground font-sans">Activity feed</span>
                </div>
                <p className="text-xs text-muted-foreground font-sans">Monitor your application's activity in real-time.</p>
              </div>
              <div className="flex-1 min-h-[100px]">
                <MonitoringChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const map = new DottedMap({ height: 55, grid: 'diagonal' });
const points = map.getPoints();

const Map = () => {
  return (
    <svg viewBox="0 0 120 60" className="w-full h-full text-muted-foreground/30">
      {points.map((point, index) => (
        <circle key={index} cx={point.x} cy={point.y} r={0.15} fill="currentColor" />
      ))}
    </svg>
  );
};

const chartConfig = {
  desktop: { label: 'Desktop', color: 'hsl(var(--primary))' },
  mobile: { label: 'Mobile', color: 'hsl(var(--accent))' },
} satisfies ChartConfig;

const chartData = [
  { month: 'May', desktop: 56, mobile: 224 },
  { month: 'June', desktop: 56, mobile: 224 },
  { month: 'January', desktop: 126, mobile: 252 },
  { month: 'February', desktop: 205, mobile: 410 },
  { month: 'March', desktop: 200, mobile: 126 },
  { month: 'April', desktop: 400, mobile: 800 },
];

const MonitoringChart = () => {
  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <AreaChart data={chartData}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <defs>
          <linearGradient id="fillDesktop9" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-desktop)" stopOpacity={0.8} />
            <stop offset="95%" stopColor="var(--color-desktop)" stopOpacity={0.1} />
          </linearGradient>
          <linearGradient id="fillMobile9" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-mobile)" stopOpacity={0.8} />
            <stop offset="95%" stopColor="var(--color-mobile)" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Area dataKey="mobile" type="natural" fill="url(#fillMobile9)" stroke="var(--color-mobile)" stackId="a" />
        <Area dataKey="desktop" type="natural" fill="url(#fillDesktop9)" stroke="var(--color-desktop)" stackId="a" />
      </AreaChart>
    </ChartContainer>
  );
};
