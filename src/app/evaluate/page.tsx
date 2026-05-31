"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionContext";
import shlokasData from "@/data/shlokas.json";
import { saveScore, getScore } from "@/lib/firebase";

export default function Evaluate() {
  const router = useRouter();
  const { sessionId, shuffledIds } = useSession();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rating, setRating] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const currentId = shuffledIds?.[currentIndex];
  const currentTriplet = shlokasData.find(item => item.id === currentId) || shlokasData[0]; // fallback to avoid undefined errors during hydration
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === (shuffledIds ? shuffledIds.length - 1 : shlokasData.length - 1);

  useEffect(() => {
    if (!sessionId) {
      router.push("/");
      return;
    }
    loadRating();
  }, [currentIndex, sessionId]);

  const loadRating = async () => {
    setIsLoading(true);
    setRating(null);
    if (sessionId && currentTriplet) {
      const existingScore = await getScore(sessionId, currentTriplet.id);
      if (existingScore) {
        setRating(existingScore);
      }
    }
    setIsLoading(false);
  };

  const handleRate = async (val: number) => {
    setRating(val);
    // Optionally auto-save when they click a rating
    if (sessionId && currentTriplet) {
      setIsSaving(true);
      await saveScore(sessionId, currentTriplet.id, val);
      setIsSaving(false);
    }
  };

  const handleNext = async () => {
    if (!rating) return;
    
    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed the evaluation
      router.push("/thank-you");
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (isLoading || !sessionId || !shuffledIds || !currentId) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-pulse text-saffron-600 font-semibold text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-3xl w-full bg-card border border-border rounded-2xl shadow-xl p-6 sm:p-8 space-y-8 animate-fade-in">
        
        <div className="flex justify-between items-center text-sm font-medium text-hindu-orange-600 border-b border-border pb-4">
          <span>Question {currentIndex + 1} of {shuffledIds?.length || shlokasData.length}</span>
          {isSaving && <span className="animate-pulse text-hindu-red-700">Saving...</span>}
        </div>

        {/* Shloka Section */}
        <div className="space-y-4 bg-saffron-50/30 p-6 rounded-xl border border-saffron-100/50">
          <h2 className="text-xl font-semibold text-hindu-red-800 font-serif">Shloka</h2>
          <p className="text-xl sm:text-2xl leading-relaxed font-medium whitespace-pre-wrap text-center text-foreground font-serif">
            {currentTriplet.shloka}
          </p>
        </div>

        {/* Translation Section */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-hindu-red-800">Translation</h2>
          <p className="text-lg leading-relaxed text-foreground/80 bg-gray-50 p-4 rounded-lg">
            {currentTriplet.translation}
          </p>
        </div>

        {/* Glossary Section */}
        {currentTriplet.glossary && Object.keys(currentTriplet.glossary).length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-hindu-red-800">Glossary</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 p-4 rounded-lg">
              {Object.entries(currentTriplet.glossary).map(([word, meaning], idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-semibold text-hindu-orange-600">{word}</span>
                  <span className="text-foreground/70">{meaning as string}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rating Section */}
        <div className="pt-6 border-t border-border space-y-4">
          <h3 className="text-center text-lg font-medium text-foreground">
            Rate your understanding of this Shloka (1-5)
          </h3>
          <div className="flex justify-center gap-2 sm:gap-4">
            {[1, 2, 3, 4, 5].map((val) => (
              <button
                key={val}
                onClick={() => handleRate(val)}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full text-xl font-bold transition-all duration-200 shadow-sm flex items-center justify-center border-2 ${
                  rating === val
                    ? "bg-hindu-red-700 text-white border-hindu-red-800 transform scale-110 shadow-md"
                    : "bg-white text-foreground border-border hover:border-hindu-red-500 hover:text-hindu-red-700"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-4">
          <button
            onClick={handlePrevious}
            disabled={isFirst}
            className="px-6 py-2 rounded-xl font-medium text-foreground bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={!rating}
            className="px-8 py-2 bg-saffron-600 hover:bg-saffron-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
          >
            {isLast ? "Finish" : "Next"}
          </button>
        </div>

      </div>
    </main>
  );
}
