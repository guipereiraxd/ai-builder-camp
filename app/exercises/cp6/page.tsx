// Static exercise content — edit the JSX directly to update text, prompts, and steps.
import Link from "next/link";
import AppShell from "../../components/AppShell";
import { Step, Prompt, Tip, Warning, ExerciseHeader, CompletedButton } from "../../components/ExerciseComponents";

export default function CopilotCP6() {
  return (
    <AppShell>
      {/* Mission badge */}
      <div className="flex items-center gap-2 mb-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full tracking-wide uppercase"
          style={{ background: "rgba(0,120,212,0.15)", color: "#0078d4", border: "1px solid rgba(0,120,212,0.3)" }}
        >
          ◈ Copilot CP6
        </span>
        <span className="text-xs" style={{ color: "var(--text-5)" }}>Trilha Copilot 365</span>
      </div>

      <ExerciseHeader
        act="Trilha Copilot 365"
        number="CP6"
        title="Agente que age: ações e briefing automático"
        duration="35 min"
        description="Até aqui seu agente responde perguntas. Neste exercício ele passa a fazer coisas: enviar um email ou uma mensagem no Teams quando você pede, e montar sozinho um briefing toda segunda-feira de manhã — sem ninguém pedir."
        showLLMSelector={false}
      />

      {/* Context */}
      <div className="mb-8 p-4 rounded-lg" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>De assistente a agente</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
          Um assistente espera a pergunta e responde. Um agente tem <strong style={{ color: "var(--text-2)" }}>ferramentas</strong> (pode
          agir em outros sistemas) e <strong style={{ color: "var(--text-2)" }}>gatilhos</strong> (pode começar a trabalhar sozinho,
          num horário ou quando algo acontece). No Microsoft 365, as duas coisas usam os conectores do Power Automate —
          os mesmos que ligam Outlook, Teams, SharePoint e centenas de outros sistemas.
        </p>
      </div>

      <div className="mb-8 p-4 rounded-lg" style={{ border: "1px solid var(--border)", background: "var(--tint-2)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-1)" }}>Pré-requisito</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
          O agente do <strong style={{ color: "var(--text-2)" }}>CP4</strong>, de preferência já com a base de conhecimento do
          <strong style={{ color: "var(--text-2)" }}> CP5</strong>. Conectores de Outlook e Teams são padrão na maioria dos planos,
          mas fluxos automáticos consomem créditos do Copilot Studio — se aparecer aviso de licença ou de política,
          anote a mensagem para a conversa com o TI do CP7.
        </p>
      </div>

      <Step n={1} title="Dê ao agente uma ferramenta: enviar email">
        <p>
          Abra o agente em <a href="https://copilotstudio.microsoft.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0078d4" }}>copilotstudio.microsoft.com</a> e
          procure a área de <strong style={{ color: "var(--text-1)" }}>Tools</strong> (em algumas versões, <strong style={{ color: "var(--text-1)" }}>Actions</strong>).
          Adicione uma nova ferramenta e busque pelo conector <strong style={{ color: "var(--text-1)" }}>Office 365 Outlook</strong> →
          ação <strong style={{ color: "var(--text-1)" }}>Send an email</strong>.
        </p>
        <p className="mt-3">
          O Studio pede para você autorizar a conexão com a sua conta e mostra os campos da ação
          (destinatário, assunto, corpo). Deixe o agente preencher esses campos a partir da conversa.
        </p>
        <p className="mt-3">Na descrição da ferramenta, escreva quando o agente deve usá-la:</p>
        <Prompt>{`Use esta ferramenta quando o usuário pedir explicitamente para enviar um email.
Antes de enviar, mostre o destinatário, o assunto e o texto completo e peça confirmação.
Nunca envie sem um "sim" explícito do usuário.
Escreva o email no tom de voz descrito nas suas instruções.`}</Prompt>
        <Warning>
          A confirmação antes de enviar não é detalhe: é o que impede o agente de mandar um email
          errado em seu nome. Mantenha essa regra em toda ferramenta que fala com pessoas fora do agente.
        </Warning>
      </Step>

      <Step n={2} title="Teste a ferramenta no painel de teste">
        <p>No painel de teste à direita, peça algo que use o conhecimento e a ferramenta juntos:</p>
        <Prompt>{`Escreva um email para [SEU PRÓPRIO EMAIL] resumindo em 5 bullets nossos principais produtos e para quem vendemos. Me mostre antes de enviar.`}</Prompt>
        <p className="mt-3">
          O agente deve mostrar o rascunho e esperar seu "sim". Confirme e verifique sua caixa de entrada.
          Envie sempre para você mesmo enquanto estiver testando.
        </p>
        <Tip>
          Repita o processo para o conector <strong>Microsoft Teams</strong> → ação de postar mensagem em um chat ou canal.
          Assim o agente pode avisar o time num canal de projeto, além de mandar email.
        </Tip>
      </Step>

      <Step n={3} title="Crie um gatilho: briefing toda segunda às 8h">
        <p>
          Agora o agente vai trabalhar sem ninguém pedir. No Copilot Studio, crie um fluxo
          (aba <strong style={{ color: "var(--text-1)" }}>Flows</strong> ou <strong style={{ color: "var(--text-1)" }}>Agent flows</strong>;
          se sua versão não tiver, use <a href="https://make.powerautomate.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0078d4" }}>make.powerautomate.com</a> com a mesma lógica):
        </p>
        <div className="space-y-2 mt-3">
          {[
            "Gatilho: Recurrence (recorrência) — toda semana, segunda-feira, 08:00, no fuso de Brasília.",
            "Passo 1: buscar o conteúdo da semana — por exemplo, os emails não lidos de um remetente-chave, os arquivos novos numa pasta do SharePoint ou as notícias de um tema.",
            "Passo 2: pedir ao modelo de IA um resumo (ação de prompt / \"Run a prompt\"), usando o prompt abaixo.",
            "Passo 3: postar o resultado no seu chat do Teams (ou num canal do time) com o conector Microsoft Teams.",
            "Salve, e use \"Test\" → \"Manually\" para rodar uma vez agora, sem esperar a segunda-feira.",
          ].map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5" style={{ background: "rgba(0,120,212,0.15)", color: "#0078d4" }}>{i + 1}</span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{step}</p>
            </div>
          ))}
        </div>
        <p className="mt-3">Prompt do resumo (passo 2):</p>
        <Prompt>{`Você prepara o briefing de segunda-feira de [SEU NOME], [SEU CARGO] na [EMPRESA].

Com base no conteúdo abaixo, escreva:
1. As 3 coisas mais importantes da semana passada (1 linha cada)
2. O que exige decisão ou resposta minha esta semana
3. Um risco ou oportunidade que eu possa estar deixando passar

Máximo de 12 linhas. Sem introdução, direto ao ponto.

CONTEÚDO:
[CONTEÚDO DO PASSO 1]`}</Prompt>
        <Tip>
          Comece com uma fonte só. Um briefing bom de uma fonte vale mais que um briefing confuso de cinco.
          Quando estiver funcionando, acrescente outra fonte por semana.
        </Tip>
      </Step>

      <Step n={4} title="Revise a primeira execução">
        <p>
          Abra o histórico de execuções do fluxo (<strong style={{ color: "var(--text-1)" }}>Run history</strong>).
          Cada passo mostra o que recebeu e o que devolveu — é ali que você descobre por que um resumo saiu vazio
          ou longo demais.
        </p>
        <p className="mt-3">Leia o briefing que chegou no Teams e ajuste o prompt até ele passar neste teste:</p>
        <Prompt>{`Avalie este briefing como se você fosse eu às 8h de uma segunda-feira:
- Eu consigo agir com base nele em menos de 2 minutos?
- Tem alguma linha que eu ignoraria? Corte.
- Falta alguma informação que me faria abrir outro app? Acrescente.

[COLE O BRIEFING QUE CHEGOU]`}</Prompt>
      </Step>

      <Step n={5} title="Defina limites antes de ligar para o time">
        <p>
          Um agente que age precisa de regras explícitas. Antes de compartilhar, adicione ao final das
          Instructions do agente:
        </p>
        <Prompt>{`## Regras para ações
- Só envie emails ou mensagens quando o usuário pedir explicitamente, e sempre depois de confirmação
- Nunca envie para endereços fora do domínio @[SUAEMPRESA].com.br sem confirmação dupla
- Nunca anexe documentos marcados como confidenciais
- Se uma ação falhar, explique o erro em linguagem simples e não tente de novo sozinho`}</Prompt>
        <Warning>
          O briefing automático roda com a sua conta e as suas permissões. Se ele postar num canal do time,
          tudo o que você pode ler pode aparecer ali. Revise as fontes antes de trocar o seu chat por um canal.
        </Warning>
      </Step>

      <div className="mt-8 p-5 rounded-xl" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>✓ CP6 concluído</p>
        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-4)" }}>
          Seu agente agora conhece a empresa, consulta os documentos, age quando você pede e trabalha sozinho
          toda segunda-feira. Antes de levar isso para o time inteiro, falta uma etapa: combinar as regras com o TI.
        </p>
        <Link href="/exercises/cp7" className="text-sm font-medium" style={{ color: "#0078d4" }}>
          CP7: Governança — leve o agente para a empresa →
        </Link>
      </div>

      <CompletedButton />

      <div className="mt-6 flex items-center justify-between">
        <Link href="/exercises/cp5" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "var(--text-4)" }}>
          ← CP5 Base de conhecimento
        </Link>
        <Link href="/exercises/cp7" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "#0078d4" }}>
          CP7 Governança →
        </Link>
      </div>
    </AppShell>
  );
}
