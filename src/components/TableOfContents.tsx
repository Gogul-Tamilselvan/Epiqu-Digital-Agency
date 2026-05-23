"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    // Find all h2 and h3 elements within the prose content
    const elements = Array.from(document.querySelectorAll(".prose h2, .prose h3"));
    
    // Assign IDs if they don't have one and collect them
    const tocItems: TOCItem[] = elements.map((elem, index) => {
      let id = elem.id;
      if (!id) {
        id = elem.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `heading-${index}`;
        elem.id = id;
      }
      return {
        id,
        title: elem.textContent || "",
        level: elem.tagName.toLowerCase() === "h2" ? 2 : 3,
      };
    });

    setHeadings(tocItems);

    // Set up IntersectionObserver to highlight active heading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px" }
    );

    elements.forEach((elem) => observer.observe(elem));

    return () => {
      elements.forEach((elem) => observer.unobserve(elem));
    };
  }, []);

  if (headings.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 sticky top-24 hidden lg:block w-64 shrink-0">
      <h3 className="text-white font-display font-medium text-lg mb-4">Table of Contents</h3>
      <nav className="flex flex-col gap-3">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            onClick={(e) => {
              e.preventDefault();
              const target = document.getElementById(heading.id);
              if (target) {
                target.scrollIntoView({ behavior: "smooth" });
                setActiveId(heading.id);
              }
            }}
            className={`text-sm transition-colors line-clamp-2 ${
              heading.level === 3 ? "ml-4" : ""
            } ${
              activeId === heading.id
                ? "text-[#0041c1] font-medium"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {heading.title}
          </a>
        ))}
      </nav>
    </div>
  );
}
