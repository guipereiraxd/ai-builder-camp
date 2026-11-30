"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Copy, Check, Terminal, Lightbulb, AlertTriangle } from "lucide-react";

const BRAND = "#4b6afc";
const GOLD = "#d1a476";
const SURFACE = "var(--surface)";
const BORDER = "var(--border)";

export function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 mb-8">
      <div className="flex flex-col items-center">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
          style={{ background: BRAND }}
        >
          {n}
        </div>
        <div className="w-px flex-1 mt-2" style={{ background: BORDER }} />
      </div>
      <div className="flex-1 pb-8">
        <h3 className="font-semibold text-white mb-3 mt-0.5">{title}</h3>
        <div className="text-sm leading-relaxed space-y-3" style={{ color: "var(--text-2)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Prompt({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-lg overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "var(--tint-3)", borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-4)" }}>
          <Terminal size={12} />
          <span>Prompt para o agente</span>
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs transition-colors"
          style={{ color: copied ? "#4b6afc" : "var(--text-4)" }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre
        className="p-3 md:p-4 text-xs md:text-sm overflow-x-auto m-0 rounded-none border-0 font-mono leading-relaxed whitespace-pre-wrap"
        style={{ background: "var(--code-bg)", color: "var(--code-text)" }}
      >
        {children}
      </pre>
    </div>
  );
}

export function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-3 p-4 rounded-lg my-4"
      style={{ background: "rgba(75,106,252,0.08)", border: `1px solid rgba(75,106,252,0.2)` }}
    >
      <Lightbulb size={16} className="shrink-0 mt-0.5" style={{ color: BRAND }} />
      <p className="text-sm leading-relaxed m-0" style={{ color: "#8fa8ff" }}>{children}</p>
    </div>
  );
}

export function Warning({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-3 p-4 rounded-lg my-4"
      style={{ background: "rgba(209,164,118,0.08)", border: `1px solid rgba(209,164,118,0.2)` }}
    >
      <AlertTriangle size={16} className="shrink-0 mt-0.5" style={{ color: GOLD }} />
      <p className="text-sm leading-relaxed m-0" style={{ color: "#e8c99a" }}>{children}</p>
    </div>
  );
}

export function Command({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-lg overflow-hidden cursor-pointer" style={{ border: `1px solid ${BORDER}` }} onClick={copy}>
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "var(--tint-3)", borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-4)" }}>
          <Terminal size={12} />
          <span>Terminal</span>
        </div>
        <span
          className="flex items-center gap-1.5 text-xs transition-colors"
          style={{ color: copied ? BRAND : "var(--text-4)" }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copiado!" : "Copiar"}
        </span>
      </div>
      <div className="flex items-center gap-3 px-4 py-3" style={{ background: "var(--code-bg)" }}>
        <span className="font-mono text-sm shrink-0" style={{ color: "#4b6afc" }}>$</span>
        <code className="flex-1 text-sm font-mono" style={{ background: "transparent", padding: 0, color: "var(--code-text)" }}>
          {children}
        </code>
      </div>
    </div>
  );
}

export const OS_KEY = "preferred-os";

export function OSTabs({ mac, windows }: { mac: string; windows: string }) {
  const [os, setOs] = useState<"mac" | "windows">("mac");
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(OS_KEY);
    if (saved === "windows") setOs("windows");
    setMounted(true);

    const handler = (e: StorageEvent) => {
      if (e.key === OS_KEY && (e.newValue === "mac" || e.newValue === "windows")) {
        setOs(e.newValue);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const select = (val: "mac" | "windows") => {
    setOs(val);
    localStorage.setItem(OS_KEY, val);
  };

  const copy = () => {
    navigator.clipboard.writeText(os === "mac" ? mac : windows);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const active = {
    background: "rgba(75,106,252,0.12)",
    color: "#4b6afc",
    borderColor: "rgba(75,106,252,0.3)",
  };
  const inactive = {
    background: "transparent",
    color: "var(--text-4)",
    borderColor: "transparent",
  };

  return (
    <div className="my-3">
      {/* Tab bar */}
      <div
        className="inline-flex rounded-t-md overflow-hidden"
        style={{ border: `1px solid ${BORDER}`, borderBottom: "none" }}
      >
        {(["mac", "windows"] as const).map((val) => (
          <button
            key={val}
            onClick={() => select(val)}
            className="px-4 py-1.5 text-xs font-medium transition-all"
            style={os === val ? active : inactive}
          >
            {val === "mac" ? "Mac / Linux" : "Windows"}
          </button>
        ))}
      </div>
      {/* Command with copy */}
      {mounted && (
        <div className="rounded-b-lg rounded-tr-lg overflow-hidden cursor-pointer" style={{ border: `1px solid ${BORDER}` }} onClick={copy}>
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{ background: "var(--tint-3)", borderBottom: `1px solid ${BORDER}` }}
          >
            <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-4)" }}>
              <Terminal size={12} />
              <span>Terminal</span>
            </div>
            <span
              className="flex items-center gap-1.5 text-xs transition-colors"
              style={{ color: copied ? BRAND : "var(--text-4)" }}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copiado!" : "Copiar"}
            </span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3" style={{ background: "var(--code-bg)" }}>
            <span className="font-mono text-sm shrink-0" style={{ color: "#4b6afc" }}>$</span>
            <code
              className="flex-1 text-sm font-mono"
              style={{ background: "transparent", padding: 0, color: "var(--code-text)" }}
            >
              {os === "mac" ? mac : windows}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}

export function ExerciseHeader({
  act,
  number,
  title,
  duration,
  description,
  showLLMSelector = true,
}: {
  act: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  showLLMSelector?: boolean;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <span
          className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ color: BRAND, background: "rgba(75,106,252,0.1)" }}
        >
          {act}
        </span>
        <span style={{ color: "var(--text-5)" }}>·</span>
        <span className="text-xs" style={{ color: "var(--text-4)" }}>{duration}</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
        <span className="font-normal mr-2" style={{ color: "var(--text-5)" }}>{number}</span>
        {title}
      </h1>
      <p className="text-base md:text-lg leading-relaxed" style={{ color: "var(--text-2)" }}>{description}</p>
      <div className="mt-6" style={{ borderTop: `1px solid ${BORDER}` }} />
      {showLLMSelector && (
        <div className="mt-6">
          <LLMSelector />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// LLM System
// ─────────────────────────────────────────────

export const LLM_KEY = "preferred-llm";
export type LLMChoice = "claude" | "openai" | "gemini" | "copilot";

// Central source of truth for all LLM-specific strings used across exercise pages.
// To add a new LLM: add an entry here, extend the LLMChoice type above, and update
// the grid columns in LLMSelector (currently grid-cols-2 sm:grid-cols-4).
export const LLM_CONFIG: Record<LLMChoice, {
  name: string; vendor: string; command: string;
  contextFile: string; apiKeyVar: string;
  installPkg: string; accountUrl: string; accountLabel: string;
  pricingNote: string; color: string; bg: string;
  // false for tools that are app-based and have no CLI command
  hasCLI?: boolean;
}> = {
  claude: {
    name: "Claude", vendor: "Anthropic", command: "claude",
    contextFile: "CLAUDE.md", apiKeyVar: "ANTHROPIC_API_KEY",
    installPkg: "@anthropic-ai/claude-code",
    accountUrl: "https://console.anthropic.com", accountLabel: "console.anthropic.com",
    pricingNote: "Pague pelo uso — o curso completo custa aproximadamente $5–10.",
    color: "#d1a476", bg: "rgba(209,164,118,0.18)",
    hasCLI: true,
  },
  openai: {
    name: "ChatGPT", vendor: "OpenAI", command: "codex",
    contextFile: "AGENTS.md", apiKeyVar: "OPENAI_API_KEY",
    installPkg: "@openai/codex",
    accountUrl: "https://platform.openai.com", accountLabel: "platform.openai.com",
    pricingNote: "Pague pelo uso — custo similar ao Claude para o curso completo.",
    color: "#10a37f", bg: "rgba(16,163,127,0.15)",
    hasCLI: true,
  },
  gemini: {
    name: "Gemini", vendor: "Google", command: "gemini",
    contextFile: "GEMINI.md", apiKeyVar: "GEMINI_API_KEY",
    installPkg: "@google/gemini-cli",
    accountUrl: "https://aistudio.google.com", accountLabel: "aistudio.google.com",
    pricingNote: "O Google AI Studio tem um plano gratuito generoso — suficiente para o curso inteiro.",
    color: "#8ab4f8", bg: "rgba(138,180,248,0.15)",
    hasCLI: true,
  },
  copilot: {
    name: "Copilot", vendor: "Microsoft", command: "",
    contextFile: "Instructions (Copilot Studio)", apiKeyVar: "",
    installPkg: "",
    accountUrl: "https://copilotstudio.microsoft.com", accountLabel: "copilotstudio.microsoft.com",
    pricingNote: "Incluído no plano Microsoft 365 com licença Copilot (E3/E5 ou Copilot Studio add-on).",
    color: "#0078d4", bg: "rgba(0,120,212,0.15)",
    hasCLI: false,
  },
};

/**
 * Persists the user's LLM choice in localStorage and syncs it across all mounted components.
 * Uses StorageEvent for cross-tab sync (native browser behavior) and manually dispatches
 * the same event for same-tab sync — avoids prop drilling through the exercise page tree.
 * Returns [current, setter, mounted]. mounted is false on first render (SSR/hydration);
 * callers should suppress LLM-specific output until true to avoid a hydration mismatch.
 */
// Returns [llm, select, mounted, chosen]. `chosen` is false until the user has
// explicitly picked a tool (nothing saved yet) — `llm` falls back to "claude" meanwhile.
export function useLLMPreference(): [LLMChoice, (v: LLMChoice) => void, boolean, boolean] {
  const [llm, setLlm] = useState<LLMChoice>("claude");
  const [mounted, setMounted] = useState(false);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(LLM_KEY);
    if (saved === "claude" || saved === "openai" || saved === "gemini" || saved === "copilot") { setLlm(saved); setChosen(true); }
    setMounted(true);
    const handler = (e: StorageEvent) => {
      if (e.key === LLM_KEY && (e.newValue === "claude" || e.newValue === "openai" || e.newValue === "gemini" || e.newValue === "copilot")) {
        setLlm(e.newValue);
        setChosen(true);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const select = (val: LLMChoice) => {
    setLlm(val);
    setChosen(true);
    localStorage.setItem(LLM_KEY, val);
    window.dispatchEvent(new StorageEvent("storage", { key: LLM_KEY, newValue: val }));
  };

  return [llm, select, mounted, chosen];
}

export function LLMSelector() {
  const [llm, select, mounted, chosen] = useLLMPreference();
  if (!mounted) return null;

  return (
    <div className="mb-8 p-5 rounded-xl" style={{ border: `1px solid ${BORDER}`, background: "var(--tint-2)" }}>
      <p className="text-sm font-semibold text-white mb-1">Qual ferramenta de IA você vai usar?</p>
      <p className="text-xs mb-4" style={{ color: "var(--text-4)" }}>
        Os comandos dos exercícios vão se adaptar à sua escolha.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(["claude", "openai", "gemini", "copilot"] as LLMChoice[]).map((key) => {
          const cfg = LLM_CONFIG[key];
          const active = chosen && llm === key;
          return (
            <button
              key={key}
              onClick={() => select(key)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
              style={active
                ? { background: cfg.bg, border: `1px solid ${cfg.color}`, color: cfg.color }
                : { background: "transparent", border: `1px solid ${BORDER}`, color: "var(--text-4)" }
              }
            >
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: active ? cfg.color : BORDER }} />
              {cfg.vendor}
            </button>
          );
        })}
      </div>
      <p className="text-xs mt-3" style={{ color: "var(--text-4)" }}>
        {!chosen ? (
          <>Escolha uma opção para ver a sua trilha. Enquanto isso, os comandos aparecem para o <strong style={{ color: "var(--text-2)" }}>Claude Code</strong>.</>
        ) : LLM_CONFIG[llm].hasCLI ? (
          <>✓ Usando <strong style={{ color: "var(--text-2)" }}>{LLM_CONFIG[llm].name}</strong> — comando:{" "}
          <code style={{ color: LLM_CONFIG[llm].color }}>{LLM_CONFIG[llm].command}</code>.
          Você pode mudar a qualquer momento.</>
        ) : (
          <>✓ Usando <strong style={{ color: "var(--text-2)" }}>{LLM_CONFIG[llm].name}</strong> — acesse pelo Teams ou{" "}
          <a href={LLM_CONFIG[llm].accountUrl} target="_blank" rel="noopener noreferrer" style={{ color: LLM_CONFIG[llm].color }}>{LLM_CONFIG[llm].accountLabel}</a>.
          Veja os exercícios da trilha Copilot 365 abaixo.</>
        )}
      </p>
    </div>
  );
}

/** Renders the CLI command (claude / codex / gemini) based on preference */
export function AgentCommand() {
  const [llm, , mounted] = useLLMPreference();
  return <Command>{mounted ? LLM_CONFIG[llm].command : "claude"}</Command>;
}

/**
 * Standardized "how to start this exercise" block, shown right after ExerciseHeader.
 * Tells the user explicitly: open a (new) terminal, navigate to the exercise folder,
 * and open the agent there — adapting to the user's OS and chosen LLM tool.
 *
 * - `folder`: same folder for every LLM (most exercises)
 * - `folderByLLM`: pass when the working folder differs by LLM choice (e.g. exercise 8,
 *   which continues the project created in exercise 6 for Claude or 7 for Codex/Gemini)
 * - `continuing`: set when this exercise picks up a folder/project created in a previous
 *   exercise, instead of starting a brand-new one
 */
export function ExerciseStart({
  folder,
  folderByLLM,
  continuing,
  showFolderInfo,
}: {
  folder?: string;
  folderByLLM?: Partial<Record<LLMChoice, string>>;
  continuing?: boolean;
  /** Set on the very first exercise to explain where the folder lives on disk — this
   *  pattern repeats for every exercise, only the folder name changes. */
  showFolderInfo?: boolean;
}) {
  const [llm, , mounted] = useLLMPreference();
  const f = folderByLLM ? (mounted ? (folderByLLM[llm] ?? folderByLLM.claude ?? folder!) : folderByLLM.claude ?? folder!) : folder!;

  return (
    <div className="mb-8 p-5 rounded-xl" style={{ border: `1px solid ${BORDER}`, background: "var(--tint-2)" }}>
      <p className="text-sm font-semibold text-white mb-1">Como começar este exercício</p>
      <p className="text-xs mb-4" style={{ color: "var(--text-4)" }}>
        {continuing
          ? "Este exercício continua o projeto de um exercício anterior — abra o agente na mesma pasta dele."
          : "Se o agente de outro exercício ainda estiver aberto no terminal, pressione Ctrl+C para sair antes de continuar."}
      </p>
      <p className="text-sm mb-2" style={{ color: "var(--text-2)" }}>
        <strong className="text-white">1.</strong> Abra o terminal e entre na pasta {continuing ? "do projeto" : "deste exercício"}
        {continuing ? "" : " (ela é criada automaticamente se ainda não existir)"}:
      </p>
      <OSTabs
        mac={`mkdir -p ~/ai-builder-camp/${f} && cd ~/ai-builder-camp/${f}`}
        windows={`mkdir $HOME\\ai-builder-camp\\${f}; cd $HOME\\ai-builder-camp\\${f}`}
      />
      {showFolderInfo && !continuing && (
        <div className="mt-3 p-3 rounded-lg text-xs leading-relaxed" style={{ background: "var(--tint-3)", color: "var(--text-3)" }}>
          <p className="mb-1.5">
            <strong className="text-white">Onde fica essa pasta?</strong> O comando acima cria (ou entra em)
            uma pasta chamada <code>{f}</code> dentro de <code>ai-builder-camp</code>, na sua pasta pessoal:
          </p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>Mac: <code>/Users/SeuUsuario/ai-builder-camp/{f}</code> (equivalente a <code>~/ai-builder-camp/{f}</code>)</li>
            <li>Windows: <code>C:\Users\SeuUsuario\ai-builder-camp\{f}</code></li>
          </ul>
          <p className="mt-1.5">
            É nessa pasta que o agente vai criar e ler arquivos durante o exercício — você pode abri-la
            no Finder/Explorador de Arquivos para ver o que foi gerado. Todo exercício segue esse mesmo
            padrão; só o nome da pasta muda (<code>ex-1-1</code>, <code>ex-1-2</code>, <code>ex-2-1</code>...).
          </p>
        </div>
      )}
      <p className="text-sm mt-3 mb-2" style={{ color: "var(--text-2)" }}>
        <strong className="text-white">2.</strong> Abra o agente nesta pasta:
      </p>
      <AgentCommand />
    </div>
  );
}

/** Shows different content per selected LLM */
export function LLMTabs({
  claude, openai, gemini,
}: {
  claude: React.ReactNode; openai: React.ReactNode; gemini: React.ReactNode;
}) {
  const [llm, , mounted] = useLLMPreference();
  if (!mounted) return <>{claude}</>;
  return <>{llm === "claude" ? claude : llm === "openai" ? openai : gemini}</>;
}

/** Inline: renders the context file name (CLAUDE.md / AGENTS.md / GEMINI.md) */
export function ContextFileName() {
  const [llm, , mounted] = useLLMPreference();
  return <code>{mounted ? LLM_CONFIG[llm].contextFile : "CLAUDE.md"}</code>;
}

/** OSTabs command for copying the context file from ex-1-2 */
export function CopyContextFile({ from = "ex-1-2" }: { from?: string }) {
  const [llm, , mounted] = useLLMPreference();
  const file = mounted ? LLM_CONFIG[llm].contextFile : "CLAUDE.md";
  return (
    <OSTabs
      mac={`cp ~/ai-builder-camp/${from}/${file} .`}
      windows={`copy $HOME\\ai-builder-camp\\${from}\\${file} .`}
    />
  );
}

// ─────────────────────────────────────────────
// Progress tracking
// ─────────────────────────────────────────────

export const PROGRESS_KEY = "aibc-progress";

/**
 * Persists completed exercise hrefs as a JSON array in localStorage (Set isn't serializable)
 * and syncs across all mounted components via the same StorageEvent pattern as useLLMPreference:
 * manually dispatched for same-tab sync, native event for cross-tab sync.
 * Returns { mounted, isCompleted(href: string), mark(href: string, done: boolean) }.
 */
export function useProgress() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = () => {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) { try { setCompleted(new Set(JSON.parse(saved))); } catch {} }
    };
    load();
    setMounted(true);
    const handler = (e: StorageEvent) => { if (e.key === PROGRESS_KEY) load(); };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const mark = (href: string, done: boolean) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (done) next.add(href); else next.delete(href);
      const arr = [...next];
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(arr));
      window.dispatchEvent(new StorageEvent("storage", { key: PROGRESS_KEY, newValue: JSON.stringify(arr) }));
      return next;
    });
  };

  return { mounted, isCompleted: (href: string) => completed.has(href), mark };
}

export function CompletedButton() {
  const pathname = usePathname();
  const { isCompleted, mark, mounted } = useProgress();
  const [flash, setFlash] = useState(false);

  if (!mounted) return null;
  const done = isCompleted(pathname);

  const handleClick = () => {
    if (!done) {
      mark(pathname, true);
      setFlash(true);
      setTimeout(() => setFlash(false), 2000);
    } else {
      mark(pathname, false);
    }
  };

  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={handleClick}
        className="flex items-center gap-2.5 px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
        style={done
          ? { background: "rgba(74,222,128,0.1)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.25)" }
          : { background: "var(--tint-4)", color: "var(--text-3)", border: "1px solid var(--border)" }
        }
      >
        <span style={{ fontSize: "15px", lineHeight: 1 }}>{done ? "✓" : "○"}</span>
        <span>
          {done
            ? (flash ? "Marcado como concluído!" : "Concluído — clique para desfazer")
            : "Marcar exercício como concluído"}
        </span>
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Glossary tooltip
// ─────────────────────────────────────────────

/** Wraps a technical term with a dashed underline and a tooltip on hover/tap */
export function Term({ def, children }: { def: string; children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  return (
    <span
      className="relative inline"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onClick={() => setShow(v => !v)}
    >
      <span
        style={{
          borderBottom: "1px dashed var(--text-4)",
          cursor: "help",
          textDecorationSkipInk: "none",
        }}
      >
        {children}
      </span>

      {show && (
        <span
          className="absolute z-50 rounded-lg px-3 py-2.5 text-xs leading-relaxed shadow-xl pointer-events-none"
          style={{
            bottom: "calc(100% + 6px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "220px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--text-2)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          }}
        >
          {def}
          {/* Arrow */}
          <span
            className="absolute"
            style={{
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderTop: "5px solid var(--border)",
            }}
          />
        </span>
      )}
    </span>
  );
}
