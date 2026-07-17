"use client";
import { useState } from "react";
import { languages } from "@/lib/content";
import { Logo } from "./logo";

const links = ["Capacidades", "Proyectos", "Innovación", "Sostenibilidad", "Empresa"];
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false); const [language, setLanguage] = useState("ES");
  return <header className="absolute inset-x-0 top-0 z-20 px-5 py-6 text-white md:px-10"><div className="mx-auto flex max-w-7xl items-center justify-between"><Logo /><nav className="hidden items-center gap-7 text-xs font-medium text-white/70 lg:flex">{links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="transition hover:text-white">{link}</a>)}</nav><div className="flex items-center gap-4"><select aria-label="Idioma" value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-transparent text-xs font-semibold text-white outline-none"><option className="text-black">{language}</option>{languages.filter(x => x !== language).map(x => <option className="text-black" key={x}>{x}</option>)}</select><a href="#contacto" className="hidden rounded-full border border-white/35 px-4 py-2 text-xs font-semibold transition hover:bg-white hover:text-black sm:block">Contactar</a><button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden" aria-label="Abrir menú"><span className="block h-px w-6 bg-white" /><span className="mt-1.5 block h-px w-6 bg-white" /></button></div></div>{menuOpen && <nav className="mt-5 flex flex-col gap-4 border-t border-white/20 pt-5 text-sm lg:hidden">{links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{link}</a>)}</nav>}</header>;
}
