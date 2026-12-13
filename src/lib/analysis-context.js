import { createContext, useContext, useState, useCallback } from "react";

const AnalysisContext = createContext(null);

export function AnalysisProvider({ children }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = useCallback(async (sessionId) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/analysis/${sessionId}`);
      const data = await response.json();
      setAnalysis(data);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearAnalysis = useCallback(() => {
    setAnalysis(null);
  }, []);

  return (
    <AnalysisContext.Provider value={{ analysis, loading, runAnalysis, clearAnalysis }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error("useAnalysis must be used within <AnalysisProvider>");
  return ctx;
}
