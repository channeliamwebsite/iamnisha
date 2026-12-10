"use client";

import { useEffect, useState } from "react";

/**
 * True on devices that should get the calm version of the motion: Data Saver on,
 * few CPU cores, or little memory. Starts false so server and client render alike.
 */
export function useLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => {
    const n = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    setLow(
      Boolean(n.connection?.saveData) ||
        (n.hardwareConcurrency !== undefined && n.hardwareConcurrency <= 4) ||
        (n.deviceMemory !== undefined && n.deviceMemory <= 2),
    );
  }, []);
  return low;
}
