"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import AppShell from "../components/AppShell";
import { PROGRESS_KEY, LLM_CONFIG, type LLMChoice, useLLMPreference } from "../components/ExerciseComponents";

// Order matters: nextExercise walks this array to find the first incomplete item,
// so the sequence here defines the suggested curriculum path shown on the dashboard.
const ALL_EXERCISES = [
  { href: "/exercises/1-1", title: "Seu primeiro produto digital",       act: "Ato I",    duration: "10 min" },
  { href: "/exercises/1-2", title: "Com contexto da empresa",            act: "Ato I",    duration: "20 min" },
  { href: "/exercises/2-1", title: "Análise de concorrentes ao vivo",    act: "Ato I",    duration: "15 min" },
  { href: "/exercises/2-2", title: "Email com tom da empresa",           act: "Ato I",    duration: "20 min" },
  { href: "/exercises/2-3", title: "Dashboard executivo",                act: "Ato I",    duration: "20 min" },
  { href: "/exercises/2-4", title: "Briefing semanal automatizado",      act: "Ato I",    duration: "20 min" },
  { href: "/exercises/3",   title: "Agente de monitoramento de mercado", act: "Ato II",   duration: "30 min" },
  { href: "/exercises/4",   title: "Pipeline com revisão humana",        act: "Ato II",   duration: "35 min" },
  { href: "/exercises/5",   title: "Research loop para due diligence",   act: "Ato II",   duration: "45 min" },
  { href: "/exercises/6",   title: "Busca em tempo real",                act: "Ato III",  duration: "20 min" },
  { href: "/exercises/7",   title: "Agente com seus documentos",         act: "Ato III",  duration: "30 min" },
  { href: "/exercises/8",   title: "Agente no Slack",                    act: "Ato III",  duration: "35 min" },
  { href: "/exercises/m1",  title: "Automatize uma reunião",             act: "Missões",  duration: "15 min" },
  { href: "/exercises/m2",  title: "Gerador de propostas comerciais",    act: "Missões",  duration: "25 min" },
  { href: "/exercises/m3",  title: "Analise um contrato em minutos",     act: "Missões",  duration: "20 min" },
  { href: "/exercises/m4",  title: "RAG Simples",                         act: "Missões",  duration: "25 min" },
  { href: "/exercises/m5",  title: "RAG Avançado",                        act: "Missões",  duration: "35 min" },
  { href: "/exercises/m6",  title: "Do zero ao SaaS",                     act: "Missões",  duration: "45 min" },
  { href: "/exercises/m7",  title: "AutoResearch Simples",                act: "Missões",  duration: "25 min" },
  { href: "/exercises/m8",  title: "AutoResearch Karpathy",               act: "Missões",  duration: "40 min" },
  { href: "/exercises/cp0", title: "Ensine ao Copilot quem é a sua empresa", act: "Copilot", duration: "20 min" },
  { href: "/exercises/cp1", title: "Copilot no Word, Excel e PowerPoint",    act: "Copilot", duration: "25 min" },
  { href: "/exercises/cp2", title: "Automatize reuniões no Teams",           act: "Copilot", duration: "20 min" },
  { href: "/exercises/cp3", title: "Pesquisa e análise com Bing",            act: "Copilot", duration: "25 min" },
  { href: "/exercises/cp4", title: "Configure seu agente no Copilot Studio", act: "Copilot", duration: "30 min" },
  { href: "/exercises/cp5", title: "Base de conhecimento corporativa",       act: "Copilot", duration: "35 min" },
  { href: "/exercises/cp6", title: "Agente que age: ações e briefing",       act: "Copilot", duration: "35 min" },
  { href: "/exercises/cp7", title: "Governança: leve o agente para a empresa", act: "Copilot", duration: "25 min" },
];

// total must match the number of exercises with that act key in ALL_EXERCISES above.
const ACTS = [
  { label: "Ato I — Entenda o poder dos Agentes", key: "Ato I",   color: "#4b6afc", total: 6 },
  { label: "Ato II — Construa o Agente",          key: "Ato II",  color: "#4b6afc", total: 3 },
  { label: "Ato III — Conecte ao Mundo Real",     key: "Ato III", color: "#4b6afc", total: 3 },
  { label: "Ato IV — Missões",                    key: "Missões", color: "#d1a476", total: 8 },
  { label: "Trilha Copilot 365",                  key: "Copilot", color: "#0078d4", total: 8 },
];

export default function Dashboard() {
  const [name, setName] = useState("");
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);
  const [llm, selectLlm, llmMounted, llmChosen] = useLLMPreference();

  useEffect(() => {
    const storedName = localStorage.getItem("user_name") ?? "";
    setName(storedName);
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      try { setCompleted(new Set(JSON.parse(saved))); } catch {}
    }
    setMounted(true);
  }, []);

  if (!mounted || !llmMounted) return null;

  // Same rule as the sidebar: students with CLI progress from before the picker count as having chosen.
  const chosen = llmChosen || ALL_EXERCISES.some(ex => ex.act !== "Copilot" && completed.has(ex.href));

  // Stats count the person's own track: Copilot users see 8, CLI users see acts I–IV (20).
  // Before any choice, everything counts.
  const isCopilot = chosen && llm === "copilot";
  const trackExercises = !chosen ? ALL_EXERCISES
    : isCopilot ? ALL_EXERCISES.filter(ex => ex.act === "Copilot")
    : ALL_EXERCISES.filter(ex => ex.act !== "Copilot");
  const trackActs = !chosen ? ACTS : isCopilot ? ACTS.filter(a => a.key === "Copilot") : ACTS.filter(a => a.key !== "Copilot");

  const totalDone = trackExercises.filter(ex => completed.has(ex.href)).length;
  const totalExercises = trackExercises.length;
  const pct = Math.round((totalDone / totalExercises) * 100);
  const trackComplete = chosen && totalDone === totalExercises;

  const minutesLeft = trackExercises
    .filter(ex => !completed.has(ex.href))
    .reduce((sum, ex) => sum + (parseInt(ex.duration) || 0), 0);
  const timeLeft = minutesLeft >= 60
    ? `${Math.floor(minutesLeft / 60)}h${minutesLeft % 60 ? String(minutesLeft % 60).padStart(2, "0") : ""}`
    : `${minutesLeft}min`;

  const path = llm === "copilot"
    ? [...ALL_EXERCISES.filter(ex => ex.act === "Copilot"), ...ALL_EXERCISES.filter(ex => ex.act !== "Copilot")]
    : ALL_EXERCISES;
  const nextExercise = path.find(ex => !completed.has(ex.href)) ?? null;

  const completedByAct = (actKey: string) =>
    ALL_EXERCISES.filter(ex => ex.act === actKey && completed.has(ex.href)).length;

  return (
    <AppShell>
      {/* Hero block */}
      <div
        className="dashboard-hero mb-8 p-6 rounded-2xl"
        style={{ border: "1px solid var(--border-sub)" }}
      >
        {/* Decorative dots */}
        <div className="flex gap-1.5 mb-5">
          <span className="w-2 h-2 rounded-full" style={{ background: "#4b6afc" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "#d1a476" }} />
        </div>

        {/* Welcome */}
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--text-5)" }}>Início</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 leading-tight" style={{ color: "var(--text-1)" }}>
          {name
            ? <><span style={{ color: "#d1a476" }}>Olá, {name.split(" ")[0]}</span> 👋</>
            : "Bem-vindo de volta 👋"}
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--text-4)" }}>
          {totalDone === 0
            ? "Você ainda não completou exercícios. Que tal começar agora?"
            : totalDone === totalExercises
            ? (isCopilot ? "Você completou a trilha Copilot 365. Impressionante!" : "Você completou todos os exercícios. Impressionante!")
            : `Você concluiu ${totalDone} de ${totalExercises} exercícios. Continue assim.`}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { value: `${totalDone}`, sub: `/${totalExercises}`, label: "concluídos" },
            { value: `${pct}%`, sub: "", label: isCopilot ? "da trilha" : "do curso" },
            isCopilot
              ? (minutesLeft > 0 ? { value: timeLeft, sub: "", label: "para concluir a trilha" } : { value: "✓", sub: "", label: "trilha concluída" })
              : { value: `${trackActs.filter(a => completedByAct(a.key) === a.total).length}`, sub: `/${trackActs.length}`, label: "atos completos" },
          ].map(({ value, sub, label }) => (
            <div
              key={label}
              className="rounded-xl p-4 text-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-sub)" }}
            >
              <p className="text-2xl font-bold leading-none mb-1" style={{ color: "var(--text-1)" }}>
                {value}<span className="text-base font-normal" style={{ color: "var(--text-4)" }}>{sub}</span>
              </p>
              <p className="text-xs" style={{ color: "var(--text-4)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Tool picker — the suggested path depends on the tool, so ask before suggesting */}
        {!chosen && (
          <div className="p-4 rounded-xl" style={{ background: "rgba(75,106,252,0.06)", border: "1px solid rgba(75,106,252,0.25)" }}>
            <p className="text-sm font-semibold mb-1" style={{ color: "var(--text-1)" }}>Para começar: qual ferramenta de IA você usa?</p>
            <p className="text-xs mb-4" style={{ color: "var(--text-4)" }}>
              A sua trilha depende disso. Quem usa Microsoft 365 segue a trilha Copilot, sem instalar nada. Dá para mudar depois.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(["claude", "openai", "gemini", "copilot"] as LLMChoice[]).map((key) => {
                const c = LLM_CONFIG[key];
                return (
                  <button
                    key={key}
                    onClick={() => selectLlm(key)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
                    style={{ background: c.bg, color: c.color, border: `1px solid ${c.color}40` }}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c.color }} />
                    <span className="flex flex-col items-start leading-tight">
                      {c.vendor}
                      <span className="text-[10px] font-normal opacity-70">{c.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Next exercise */}
        {chosen && !trackComplete && nextExercise && (
          <Link
            href={nextExercise.href}
            className="flex items-center justify-between p-4 rounded-xl transition-all"
            style={{ background: "rgba(75,106,252,0.10)", border: "1px solid rgba(75,106,252,0.25)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(75,106,252,0.18)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(75,106,252,0.10)"; }}
          >
            <div>
              <p className="text-xs mb-1" style={{ color: "rgba(75,106,252,0.7)" }}>
                {totalDone === 0 ? "Começar" : "Continuar"} — {nextExercise.act === "Copilot" ? "Trilha Copilot 365" : nextExercise.act} · {nextExercise.duration}
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>{nextExercise.title}</p>
            </div>
            <span className="text-xl shrink-0 ml-4" style={{ color: "#4b6afc" }}>→</span>
          </Link>
        )}
      </div>

      {trackComplete && (
        <div
          className="mb-8 p-4 rounded-xl"
          style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)" }}
        >
          <p className="text-sm font-semibold" style={{ color: "#4ade80" }}>
            {isCopilot ? "✓ Trilha Copilot 365 completa!" : "✓ Curso completo!"}
          </p>
          <p className="text-sm mt-1" style={{ color: "var(--text-4)" }}>
            {isCopilot
              ? "Você foi do contexto da empresa à governança do agente. Os atos I a IV usam ferramentas de linha de comando — explore quando quiser."
              : "Você concluiu todos os exercícios e missões. Que tal explorar a Secret Zone?"}
          </p>
        </div>
      )}

      {/* Progress by act */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-5)" }}>
          Progresso por Ato
        </p>
        <div className="space-y-4">
          {ACTS.map((act) => {
            const done = completedByAct(act.key);
            const pctAct = Math.round((done / act.total) * 100);
            const isGold = act.key === "Missões";
            return (
              <div key={act.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-medium" style={{ color: "var(--text-3)" }}>{act.label}</p>
                  <p className="text-xs" style={{ color: "var(--text-4)" }}>
                    {done === act.total
                      ? <span style={{ color: isGold ? "#d1a476" : "#4ade80" }}>✓ completo</span>
                      : `${done}/${act.total}`}
                  </p>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pctAct}%`,
                      background: act.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Self-help box */}
      <div
        className="mb-8 p-4 rounded-xl flex gap-3"
        style={{ background: "rgba(75,106,252,0.06)", border: "1px solid rgba(75,106,252,0.15)" }}
      >
        <span className="text-lg shrink-0">🤖</span>
        <div>
          <p className="text-sm font-semibold mb-1" style={{ color: "#8ba3ff" }}>Algo deu errado? O seu próprio agente resolve.</p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
            Se um comando falhar, uma versão for diferente ou algo não funcionar como esperado —
            cole a mensagem de erro direto no seu agente de IA e peça ajuda. A IA conhece seu sistema operacional
            e sabe diagnosticar problemas de configuração. É sua primeira linha de suporte.
            Se tiver dúvidas dos exercícios, você pode também perguntar para ela!
          </p>
        </div>
      </div>

      {/* Quick links */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--text-5)" }}>
          Atalhos rápidos
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/setup",         icon: "⬡",  label: "Setup",            desc: "Guia de instalação",                color: "var(--tint-3)",          border: "var(--border)",         text: "var(--text-3)" },
            { href: "/exercises",     icon: "◈",  label: "Exercícios",       desc: "Ver todos os exercícios",           color: "rgba(75,106,252,0.08)",  border: "rgba(75,106,252,0.2)", text: "#4b6afc" },
            { href: "/mindset",       icon: "🧠", label: "Product Thinking",    desc: "7 princípios para construir com IA",        color: "rgba(75,106,252,0.08)", border: "rgba(75,106,252,0.2)", text: "#4b6afc" },
            { href: "/oportunidades", icon: "🎯", label: "3 Oportunidades de IA", desc: "Diagnostique onde IA pode ajudar seu time", color: "rgba(75,106,252,0.08)", border: "rgba(75,106,252,0.2)", text: "#4b6afc" },
            { href: "/canvas",        icon: "📐", label: "Canvas de Agente", desc: "12 decisões antes de construir",    color: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)", text: "#a78bfa" },
            { href: "/secret-zone",   icon: "🔒", label: "Secret Zone",      desc: "Segurança e boas práticas",         color: "rgba(239,68,68,0.08)",  border: "rgba(239,68,68,0.2)",  text: "#f87171" },
            { href: "/auto-research", icon: "🔬", label: "AutoResearch",     desc: "Pesquisa autônoma com IA",           color: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.2)", text: "#fb923c" },
          ].map(({ href, icon, label, desc, color, border, text }) => (
            <Link
              key={href}
              href={href}
              className="flex items-start gap-3 p-4 rounded-xl transition-all"
              style={{ background: color, border: `1px solid ${border}` }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              <span className="text-lg shrink-0">{icon}</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: text }}>{label}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-4)" }}>{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
