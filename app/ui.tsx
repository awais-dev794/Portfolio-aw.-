"use client";
import { motion, MotionConfig } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, FormEvent } from "react";
import { me } from "./data";
const links = ["Home","About","Skills","Services","Projects","Experience","Contact"];

export function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b border-black/10 bg-white/95 backdrop-blur">
    <nav className="wrap flex h-16 items-center justify-between">
      <a href="#home" className="text-2xl font-extrabold">aw<span className="text-red">.</span></a>
      <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 bg-white p-6 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:p-0 lg:shadow-none`}>
        {links.map(l => <li key={l}><a className="hover:text-red" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        <li><a href="#contact" className="btn" onClick={() => setOpen(false)}>Let’s talk</a></li>
      </ul>
    </nav>
  </header>;
}

export function Enter({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>{children}</motion.div></MotionConfig>;
}

export function ContactForm() {
  const [note, setNote] = useState("");
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;
    if (Object.values(f).some(v => !v.trim())) return setNote("Please fill in every field.");
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`;
    setNote(`Your email app should open. Press send there. If nothing opens, write to ${me.email}.`);
  }
  return <form onSubmit={send} className="grid gap-3 text-ink">
    {([["name","Full name","text"],["email","Email address","email"],["subject","Subject","text"]]).map(([n,l,t]) => <input key={n} name={n} type={t} placeholder={l} aria-label={l} required className="field"/>)}
    <textarea name="message" placeholder="Message" aria-label="Message" rows={5} required className="field"/>
    <button className="btn">Send message</button>
    <p role="status" className="text-sm text-white">{note}</p>
  </form>;
}
