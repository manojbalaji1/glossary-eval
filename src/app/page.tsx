"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionContext";

const levels = [
  "New to Sanskrit",
  "Beginning",
  "Intermediate",
  "Advanced",
];

export default function Home() {
  const router = useRouter();
  const { setExpertiseLevel, setLearningMethod, startSession } = useSession();
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [learningMethodInput, setLearningMethodInput] = useState<string>("");

  const handleNext = () => {
    if (!selectedLevel) return;
    
    setExpertiseLevel(selectedLevel);
    if (selectedLevel !== "New to Sanskrit") {
      setLearningMethod(learningMethodInput);
    } else {
      setLearningMethod("N/A");
    }
    
    startSession();
    router.push("/instructions");
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-card border border-border rounded-2xl shadow-xl p-8 space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-hindu-red-800 font-serif">Sanskrit Evaluation</h1>
          <p className="text-lg text-hindu-orange-600">Welcome. Let us begin by understanding your current expertise.</p>
        </div>

        <div className="space-y-4">
          <label className="block text-xl font-medium text-foreground mb-4">
            What is your expertise level in Sanskrit?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`py-4 px-6 rounded-xl text-lg transition-all duration-200 border-2 ${
                  selectedLevel === level
                    ? "bg-saffron-500 border-saffron-600 text-white shadow-md transform scale-[1.02]"
                    : "bg-white border-border text-foreground hover:bg-saffron-50 hover:border-saffron-500"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {selectedLevel && selectedLevel !== "New to Sanskrit" && (
          <div className="space-y-3 animate-fade-in-up">
            <label className="block text-lg font-medium text-foreground">
              How did you learn Sanskrit?
            </label>
            <textarea
              value={learningMethodInput}
              onChange={(e) => setLearningMethodInput(e.target.value)}
              placeholder="E.g., School, self-taught, online courses, traditional guru..."
              className="w-full p-4 rounded-xl border-2 border-border focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20 outline-none transition-all resize-none h-32 bg-white"
            />
          </div>
        )}

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleNext}
            disabled={!selectedLevel || (selectedLevel !== "New to Sanskrit" && !learningMethodInput.trim())}
            className="px-8 py-3 bg-hindu-red-700 hover:bg-hindu-red-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl text-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
