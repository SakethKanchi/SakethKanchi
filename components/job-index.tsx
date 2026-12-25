"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";

/** Desktop index beside the job cards. Marks the card crossing the reading line. */
export function JobIndex({ jobs }: { jobs: { id: string; company: string; role: string }[] }) {
  const [current, setCurrent] = useState(jobs[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setCurrent(hit.target.id);
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const { id } of jobs) {
      const card = document.getElementById(id);
      if (card) observer.observe(card);
    }
    return () => observer.disconnect();
  }, [jobs]);

  return (
    <nav aria-label="Jobs" className="mt-8 hidden gap-1 lg:grid">
      {jobs.map((job) => (
        <ButtonLink
          key={job.id}
          href={`#${job.id}`}
          variant={job.id === current ? "default" : "ghost"}
          aria-current={job.id === current ? "location" : undefined}
          className="h-auto flex-col items-start gap-0 px-4 py-2.5 text-left"
        >
          <span className="font-bold">{job.company}</span>
          <span className="text-base font-normal">{job.role}</span>
        </ButtonLink>
      ))}
    </nav>
  );
}
