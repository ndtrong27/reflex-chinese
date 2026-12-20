"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { PricingModal } from "@/components/PricingModal";
import { StudyPlanWorkspace } from "@/components/study-plan/StudyPlanWorkspace";

export default function StudyPlanPage() {
  const router = useRouter();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] dark:bg-[#11181C] text-[#1C1917] dark:text-[#F8FAFC]">
      <Header soundEnabled={soundEnabled} onToggleSound={() => setSoundEnabled((prev) => !prev)} onOpenPricing={() => setIsPricingOpen(true)} onLogoClick={() => router.push("/")} />
      <main className="flex-1 w-full"><StudyPlanWorkspace /></main>
      <PricingModal isOpen={isPricingOpen} onClose={() => setIsPricingOpen(false)} trialDaysLeft={6} />
    </div>
  );
}
