"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import shlokasData from "@/data/shlokas.json";

interface SessionContextType {
  sessionId: string | null;
  expertiseLevel: string | null;
  learningMethod: string | null;
  shuffledIds: string[] | null;
  setExpertiseLevel: (level: string) => void;
  setLearningMethod: (method: string) => void;
  startSession: () => void;
  clearSession: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [expertiseLevel, setExpertiseLevelState] = useState<string | null>(null);
  const [learningMethod, setLearningMethodState] = useState<string | null>(null);
  const [shuffledIds, setShuffledIdsState] = useState<string[] | null>(null);

  useEffect(() => {
    // Load from local storage on mount
    const storedSession = localStorage.getItem("glossary_eval_session");
    if (storedSession) {
      setSessionId(storedSession);
    }
    const storedExpertise = localStorage.getItem("glossary_eval_expertise");
    if (storedExpertise) {
      setExpertiseLevelState(storedExpertise);
    }
    const storedLearning = localStorage.getItem("glossary_eval_learning");
    if (storedLearning) {
      setLearningMethodState(storedLearning);
    }
    const storedOrder = localStorage.getItem("glossary_eval_order");
    if (storedOrder) {
      setShuffledIdsState(JSON.parse(storedOrder));
    }
  }, []);

  const setExpertiseLevel = (level: string) => {
    setExpertiseLevelState(level);
    localStorage.setItem("glossary_eval_expertise", level);
  };

  const setLearningMethod = (method: string) => {
    setLearningMethodState(method);
    localStorage.setItem("glossary_eval_learning", method);
  };

  const startSession = () => {
    let currentSession = localStorage.getItem("glossary_eval_session");
    if (!currentSession) {
      currentSession = uuidv4();
      localStorage.setItem("glossary_eval_session", currentSession);
      
      const ids = shlokasData.map(item => item.id);
      const shuffled = [...ids].sort(() => Math.random() - 0.5);
      localStorage.setItem("glossary_eval_order", JSON.stringify(shuffled));
      setShuffledIdsState(shuffled);
    } else {
      const storedOrder = localStorage.getItem("glossary_eval_order");
      if (storedOrder) {
        setShuffledIdsState(JSON.parse(storedOrder));
      } else {
        const ids = shlokasData.map(item => item.id);
        const shuffled = [...ids].sort(() => Math.random() - 0.5);
        localStorage.setItem("glossary_eval_order", JSON.stringify(shuffled));
        setShuffledIdsState(shuffled);
      }
    }
    setSessionId(currentSession);
  };

  const clearSession = () => {
    localStorage.removeItem("glossary_eval_session");
    localStorage.removeItem("glossary_eval_expertise");
    localStorage.removeItem("glossary_eval_learning");
    localStorage.removeItem("glossary_eval_order");
    setSessionId(null);
    setExpertiseLevelState(null);
    setLearningMethodState(null);
    setShuffledIdsState(null);
  };

  return (
    <SessionContext.Provider
      value={{
        sessionId,
        expertiseLevel,
        learningMethod,
        shuffledIds,
        setExpertiseLevel,
        setLearningMethod,
        startSession,
        clearSession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}
