"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type ConsultationContextValue = {
  selectedService: string | null;
  selectService: (serviceId: string) => void;
};

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

/**
 * Coordinates service-card CTAs with the consultation form so selecting a
 * service pre-populates the form and scrolls smoothly to #contact.
 */
export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const selectService = useCallback((serviceId: string) => {
    setSelectedService(serviceId);
    const target = document.getElementById("contact");
    if (target) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => {
        const select = document.getElementById("contact-service");
        if (select instanceof HTMLElement) select.focus({ preventScroll: true });
      }, reduced ? 0 : 650);
    }
  }, []);

  return (
    <ConsultationContext.Provider value={{ selectedService, selectService }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    return { selectedService: null, selectService: () => {} };
  }
  return ctx;
}
