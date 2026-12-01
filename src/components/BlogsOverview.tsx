"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function BlogsOverview() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  const blogs = [
    {
      name: "Affordable Roofers Near Me in Hawthorne, NJ",
      path: "affordable-roofers-near-me-hawthorne-nj",
    },
    {
      name: "Who Should You Call to Fix a Leaking Skylight? A Homeowner's Guide",
      path: "who-to-call-to-fix-a-leaking-skylight",
    },
    {
      name: "Who Can Evaluate Recurring Leaks at Roofs, Windows, and Exterior Walls?",
      path: "who-evaluates-recurring-roof-window-wall-leaks",
    },
    {
      name: "Basement Leaking After Heavy Rain? Hawthorne, NJ Guide",
      path: "basement-leaking-after-heavy-rain-hawthorne-nj",
    },
    {
      name: "Gutter Maintenance Checklist",
      path: "gutter-maintenance-checklist-hawthorne-nj",
    },
    {
      name: "Skylight Installation in New Jersey: What Every Homeowner Should Know Before Starting",
      path: "skylight-repair-hawthorne-nj",
    },
    {
      name: "Skylight Maintenance Services in Hawthorne NJ: Repair, Installation & Protection",
      path: "skylight-maintenance-services-hawthorne-nj",
    },
    {
      name: "Basement Waterproofing Near Me in Hawthorne NJ",
      path: "basement-waterproofing-near-me-hawthorne-nj",
    },
    {
      name: "2026 Guide: Siding Installation Cost in Hawthorne, NJ?",
      path: "siding-installation-cost-hawthorne-nj",
    },
     {
      name: "How Weather Affects Your Home’s Waterproofing Needs",
      path: "new-jersey-weather-home-waterproofing-guide",
    },
    {
      name: "Professional Gutter Installation NJ",
      path: "gutter-installation-hawthorne",
    },
    {
      name: "How New Siding Increases Property Value",
      path: "how-new-siding-increases-property-value-hawthorne-nj",
    },
    {
      name: "What to Expect When Hiring a Roof Repair Service",
      path: "what-to-expect-roof-repair-service-hawthorne-nj",
    },
    {
      name: "Seasonal Roof Maintenance Tips",
      path: "seasonal-roof-maintenance-hawthorne-nj",
    },
    {
      name: "How to Protect Your Home from Moisture Damage in Hawthorne, NJ",
      path: "protect-home-moisture-damage-hawthorne-nj",
    },
    {
      name: "Hawthorne NJ Roofing Repair Specialists You Can Trust",
      path: "hawthorne-nj-roofing-repair-specialists-you-can-trust",
    },
    {
      name: "How to Know When It’s Time to Repair or Replace Your Roof",
      path: "how-to-know-when-its-time-to-repair-or-replace-your-roof",
    },
    {
      name: "Stop Leaks Before They Start: Top Waterproofing Solutions in Hawthorne, NJ",
      path: "stop-leaks-before-they-start-waterproofing-hawthorne-nj",
    },
    {
      name: "Professional Skylight Installation in Hawthorne, NJ – Bring Natural Light to Your Home",
      path: "skylight-installation-hawthorne-nj",
    },
    {
      name: "Transform Your Home with These Gutter Installation Tips in Hawthorne NJ",
      path: "gutter-installation-hawthorne-nj",
    },
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const buttonTopPosition = isMounted
    ? pathname === "/"
      ? "top-[155px]"
      : "top-[265px]"
    : "top-[155px]";

  if (!isMounted) return null;

  return (
    <>
      {!isOpen && (
        <button
          className={`fixed right-0 ${buttonTopPosition} mt-[-115px] md:mt-0 md:top-[200px] z-40 btn_hotline`}
          onClick={() => setIsOpen(true)}
        >
          <div className="px-4 py-2 bg-[#e07b3b] border border-gray-400 shadow-lg lg:shadow-xl hover:bg-[#e07b3b]/80 hover:border hover:border-gray-200 text-white uppercase font-semibold rounded-l-3xl">
            SELECT Blog
          </div>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed z-20 inset-0 bg-black/80 cursor-pointer"
              onClick={() => setIsOpen(false)}
            ></motion.div>

            <motion.div
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed z-50 inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            >
              <div className="relative bg-white mt-40 border border-gray-200 rounded-xl w-full max-w-3xl shadow-2xl px-8 py-10 transition-all duration-300 ease-in-out">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-gray-800" />
                </button>

                <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-4 md:mb-8">
                  SELECT BLOG
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-h-[350px] overflow-y-auto pr-2">
                  {blogs.map((plan, index) => (
                    <Link key={index} href={`/blog/${plan.path}`}>
                      <div
                        className="group p-2 h-full min-h-[50px] flex items-center rounded-lg bg-gray-300 hover:bg-primary shadow-sm hover:shadow-md cursor-pointer transition-all"
                        onClick={() => setIsOpen(false)}
                      >
                        <h2 className="text-sm md:text-base font-medium text-gray-800 group-hover:text-white text-center w-full">
                          {plan.name}
                        </h2>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
