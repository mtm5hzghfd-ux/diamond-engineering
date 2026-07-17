"use client";
import { FormEvent, useState } from "react";

type Message = { role: "bot" | "user"; text: string };

const responses: Array<[RegExp, string]> = [
  [/bim|gemelo|digital twin/i, "Trabajamos con BIM y gemelos digitales para anticipar interferencias, simular escenarios y optimizar el ciclo de vida del activo."],
  [/ia|inteligencia|riesgo|predic/i, "Nuestra IA ayuda a identificar riesgos, mejorar productividad y evaluar decisiones de costo, plazo y sostenibilidad."],
  [/cotiz|precio|presupuesto|costo/i, "Puede usar el simulador para un rango referencial. Para una propuesta precisa, comparta el tipo de proyecto y su ubicación con nuestro equipo."],
  [/sostenib|ambient|carbono/i, "Integramos criterios de sostenibilidad desde el diseño hasta la operación para reducir impacto ambiental y aumentar el valor del activo."],
  [/contact|hablar|asesor|whatsapp/i, "Puede contactar a nuestro equipo por WhatsApp desde el cotizador o escribir a hello@diamond.global."],
];

function reply(question: string) {
  return responses.find(([pattern]) => pattern.test(question))?.[1] ?? "Gracias por su consulta. DIAMOND combina ingeniería, construcción, BIM, gemelos digitales e IA. ¿Desea conocer nuestras capacidades, solicitar una cotización o hablar con un especialista?";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "bot", text: "Hola, soy DIAMOND Assistant. ¿Cómo puedo ayudarle con su proyecto?" }]);

  function send(event: FormEvent) {
    event.preventDefault(); const question = input.trim(); if (!question) return;
    setMessages(current => [...current, { role: "user", text: question }, { role: "bot", text: reply(question) }]); setInput("");
  }
  return <div className="fixed bottom-5 right-5 z-50 font-sans"><button aria-label="Abrir asistente DIAMOND" onClick={() => setOpen(value => !value)} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#75d1ff] text-2xl text-[#081019] shadow-xl transition hover:scale-105">◈</button>{open && <section aria-label="DIAMOND Assistant" className="absolute bottom-16 right-0 flex h-[460px] w-[min(360px,calc(100vw-40px))] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl"><header className="flex items-center justify-between bg-[#0a0d12] px-5 py-4 text-white"><div><p className="font-display text-sm font-bold tracking-[.14em]">DIAMOND</p><p className="mt-1 text-xs text-[#75d1ff]">● Assistant en línea</p></div><button aria-label="Cerrar chat" className="text-xl text-white/70" onClick={() => setOpen(false)}>×</button></header><div className="flex-1 space-y-4 overflow-y-auto bg-[#f6f8f9] p-4">{messages.map((message, index) => <div key={index} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "bot" ? "bg-white text-black/70 shadow-sm" : "ml-auto bg-[#0a0d12] text-white"}`}>{message.text}</div>)}</div><form onSubmit={send} className="flex gap-2 border-t border-black/10 p-3"><input value={input} onChange={event => setInput(event.target.value)} className="min-w-0 flex-1 rounded-full bg-black/[.05] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#75d1ff]" placeholder="Escriba su consulta…" /><button className="rounded-full bg-[#0a0d12] px-4 text-sm font-semibold text-white" type="submit">Enviar</button></form></section>}</div>;
}
