"use client";

import { useSession } from "@/context/SessionContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ThankYou() {
  const router = useRouter();
  const { clearSession } = useSession();

  const handleRestart = () => {
    clearSession();
    router.push("/");
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-card border border-border rounded-2xl shadow-xl p-10 text-center space-y-6 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-hindu-red-800 font-serif">Thank You!</h1>
        <p className="text-lg text-foreground/80">
          Your evaluation has been successfully submitted. We deeply appreciate your time and effort in helping us understand Sanskrit comprehension better.
        </p>
        <p className="text-xl font-medium text-saffron-600 font-serif">
          धन्यवादः (Dhanyavādah)
        </p>
        
        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push("/evaluate")}
            className="px-8 py-3 bg-white text-hindu-orange-600 border-2 border-hindu-orange-600 hover:bg-hindu-orange-50 rounded-xl font-semibold transition-all shadow-sm"
          >
            Resume Evaluation
          </button>
          <button
            onClick={handleRestart}
            className="px-8 py-3 bg-hindu-orange-600 hover:bg-hindu-orange-700 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
          >
            Start New Evaluation
          </button>
        </div>
      </div>
    </main>
  );
}
