"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-4 sm:py-5">
            <button
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between text-left group gap-4"
              aria-expanded={isOpen}
            >
              <span className="font-heading font-medium text-base sm:text-lg text-[#171A19] group-hover:text-accent transition-colors">
                {item.question}
              </span>
              <span
                className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted group-hover:border-accent group-hover:text-accent transition-all",
                  isOpen && "bg-[#EAF0EC] border-[#CCDCD1] text-accent rotate-180"
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="mt-3 pr-10 text-sm sm:text-base text-muted-dark leading-relaxed animate-fadeIn">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
