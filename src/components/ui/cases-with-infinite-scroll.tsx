"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

function Case() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const logos = [
    { name: 'Deloitte', ext: 'png' },
    { name: 'FintechForce', ext: 'png' },
    { name: 'BharatMotors', ext: 'png' },
    { name: 'TeamLease', ext: 'webp' },
    { name: 'AEMETIS', ext: 'png' },
    { name: 'BPM', ext: 'jpeg' },
    { name: 'BDO', ext: 'png' },
    { name: 'SSF', ext: 'png' },
  ];

  useEffect(() => {
    if (!api) {
      return;
    }

    const timer = setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [api, current]);

  return (
    <div className="w-full py-20 lg:py-40 bg-[#0B0F19]">
      <div className="container mx-auto">
        <div className="flex flex-col gap-10">
          <h2 className="text-xl md:text-3xl lg:text-5xl tracking-tighter lg:max-w-xl font-regular text-left text-white">
            OUR CLIENTS
          </h2>
          <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {logos.map((logo, index) => (
                <CarouselItem className="basis-1/2 md:basis-1/4 lg:basis-1/6" key={index}>
                  <div className="flex rounded-md aspect-square bg-white/5 items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-300">
                    <img
                      src={`/lovable-uploads/${logo.name}.${logo.ext}`}
                      alt={logo.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export { Case };
