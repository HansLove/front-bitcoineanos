"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import ContactModal from "@/components/ContactModal";
import { Navbar } from "@/components/navbar";
import { ContactModalContext } from "@/components/ModalContext";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // El inicio ya enlaza WhatsApp en el pie de página
  const esInicio = /^\/(en|es)?\/?$/.test(usePathname());
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <ContactModalContext.Provider value={{ open: () => setIsModalOpen(true), close: () => setIsModalOpen(false) }}>
      <Navbar />
      {children}
      {!esInicio && <FloatingWhatsApp />}
      {isModalOpen && <ContactModal closeModal={() => setIsModalOpen(false)} />}
    </ContactModalContext.Provider>
  );
}
