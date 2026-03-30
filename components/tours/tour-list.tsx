"use client"

import { Tour } from "@/lib/tours-data"
import { TourCard } from "./tour-card"

export interface TourListProps {
  tours: Tour[]
  columns?: 1 | 2 | 3 | 4
  showBookButton?: boolean
  className?: string
}

export function TourList({
  tours,
  columns = 2,
  showBookButton = true,
  className,
}: TourListProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-6 md:gap-8 ${className || ""}`}>
      {tours.map((tour, index) => (
        <TourCard
          key={tour.id}
          tour={tour}
          showBookButton={showBookButton}
          className={`stagger-animation`}
          style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
