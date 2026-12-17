"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronDown, Filter, MapPin, SlidersHorizontal } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EventsHero from "@/components/events/EventsHero";
import EventsSidebarFilters from "@/components/events/EventsSidebarFilters";
import EventCard from "@/components/events/EventCard";
import {
  filterEvents,
  getCampusOptions,
  getEventCategories,
  getEventsStatic,
  getFaqsBySectionStatic,
} from "@/services";

const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

export default function EventsPage() {
  const allEvents = getEventsStatic();
  const categories = getEventCategories();
  const campuses = getCampusOptions();
  const faqs = getFaqsBySectionStatic("blog-news-events");

  const [eventTab, setEventTab] = useState<"upcoming" | "past">("upcoming");
  const [selectedCampus, setSelectedCampus] = useState<string>("All Campuses");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Categories");
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [campusDropdownOpen, setCampusDropdownOpen] = useState<boolean>(false);

  const campusDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        campusDropdownRef.current &&
        !campusDropdownRef.current.contains(event.target as Node)
      ) {
        setCampusDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredEvents = useMemo(
    () =>
      filterEvents(allEvents, {
        tab: eventTab,
        campus: selectedCampus,
        category: selectedCategory,
      }),
    [allEvents, eventTab, selectedCampus, selectedCategory]
  );

  const handleResetFilters = () => {
    setSelectedCampus("All Campuses");
    setSelectedCategory("All Categories");
  };

  return (
    <div className="relative min-h-screen bg-white text-zinc-900 font-sans">
      <Header activeNav="Events" />
      <EventsHero />

      <section className="relative py-14 md:py-20 bg-zinc-50/70 border-b border-zinc-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[15px]">
          {/* MOBILE FILTER TRIGGER */}
          <div className="lg:hidden mb-6 flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-zinc-200 shadow-2xs">
            <div className="flex items-center gap-2 font-kanit font-normal text-[18px] text-zinc-900">
              <Filter className="w-4.5 h-4.5 text-brand-primary" />
              <span>Filter Events ({filteredEvents.length})</span>
            </div>
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-kanit font-semibold flex items-center gap-2 shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <EventsSidebarFilters
              categories={categories}
              campuses={campuses}
              selectedCategory={selectedCategory}
              selectedCampus={selectedCampus}
              onSelectCategory={setSelectedCategory}
              onSelectCampus={setSelectedCampus}
              onReset={handleResetFilters}
              mobileOpen={mobileFilterOpen}
              onCloseMobile={() => setMobileFilterOpen(false)}
            />

            <main className="lg:col-span-8 xl:col-span-9 flex flex-col">
              {/* RESULTS HEADER & CAMPUS DROPDOWN */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200/80">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 p-1 bg-zinc-200/70 rounded-xl w-fit">
                    <button
                      onClick={() => setEventTab("upcoming")}
                      className={`px-3.5 py-1.5 rounded-lg text-[16px] sm:text-[13px] font-normal transition-all duration-200 cursor-pointer ${
                        eventTab === "upcoming"
                          ? "bg-zinc-950 text-white shadow-xs"
                          : "text-zinc-600 hover:text-zinc-900"
                      }`}
                    >
                      Upcoming Events
                    </button>
                    <button
                      onClick={() => setEventTab("past")}
                      className={`px-3.5 py-1.5 rounded-lg text-[16px] sm:text-[13px] font-normal transition-all duration-200 cursor-pointer ${
                        eventTab === "past"
                          ? "bg-zinc-950 text-white shadow-xs"
                          : "text-zinc-600 hover:text-zinc-900"
                      }`}
                    >
                      Past Events
                    </button>
                  </div>

                  <div>
                    <h2 className="font-display font-medium text-[20px] text-zinc-950 tracking-tight">
                      {eventTab === "upcoming"
                        ? "Upcoming Events"
                        : "Past Events"}
                    </h2>
                    <p className="font-sans text-xs sm:text-sm text-zinc-500 mt-0.5">
                      Showing{" "}
                      <span className="font-semibold text-zinc-900">
                        {filteredEvents.length}
                      </span>{" "}
                      {filteredEvents.length === 1 ? "event" : "events"}{" "}
                      matching criteria
                    </p>
                  </div>
                </div>

                {/* DESKTOP CAMPUS DROPDOWN */}
                <div className="hidden lg:flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-end">
                  <div className="relative" ref={campusDropdownRef}>
                    <button
                      onClick={() => setCampusDropdownOpen((prev) => !prev)}
                      className={`px-4 py-2.5 rounded-full border text-[13px] font-medium uppercase tracking-wider flex items-center gap-2.5 transition-all duration-200 cursor-pointer shadow-2xs ${
                        campusDropdownOpen || selectedCampus !== "All Campuses"
                          ? "bg-zinc-950 text-white border-zinc-950 shadow-md"
                          : "bg-white text-zinc-800 border-zinc-200/90 hover:border-zinc-400 hover:bg-zinc-50"
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 ${
                          selectedCampus !== "All Campuses"
                            ? "text-brand-secondary"
                            : "text-zinc-500"
                        }`}
                      />
                      <span>
                        {selectedCampus === "All Campuses"
                          ? "Select Campus"
                          : selectedCampus}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          campusDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {campusDropdownOpen && (
                      <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-zinc-200/90 shadow-2xl py-2 z-30 animate-in fade-in zoom-in-95 duration-150">
                        <div className="px-3 py-1.5 mb-1 border-b border-zinc-100 flex items-center justify-between text-[11px] font-kanit font-bold text-zinc-400 uppercase tracking-wider">
                          <span>Filter by Campus</span>
                          {selectedCampus !== "All Campuses" && (
                            <button
                              onClick={() => {
                                setSelectedCampus("All Campuses");
                                setCampusDropdownOpen(false);
                              }}
                              className="text-brand-primary hover:underline lowercase font-normal cursor-pointer"
                            >
                              reset
                            </button>
                          )}
                        </div>

                        <div className="max-h-60 overflow-y-auto flex flex-col gap-1 px-1.5 py-1">
                          {campuses.map((campus) => {
                            const isSelected = selectedCampus === campus;
                            return (
                              <button
                                key={campus}
                                onClick={() => {
                                  setSelectedCampus(campus);
                                  setCampusDropdownOpen(false);
                                }}
                                className={`w-full text-left px-[10px] py-[5px] rounded-[5px] border-b border-[#ccc] text-[14px] font-normal flex items-center justify-start gap-2.5 transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-zinc-950 text-white border-zinc-950"
                                    : "text-zinc-700 hover:bg-zinc-100"
                                }`}
                              >
                                <div
                                  className={`w-2 h-2 rounded-full shrink-0 ${
                                    isSelected
                                      ? "bg-brand-secondary"
                                      : "bg-zinc-300"
                                  }`}
                                />
                                <span className="truncate">{campus}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* EVENT CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>

              {filteredEvents.length === 0 && (
                <div className="text-center py-20 px-6 bg-white rounded-3xl border border-zinc-200/80 shadow-xs flex flex-col items-center">
                  <div className="p-4 rounded-full bg-zinc-100 text-zinc-400 mb-4">
                    <Filter className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-medium text-2xl text-zinc-900 mb-2">
                    No Events Found
                  </h3>
                  <p className="font-sans text-zinc-500 text-sm max-w-md mx-auto mb-6">
                    No upcoming events match your selected campus or category
                    filter criteria. Try adjusting your filters.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 rounded-full bg-brand-primary text-white font-kanit font-medium text-xs uppercase tracking-wider hover:bg-brand-primary/90 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      <FAQs
        items={faqs}
        subtitle="Frequently asked questions regarding FV - IMSR masterclasses, workshops, and flagship business events."
      />
      <Footer />
    </div>
  );
}
