import React, { useState } from "react";

interface BadgeProps {
  label: string;
  count?: number;
}

export const StatusBadge: React.FC<BadgeProps> = ({ label, count = 0 }) => {
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      className={active ? "badge active" : "badge"}
      onClick={() => setActive((prev) => !prev)}
    >
      <span>{label}</span>
      <strong>{count}</strong>
    </button>
  );
};
