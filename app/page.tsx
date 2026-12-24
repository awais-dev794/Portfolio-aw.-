import { Code2, GraduationCap, Sparkles } from "lucide-react";
import { Nav, Enter, ContactForm } from "./ui";
import { me, projects, skills, services, journey, steps } from "./data";

function Section({ id, title, intro, tone = "", children }: { id: string; title: string; intro?: string; tone?: string; children: React.ReactNode }) {
  return <section id={id} className={`scroll-mt-16 py-20 ${tone}`}><div className="wrap">
    <h2 className="h2">{title}</h2>{intro && <p className="mt-4 max-w-2xl text-grey">{intro}</p>}<div className="mt-10">{children}</div>
  </div></section>;
}
const Ext = ({ href, label }: { href: string; label: string }) => href
  ? <a className="font-semibold text-red underline" href={href} target="_blank" rel="noreferrer">{label}</a>
  : <span className="text-grey">{label} (coming soon)</span>;
const Img = ({ src, alt, c = "" }: { src: string; alt: string; c?: string }) => <img src={src} alt={alt} loading="lazy" className={`w-full rounded-2xl object-cover ${c}`}/>;

export default function Page() {
  return <><Nav/><main>
    <section id="home" className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:py-24"><Enter>
      <p className="font-semibold text-red">Hello, I’m Awais. Open to opportunities</p>
      <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">Building digital experiences that make an impact.</h1>
      <p className="mt-4 text-xl font-semibold">Aspiring Full-Stack Web Developer</p>
      <p className="mt-3 max-w-xl text-grey">I’m an IT graduate passionate about building modern websites, exploring new technologies, and turning creative ideas into meaningful digital solutions.</p>
      <div className="mt-8 flex flex-wrap items-center gap-4"><a className="btn" href="#projects">Explore my work</a><a className="btn !bg-ink" href="#contact">Contact me</a><Ext href={me.github} label="GitHub"/><Ext href={me.linkedin} label="LinkedIn"/></div>
    </Enter>
    <div className="rounded-t-full bg-red pl-4 pt-4"><Img src={me.photo} alt="Portrait of Awais" c="aspect-[4/5] !rounded-t-full"/></div></section>

    <Section id="about" title="A little about me" tone="bg-mist"><div className="grid gap-10 md:grid-cols-2">
      <Img src="/images/workspace.jpg" alt="Group photo at Salim Habib University"/>
      <div><p>My journey in technology started with curiosity about how digital products work and how they can make everyday tasks easier. During my IT studies, I developed an interest in programming, web development and problem-solving. Today I focus on practical projects and continuous learning.</p>
      <ul className="my-6 grid gap-3">{[[GraduationCap,"IT graduate"],[Code2,"Passionate developer"],[Sparkles,"Continuous learner"]].map(([I,t]: any) => <li key={t} className="flex gap-3 rounded-xl bg-white p-4 font-semibold"><I className="text-red"/>{t}</li>)}</ul>
      {me.cv ? <a className="btn" href={me.cv} download>Download CV</a> : <span className="text-grey">CV coming soon</span>}</div></div></Section>

    <Section id="skills" title="My technical toolkit" intro="Good development combines technical knowledge, creativity and continuous improvement."><div className="grid gap-8 md:grid-cols-4">
      {Object.entries(skills).map(([k,v]) => <div key={k} className="border-t-4 border-ink pt-4"><h3 className="text-xl font-bold">{k}</h3>{v.map(s => <p key={s} className="mt-3 flex gap-2"><Code2 className="text-red"/>{s}</p>)}</div>)}</div></Section>

    <Section id="services" title="What I can help with" intro="Clean design, useful functionality and responsive interfaces." tone="bg-mist"><div className="grid gap-4 md:grid-cols-2">
      {services.map(([t,d]) => <div key={t} className="rounded-2xl bg-white p-7 transition hover:-translate-y-1"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-grey">{d}</p></div>)}</div></Section>

    <Section id="projects" title="Selected projects" intro="Every project is a chance to learn and turn an idea into something useful."><div className="grid gap-16">
      {projects.map((p,i) => <article key={p.name} className="grid items-center gap-8 md:grid-cols-2">
        <div className={`overflow-hidden rounded-2xl border ${i % 2 ? "md:order-2" : ""}`}><Img src={p.img} alt={`${p.name} preview`} c="aspect-video transition hover:scale-105"/></div>
        <div><h3 className="text-3xl font-extrabold">{p.name}</h3><p className="mt-3 text-grey">{p.text}</p><p className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="rounded-full bg-mist px-3 py-1 text-sm">{t}</span>)}</p><p className="mt-5 flex flex-wrap gap-5"><Ext href={p.demo} label="View project"/><Ext href={p.code} label="Source code"/></p></div>
      </article>)}</div></Section>

    <Section id="work" title="Work experience"><div className="rounded-2xl border p-8"><h3 className="text-xl font-bold">Software Lab Assistant</h3><p className="text-red">17 January 2024 to 15 March 2026</p><ul className="mt-4 list-disc pl-5 text-grey">{["Installed and configured software, and installed and troubleshot Windows.","Resolved computer and software problems.","Managed the computer lab and assisted students with practical work.","Performed basic hardware maintenance.","Provided network configuration and technical support."].map(x => <li key={x}>{x}</li>)}</ul></div></Section>

    <Section id="experience" title="My development journey" intro="Learning is ongoing: academics, practical projects and independent exploration." tone="bg-ink text-white">
      <ol className="border-l-2 border-red">{journey.map(([t,d]) => <li key={t} className="relative pb-8 pl-8"><span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-red"/><h3 className="text-lg font-bold">{t}</h3><p className="text-grey">{d}</p></li>)}</ol></Section>

    <Section id="education" title="Education and background"><div className="flex gap-5 rounded-2xl border p-8"><GraduationCap size={48} className="shrink-0 text-red"/><div><h3 className="text-xl font-bold">Bachelor of Science in Information Technology</h3><p>Shaheed Benazir Bhutto University, Shaheed Benazirabad</p><p className="font-semibold">CGPA 3.26 / 4.00</p><p className="mt-3 text-grey">My studies built my understanding of programming, computing concepts and modern technology. I keep building on it through projects and self-learning.</p></div></div></Section>

    <Section id="awards" title="Awards and courses"><div className="grid gap-8 md:grid-cols-2"><div><h3 className="text-xl font-bold">Mega IT Expo, 2023 to 2026</h3><p className="mt-2 font-semibold text-red">2nd position across the department, PKR 10,000 prize</p><ul className="mt-3 text-grey">{["2023: Snake Game (C++)","2024: Arriz, a student training app (Dart)","2025: Student Vault, a document-saving chat app","2026: Local Mart, a local product finder"].map(x => <li key={x}>{x}</li>)}</ul></div><div><h3 className="text-xl font-bold">Courses</h3><p className="mt-2">Ethical Hacking hands-on practice, 3 months (HEC PITP, Cybersecurity)</p><p className="mt-3">Fundamentals of Cybersecurity, 12 weeks (Google Career Certificates)</p><p className="mt-3 text-grey">Languages: Sindhi, Urdu, English</p></div></div></Section>

    <Section id="approach" title="How I approach every project" tone="bg-mist"><ol className="grid gap-6 md:grid-cols-4">{steps.map(([t,d],i) => <li key={t} className="border-t-2 border-red pt-4"><b className="text-4xl text-red">0{i+1}</b><h3 className="mt-2 text-xl font-bold">{t}</h3><p className="text-grey">{d}</p></li>)}</ol></Section>

    <Section id="interests" title="Beyond the code" intro="I enjoy exploring new technologies, learning about software, discovering creative ideas and finding better ways to solve problems."><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{["technology","coding","problem-solving","learning"].map((n,i) => <Img key={n} src={`/images/${n}.jpg`} alt={n} c={`aspect-[3/4] border ${i % 2 ? "mt-8" : ""}`}/>)}</div></Section>

    <Section id="contact" title="Have an idea? Let’s build something." tone="bg-ink text-white"><div className="grid gap-10 md:grid-cols-2"><div><p>Get in touch about a project, collaboration or professional opportunity.</p><p className="mt-5 break-all"><a className="underline" href={`mailto:${me.email}`}>{me.email}</a></p><p className="mt-2 flex gap-5"><Ext href={me.github} label="GitHub"/><Ext href={me.linkedin} label="LinkedIn"/></p><p className="mt-2">Shaheed Benazirabad, Pakistan</p></div><ContactForm/></div></Section>
  </main>
  <footer className="wrap py-10"><p className="text-xl font-extrabold">Awais, Aspiring Full-Stack Web Developer</p><p className="mt-2 text-grey">Turning ideas into digital experiences.</p>
    <p className="my-4 flex flex-wrap gap-5">{["Home","About","Skills","Projects","Contact"].map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}<Ext href={me.github} label="GitHub"/><a href={`mailto:${me.email}`}>Email</a></p>
    <p className="text-sm text-grey">Designed with passion and built with purpose. © 2026 Awais. All rights reserved.</p></footer></>;
}
