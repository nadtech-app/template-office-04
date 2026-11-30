"use client";
import { useState } from "react";
import { type Product } from "@/lib/data";
import { Grid } from "./ui";

export default function Tabs({ tabs }: { tabs: { title: string; items: Product[] }[] }) {
  const [i, setI] = useState(0);
  return (
    <>
      <div className="mb-8 flex justify-center gap-6" role="tablist">
        {tabs.map((t, k) => (
          <button key={t.title} role="tab" aria-selected={i === k} onClick={() => setI(k)}
            className={`pb-1 text-sm font-semibold uppercase ${i === k ? "border-b-2 border-[var(--brand)] text-[var(--brand)]" : "text-[var(--ink)]"}`}>{t.title}</button>
        ))}
      </div>
      <Grid items={tabs[i].items} />
    </>
  );
}
