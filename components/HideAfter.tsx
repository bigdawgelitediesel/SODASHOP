"use client";

import { useEffect, useState } from "react";

// Renders its children until `until` (an ISO time) passes, checked in the visitor's browser.
export default function HideAfter({ until, children }: { until: string; children: React.ReactNode }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (Date.now() >= Date.parse(until)) setShow(false);
  }, [until]);
  return show ? <>{children}</> : null;
}
