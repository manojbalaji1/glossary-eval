"use client";

import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionContext";
import { saveUserInfo } from "@/lib/firebase";

export default function Instructions() {
  const router = useRouter();
  const { sessionId, expertiseLevel, learningMethod } = useSession();

  const handleAgree = async () => {
    if (sessionId && expertiseLevel) {
      await saveUserInfo(sessionId, expertiseLevel, learningMethod);
    }
    router.push("/evaluate");
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-card border border-border rounded-2xl shadow-xl p-8 space-y-8 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-hindu-red-800 font-serif">About This Evaluation</h1>
        </div>

        <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
          <p>
            Welcome to the Sanskrit Glossary Evaluation. The purpose of this study is to understand how different levels of translation and glossary details assist in the comprehension of traditional Sanskrit shlokas.
          </p>
          <div className="bg-saffron-50/50 p-6 rounded-xl border border-saffron-100 space-y-4">
            <h3 className="font-semibold text-hindu-orange-600 text-xl">How it works:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>You will be presented with a Sanskrit Shloka.</li>
              <li>You may also see a translation and/or a glossary of terms.</li>
              <li>You will rate your level of understanding on a scale of 1 to 5.</li>
              <li>You can pause and resume anytime; your session progress is saved locally.</li>
            </ul>
          </div>
          <p className="text-sm text-gray-500 italic text-center">
            Participation is entirely voluntary, and your responses will remain anonymous.
          </p>
        </div>

        <div className="pt-6 flex justify-center border-t border-border">
          <button
            onClick={handleAgree}
            className="px-8 py-3 bg-hindu-red-700 hover:bg-hindu-red-800 text-white rounded-xl text-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Yes, I agree to proceed
          </button>
        </div>
      </div>
    </main>
  );
}
