"use client";

import React from "react";

interface HeroSplitWordsProps {
  text: string;
}

export default function HeroSplitWords({ text }: HeroSplitWordsProps) {
  return (
    <span className="inline-block overflow-hidden pb-1">
      {text.split(" ").map((word, index) => (
        <span
          key={index}
          className="anim-word inline-block mr-[0.25em] translate-y-full opacity-0"
        >
          {word}
        </span>
      ))}
    </span>
  );
}
