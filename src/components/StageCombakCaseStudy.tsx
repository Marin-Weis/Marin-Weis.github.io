import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  Quote,
  Rocket,
  ShieldCheck,
  Gauge,
  Layers,
  X,
  Check,
} from "lucide-react";
import Title from "./Title";
import { useLanguage } from "../i18n/language";

import stageChat from "../assets/projects/Ask Combak/stage-chat.png";
import stageLists from "../assets/projects/Ask Combak/stage-lists.png";
import stageSuggestions from "../assets/projects/Ask Combak/stage-suggestions.png";
import dash from "../assets/projects/Ask Combak/dash-ask-combak.png";

const techs = [
  "TypeScript",
  "Next.js",
  "React",
  "Vercel AI SDK",
  "Gemini 2.5 Flash",
  "Claude Haiku 4.5",
  "Typesense",
  "MongoDB",
  "Zod",
  "Vercel",
];

const resultIcons = [
  <Rocket className="w-4 h-4" />,
  <ShieldCheck className="w-4 h-4" />,
  <Gauge className="w-4 h-4" />,
  <Layers className="w-4 h-4" />,
];

type Doc = "letter" | "report" | null;

const StageCombakCaseStudy = () => {
  const { t } = useLanguage();
  const s = t.stageCombak;
  const base = `${import.meta.env.BASE_URL}stage-combak/`;
  const letterUrl = `${base}lettre-recommandation-combak-marin-weis.pdf`;
  const reportUrl = `${base}rapport-stage-combak-marin-weis.pdf`;
  const mentorPhoto = `${base}tom-rocher.jpeg`;
  const [doc, setDoc] = useState<Doc>(null);

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDoc(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [doc]);

  const docUrl = doc === "letter" ? letterUrl : reportUrl;
  const docTitle =
    doc === "letter" ? s.preview.letterTitle : s.preview.reportTitle;

  return (
    <div className="space-y-10" id="StageCombak">
      <Title title={s.title} />

      <section className="grid lg:grid-cols-[1.05fr,0.95fr] gap-8 items-start">
        <div className="space-y-4">
          <span className="badge badge-accent badge-sm">{s.badge}</span>
          <h2 className="font-display text-xl md:text-2xl font-semibold">
            {s.heading}
          </h2>
          <p className="text-sm md:text-base text-base-content/80">{s.intro}</p>

          <div className="glass-card-soft p-4 md:p-5 grid sm:grid-cols-3 gap-4 text-xs md:text-sm">
            {s.keyFigures.map((k) => (
              <div key={k.label}>
                <p className="text-xs uppercase tracking-wide text-base-content/60">
                  {k.label}
                </p>
                <p className="font-medium">{k.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {techs.map((x) => (
              <span key={x} className="badge badge-outline badge-sm">
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <img
            src={stageChat}
            alt="Ask Combak — Assistant conversationnel"
            loading="lazy"
            className="w-full rounded-2xl border border-base-300/60 shadow-lg"
          />
          <div className="grid grid-cols-2 gap-3">
            <img
              src={stageLists}
              alt="Ask Combak — Mes listes et favoris"
              loading="lazy"
              className="w-full rounded-2xl border border-base-300/60 shadow-lg"
            />
            <img
              src={stageSuggestions}
              alt="Ask Combak — Suggestions personnalisées"
              loading="lazy"
              className="w-full rounded-2xl border border-base-300/60 shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-semibold text-lg">{s.summaryTitle}</h3>
        <p className="text-sm md:text-base text-base-content/80">
          {s.summaryText}
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {s.problems.map((p) => (
            <div key={p.title} className="glass-card-soft p-4 space-y-1">
              <h4 className="font-semibold text-sm md:text-base">{p.title}</h4>
              <p className="text-xs md:text-sm text-base-content/80">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">{s.missionsTitle}</h3>
          <ul className="space-y-2 text-sm text-base-content/80">
            {s.missions.map((m) => (
              <li key={m} className="flex gap-2">
                <Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={dash}
          alt="Dashboard Ask Combak"
          loading="lazy"
          className="w-full rounded-2xl border border-base-300/60 shadow-lg"
        />
      </section>

      <section className="space-y-4">
        <h3 className="font-semibold text-lg">{s.resultsTitle}</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {s.results.map((r, i) => (
            <div key={r.title} className="glass-card-soft p-4 space-y-1">
              <h4 className="font-semibold text-sm md:text-base flex items-center gap-2 text-accent">
                {resultIcons[i]}
                <span className="text-base-content">{r.title}</span>
              </h4>
              <p className="text-xs md:text-sm text-base-content/80">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card p-5 md:p-7 space-y-4">
        <span className="badge badge-accent badge-sm">
          {s.recommendation.label}
        </span>
        <h3 className="font-semibold text-lg">{s.recommendation.title}</h3>
        <p className="text-sm text-base-content/80">{s.recommendation.p1}</p>
        <p className="text-sm text-base-content/80">{s.recommendation.p2}</p>
        <ul className="space-y-2 text-sm text-base-content/80">
          {s.recommendation.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-base-content/80">{s.recommendation.p3}</p>
        <blockquote className="border-l-4 border-accent pl-4 py-1 space-y-1">
          <Quote className="w-4 h-4 text-accent" />
          <p className="italic font-medium">{s.recommendation.quote}</p>
          <footer className="text-xs text-base-content/70">
            {s.recommendation.author} · {s.recommendation.role}
          </footer>
        </blockquote>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setDoc("letter")}
            className="btn btn-accent btn-sm gap-2"
          >
            <Eye className="w-4 h-4" />
            {s.recommendation.previewButton}
          </button>
          <a
            href={letterUrl}
            download
            className="btn btn-outline btn-sm gap-2"
          >
            <Download className="w-4 h-4" />
            {s.recommendation.downloadButton}
          </a>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="glass-card-soft p-5 flex gap-4 items-start">
          <img
            src={mentorPhoto}
            alt={s.mentor.name}
            loading="lazy"
            className="w-20 h-20 rounded-2xl object-cover border border-base-300/60"
          />
          <div className="space-y-1 text-sm">
            <span className="badge badge-ghost badge-sm">{s.mentor.label}</span>
            <h4 className="font-semibold">{s.mentor.name}</h4>
            <p className="text-xs md:text-sm text-base-content/80">
              {s.mentor.text}
            </p>
            <a
              href="https://www.combak.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-xs gap-1"
            >
              <ExternalLink className="w-3 h-3" />
              {s.mentor.websiteButton}
            </a>
          </div>
        </div>

        <div className="glass-card-soft p-5 space-y-3 text-sm">
          <h4 className="font-semibold flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" />
            {s.report.title}
          </h4>
          <p className="text-xs md:text-sm text-base-content/80">
            {s.report.text}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setDoc("report")}
              className="btn btn-accent btn-sm gap-2"
            >
              <Eye className="w-4 h-4" />
              {s.report.previewButton}
            </button>
            <a
              href={reportUrl}
              download
              className="btn btn-outline btn-sm gap-2"
            >
              <Download className="w-4 h-4" />
              {s.report.downloadButton}
            </a>
          </div>
        </div>
      </section>

      {doc &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-base-300/70 backdrop-blur-sm fade-in-up"
            onClick={() => setDoc(null)}
            role="dialog"
            aria-modal="true"
            aria-label={docTitle}
          >
            <div
              className="relative w-full max-w-4xl h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                <a
                  href={docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm gap-2 bg-base-100/40 hover:bg-base-100/80 backdrop-blur-md border border-base-100/30 text-base-content shadow-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">{s.preview.openTab}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDoc(null)}
                  className="btn btn-sm btn-circle bg-base-100/40 hover:bg-base-100/80 backdrop-blur-md border border-base-100/30 shadow-lg"
                  aria-label={s.preview.close}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <iframe
                src={docUrl}
                title={docTitle}
                className="w-full h-full rounded-2xl bg-white shadow-2xl"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default StageCombakCaseStudy;
