"use client";

import { useMemo, useState } from "react";
import { TechniqueCard } from "@/components/TechniqueCard";
import type { Technique } from "@/components/TechniqueCard";
import { techniques as allTechniques } from "@/data/techniques";
import styles from "./page.module.css";

const categories = ["All", ...Array.from(new Set(allTechniques.map((t) => t.category)))];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return allTechniques.filter((technique) => {
      const matchesCategory = category === "All" || technique.category === category;
      if (!matchesCategory) {
        return false;
      }
      if (!text) {
        return true;
      }
      const haystack = [
        technique.title,
        technique.description,
        technique.action,
        technique.payoff,
        technique.microHabit,
        technique.category
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(text);
    });
  }, [category, query]);

  const [pinned, rest] = useMemo<[Technique[], Technique[]]>(() => {
    const pinnedSet = new Set(pinnedIds);
    const pinnedItems = filtered.filter((technique) => pinnedSet.has(technique.id));
    const remainingItems = filtered.filter((technique) => !pinnedSet.has(technique.id));
    return [pinnedItems, remainingItems];
  }, [filtered, pinnedIds]);

  const togglePinned = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );
  };

  const results = [...pinned, ...rest];

  return (
    <main>
      <header className={styles.hero}>
        <div>
          <h1>Technique Studio</h1>
          <p className="tagline">
            Explore fresh, bite-sized techniques designed to unlock more momentum, clarity, and
            delight in your workday. Filter, pin, and remix them into your personal playbook.
          </p>
        </div>
        <div className={styles.heroAside}>
          <span className={styles.statHeadline}>{results.length}</span>
          <span className={styles.statLabel}>techniques match</span>
        </div>
      </header>

      <section className="cluster">
        <div className="filters">
          <div className="segmented" role="tablist" aria-label="Categories">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                className={option === category ? "active" : ""}
                onClick={() => setCategory(option)}
                role="tab"
                aria-selected={option === category}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <label className="search">
          <span aria-hidden="true">🔍</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by theme, feeling, or keyword"
            aria-label="Search techniques"
          />
        </label>
      </section>

      {results.length === 0 ? (
        <div className="grid-empty">
          <h2>No techniques found</h2>
          <p>
            Update your search or category filters to surface a different set of experiments to try.
          </p>
        </div>
      ) : (
        <section className="grid">
          {results.map((technique) => (
            <TechniqueCard
              key={technique.id}
              technique={technique}
              isPinned={pinnedIds.includes(technique.id)}
              onTogglePin={togglePinned}
            />
          ))}
        </section>
      )}
    </main>
  );
}
