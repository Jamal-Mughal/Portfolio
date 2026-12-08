"use client";

import { useEffect, useState } from "react";

const roles = ["QA Engineer", "Manual Tester", "Automation Tester"];

export default function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block h-6 w-56 overflow-hidden align-bottom sm:w-64">
      {roles.map((role, i) => (
        <span
          key={role}
          className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out motion-reduce:transition-none md:justify-start"
          style={{
            transform: i === index ? "translateY(0)" : i < index ? "translateY(-100%)" : "translateY(100%)",
            opacity: i === index ? 1 : 0,
          }}
        >
          {role}
        </span>
      ))}
    </span>
  );
}
