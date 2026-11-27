"use client";

import { MessMenu } from "@/components/MessMenu";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    // Check if this is the first load (not a refresh)
    const hasRefreshed = sessionStorage.getItem("hasRefreshed");
    
    if (!hasRefreshed) {
      sessionStorage.setItem("hasRefreshed", "true");
      window.location.reload();
    }
  }, []);

  return <MessMenu />;
}
