"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { EventItem } from "@/types";

interface EventCardProps {
  event: EventItem;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <article
      className="group bg-white rounded-2xl overflow-hidden p-3 border border-zinc-200/80 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
      style={{ borderRadius: "calc(var(--radius) * 1)" }}
    >
      <div
        className="relative w-full overflow-hidden bg-zinc-900 shrink-0"
        style={{
          height: "calc(var(--spacing) * 65)",
          borderRadius: "calc(var(--radius) * 1)",
        }}
      >
        <Image
          src={event.featuredImage}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-xl bg-white/95 backdrop-blur-xs text-zinc-900 text-[10px] font-kanit font-semibold uppercase tracking-wider shadow-xs truncate max-w-[130px]">
            {event.category}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-zinc-950/80 backdrop-blur-xs text-white text-[10px] font-kanit font-semibold tracking-wider truncate max-w-[120px]">
            {event.campus}
          </span>
        </div>
      </div>

      <div className="pt-3 pb-1 px-1 flex flex-col flex-1 justify-between">
        <h3 className="font-display text-[15px] font-medium tracking-[0.4px] text-zinc-950 group-hover:text-brand-primary transition-colors leading-snug line-clamp-3 mb-2">
          {event.title}
        </h3>

        <div>
          <div className="border-t border-zinc-200/80 my-2.5" />
          <div className="flex items-center justify-between text-xs text-zinc-500 font-kanit pt-0.5">
            <div className="flex items-center gap-1.5 font-medium text-zinc-700">
              <Calendar className="w-3.5 h-3.5 text-brand-primary shrink-0" />
              <span>{event.date}</span>
            </div>
            {event.time && (
              <div className="flex items-center gap-1 text-[11px] text-zinc-400 font-normal">
                <Clock className="w-3 h-3 text-zinc-400 shrink-0" />
                <span>{event.time.split("-")[0].trim()}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
