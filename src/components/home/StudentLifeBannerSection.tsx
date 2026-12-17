"use client";

import React from "react";
import MaskedHeading from "@/components/ui/MaskedHeading";
import ExperientialLearning from "@/components/home/ExperientialLearning";

export default function StudentLifeBannerSection() {
  return (
    <section
      id="student-life"
      className="py-24 text-white relative z-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(28deg, rgba(7, 116, 130, 1) 0%, rgba(0, 59, 77, 1) 48%, rgb(79 7 65) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-[15px]">
        <div className="flex flex-col items-center w-full">
          <MaskedHeading
            text="STUDENT LIFE"
            mediaType="video"
            src="/images/video.mp4"
            poster="/images/campus_explore.jpg"
            fillScale={1.25}
            parallax={26}
            reveal="rise"
            trigger="view"
            drift={18}
            brightness={1}
            saturation={1}
            grayscale={false}
            duration={1.1}
            stagger={0.17}
            align="center"
            weight={700}
            tracking={0.02}
            lineHeight={0.85}
            textScale={0.15}
            className="font-display uppercase text-[80px] md:text-[250px]"
            startTime={15}
            endTime={80}
          />
        </div>
        <ExperientialLearning />
      </div>
    </section>
  );
}
