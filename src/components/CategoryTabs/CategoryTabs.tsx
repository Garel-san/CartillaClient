"use client";
import { useEffect, useRef } from "react";
import styles from "./CategoryTabs.module.css";
import { Category } from "@/types";

interface CategoryTabsProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
}

export default function CategoryTabs({
  categories,
  activeId,
  onSelect,
}: CategoryTabsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = ref.current?.querySelector(
      '[data-active="true"]',
    ) as HTMLElement;
    active?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeId]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs} ref={ref}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            data-active={cat.id === activeId}
            className={`${styles.tab} ${cat.id === activeId ? styles.active : ""}`}
            onClick={() => onSelect(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
