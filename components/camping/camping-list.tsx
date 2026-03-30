"use client"

import { CampingExperience } from "@/lib/camping-data"
import { CampingCard } from "./camping-card"

export interface CampingListProps {
  experiences: CampingExperience[]
  columns?: 1 | 2 | 3 | 4
  showBookButton?: boolean
  className?: string
}

export function CampingList({
  experiences,
  columns = 3,
  showBookButton = true,
  className,
}: CampingListProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-6 md:gap-8 ${className || ""}`}>
      {experiences.map((experience, index) => (
        <CampingCard
          key={experience.id}
          experience={experience}
          showBookButton={showBookButton}
          className="stagger-animation"
          style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
