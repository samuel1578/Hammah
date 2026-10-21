import type { Availability } from "@/types/products";

interface AvailabilityLabelProps {
  availability: Availability;
  className?: string;
}

export function AvailabilityLabel({ availability, className = "" }: AvailabilityLabelProps) {
  const label = {
    AVAILABLE: "Available",
    COMING_SOON: "Coming soon",
    SOLD_OUT: "Sold out",
  }[availability];

  return (
    <span
      className={`availability-badge ${className}`}
    >
      {label}
    </span>
  );
}
