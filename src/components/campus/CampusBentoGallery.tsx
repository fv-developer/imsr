"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BentoCell,
  BentoGrid,
  ContainerScale,
  ContainerScroll,
} from "@/components/ui/hero-gallery-scroll-animation";

const CAMPUS_GALLERY_IMAGES = [
  {
    src: "https://admission.futurevarsity.org/wp-content/uploads/2026/03/Copy-of-DSC_0894.jpg",
    alt: "MKES Campus – Malad West",
  },
  {
    src: "/images/campus_explore.jpg",
    alt: "TIMSR Campus – Kandivali East",
  },
  {
    src: "/images/imsr_campus_building.jpg",
    alt: "RAV Laxmichand Golwala Campus – Ghatkopar East",
  },
  {
    src: "https://admission.futurevarsity.org/wp-content/uploads/2026/03/Copy-of-IMG20240108165343.jpg",
    alt: "RADAV Campus – Bhandup East",
  },
  {
    src: "/images/hero-slider/hero-slider1.jpg",
    alt: "IMSR Smart Classrooms & Learning Spaces",
  },
];

export default function CampusBentoGallery() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.1 });

  return (
    <section className="relative bg-white">
      <ContainerScroll className="h-[350vh]">
        <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
          <BentoGrid className="z-0 h-full w-full pt-[84px] pb-4 px-4 sm:px-6">
            {CAMPUS_GALLERY_IMAGES.map((image, index) => (
              <BentoCell
                key={index}
                className="overflow-hidden rounded-xl shadow-xl bg-zinc-100"
              >
                <img
                  className="size-full object-cover object-center"
                  src={image.src}
                  alt={image.alt}
                />
              </BentoCell>
            ))}
          </BentoGrid>

          <ContainerScale className="z-10 text-center px-4">
            <h2
              ref={headingRef}
              className="font-display font-semibold uppercase text-[44px] sm:text-[72px] lg:text-[95px] leading-[1.02] tracking-tight text-zinc-950 whitespace-nowrap flex items-center justify-center gap-[0.22em]"
            >
              <span className="inline-block overflow-hidden pb-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={
                    isInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "100%", opacity: 0 }
                  }
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  Our
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden pb-1">
                <motion.span
                  className="font-semibold not-italic inline-block pr-1"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={
                    isInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "100%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.9,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    fontStyle: "normal",
                    background: "linear-gradient(135deg, #00937e, #00629f)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Campuses
                </motion.span>
              </span>
            </h2>
          </ContainerScale>
        </div>
      </ContainerScroll>
    </section>
  );
}
