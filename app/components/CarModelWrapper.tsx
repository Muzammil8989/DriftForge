"use client";

import dynamic from "next/dynamic";

const CarModel = dynamic(() => import("./CarModel"), { ssr: false });

export default function CarModelWrapper() {
  return <div className="w-full h-full"><CarModel /></div>;
}
