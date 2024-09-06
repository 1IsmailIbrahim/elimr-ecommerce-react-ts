import { useState, useEffect } from "react";

interface Breakpoint {
  width: number;
  limit: number;
}

const breakpoints: Breakpoint[] = [
  { width: 1920, limit: 15 },
  { width: 1440, limit: 10 },
  { width: 1024, limit: 8 },
  { width: 768, limit: 6 },
  { width: 0, limit: 4 },
];

const useDynamicLimit = () => {
  const [limit, setLimit] = useState<number>(9);

  const updateLimit = () => {
    const screenWidth = window.innerWidth;
    const breakpoint = breakpoints.find(
      (breakpoint) => screenWidth >= breakpoint.width
    );
    if (breakpoint) {
      setLimit(breakpoint.limit);
    }
  };

  useEffect(() => {
    updateLimit();
    window.addEventListener("resize", updateLimit);

    return () => {
      window.removeEventListener("resize", updateLimit);
    };
  }, []);

  return limit;
};

export default useDynamicLimit;
