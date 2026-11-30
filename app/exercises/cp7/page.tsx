// Static exercise content — edit the JSX directly to update text, prompts, and steps.
import Link from "next/link";
import AppShell from "../../components/AppShell";
import { Step, Prompt, Tip, Warning, ExerciseHeader, CompletedButton } from "../../components/ExerciseComponents";

export default function CopilotCP7() {
  return (
    <AppShell>
      {/* Mission badge */}
      <div className="flex items-center gap-2 mb-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full tracking-wide uppercase"
          style={{ background: "rgba(0,120,212,0.15)", color: "#0078d4", border: "1px solid rgba(0,120,212,0.3)" }}
        >
          ◈ Copilot CP7
        </span>
        <span className="text-xs" style={{ color: "var(--text-5)" }}>Trilha Copilot 365</span>
      </div>

      <ExerciseHeader
        act="Trilha Copilot 365"
        number="CP7"
        title="Governança: leve o agente para a empresa"
        duration="25 min"
        description="O agente funciona para você. Para funcionar para a empresa inteira, ele precisa de regras: quem pode usar, que dados pode ver, o que pode fazer e quem responde se algo der errado. Neste exercício você verifica os riscos reais e sai com dois documentos prontos — o briefing para o TI e a política de uso para o time."
        showLLMSelector={false}
      />

      {/* Context */}
      <div className="mb-8 p-4 rounded-lg" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>O risco não é a IA, é o compartilhamento</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
          O Copilot respeita as permissões do Microsoft 365: ele só mostra o que a pessoa já poderia abrir.
          O problema é que, em quase toda empresa, há arquivos compartilhados com mais gente do que deveriam —
          uma planilha de salários num site aberto, um contrato num link "qualquer pessoa da organização".
          Antes do Copilot, ninguém achava esses arquivos. Com ele, basta perguntar.
        </p>
      </div>

      <Step n={1} title="Veja o que o Copilot enxerga a partir da sua conta">
        <p>
          Abra o Copilot Chat em <a href="https://m365copilot.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0078d4" }}>m365copilot.com</a> e
          pergunte sobre temas que deveriam ser restritos. O objetivo é só descobrir se esses arquivos aparecem:
        </p>
        <Prompt>{`Liste os arquivos que encontrar sobre estes temas, só com nome, local e data — não resuma o conteúdo:
- folha de pagamento ou salários
- demissões ou reestruturação
- contratos com cláusula de confidencialidade
- senhas ou credenciais`}</Prompt>
        <Warning>
          Se aparecer algo que você não deveria ver, não abra, não copie e não compartilhe. Anote o nome
          e o local e leve ao TI — é exatamente esse tipo de achado que justifica a conversa do passo 4.
          Lembre que qualquer colega com a mesma permissão vê a mesma coisa.
        </Warning>
      </Step>

      <Step n={2} title="Revise o compartilhamento do que você construiu">
        <p>Confira, um por um, o que você criou nesta trilha:</p>
        <div className="mt-3 space-y-3">
          {[
            { label: "Contexto da empresa (CP0)", desc: "No OneDrive, clique em Compartilhar → Gerenciar acesso. Ele deve estar com você, ou com o time do agente — nunca com \"qualquer pessoa com o link\"." },
            { label: "Site do SharePoint (CP5)", desc: "Em Configurações → Permissões do site, veja quem é membro e visitante. Tudo o que estiver ali pode virar resposta do agente para quem tiver acesso." },
            { label: "O agente (CP4)", desc: "No Copilot Studio, separe quem pode editar o agente (poucas pessoas) de quem pode usar (o time). Editar dá acesso às Instructions e às ferramentas." },
            { label: "O briefing (CP6)", desc: "Confirme para onde o fluxo posta. Se for um canal, todos os membros do canal leem o conteúdo gerado com as suas permissões." },
          ].map(({ label, desc }) => (
            <div key={label} className="p-3 rounded-lg" style={{ border: "1px solid var(--border)", background: "var(--tint-2)" }}>
              <p className="text-xs font-bold mb-1" style={{ color: "#0078d4" }}>{label}</p>
              <p className="text-sm" style={{ color: "var(--text-3)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </Step>

      <Step n={3} title="Use rótulos de confidencialidade (se a empresa tiver)">
        <p>
          Muitas empresas configuram <strong style={{ color: "var(--text-1)" }}>rótulos de confidencialidade</strong> (Microsoft Purview):
          Público, Interno, Confidencial. Se eles aparecem no Word como um botão de <strong style={{ color: "var(--text-1)" }}>Confidencialidade</strong> na
          barra superior, sua empresa usa.
        </p>
        <p className="mt-3">
          Aplique o rótulo adequado ao documento de contexto e pergunte ao TI como o Copilot trata cada rótulo.
          Em geral, um texto gerado a partir de um arquivo confidencial herda o rótulo dele — é o que impede
          que um resumo "vaze" o que o original protegia.
        </p>
        <Tip>
          Se não aparecer nenhum botão de confidencialidade, a empresa ainda não usa rótulos.
          Isso entra como pergunta no briefing do próximo passo.
        </Tip>
      </Step>

      <Step n={4} title="Prepare o briefing para o TI">
        <p>
          O TI vai fazer perguntas sobre o que você construiu. Chegue com as respostas.
          No Copilot Chat, referencie o documento de contexto e peça:
        </p>
        <Prompt>{`Prepare um briefing de 1 página para o time de TI sobre um agente de IA que eu construí no Copilot Studio e quero liberar para [ÁREA/TIME, Nº DE PESSOAS].

O QUE O AGENTE FAZ:
- Responde perguntas com base nas Instructions (contexto da empresa) e no site SharePoint [NOME DO SITE]
- Envia emails e mensagens no Teams quando o usuário pede, sempre com confirmação
- Gera um briefing automático toda segunda-feira

O QUE ENCONTREI NA VERIFICAÇÃO:
[RESUMA O PASSO 1 SEM CITAR O CONTEÚDO DOS ARQUIVOS — ex.: "encontrei 2 arquivos de RH acessíveis à empresa toda"]

PERGUNTAS PARA O TI:
1. Licenças e créditos: quem paga o uso do Copilot Studio e dos fluxos?
2. Quem pode criar e publicar agentes? Existe um ambiente (Power Platform) específico para isso?
3. Quais conectores são permitidos pela política de dados (DLP)?
4. A publicação de agentes no Teams precisa de aprovação?
5. As conversas com o agente ficam registradas em log de auditoria? Por quanto tempo?
6. Usamos rótulos de confidencialidade? Como o Copilot trata cada um?
7. Como corrigimos os arquivos compartilhados demais que encontrei?

Tom: objetivo, colaborativo, sem jargão desnecessário.`}</Prompt>
        <Tip>
          Envie o briefing antes da reunião. O TI costuma dizer "sim" muito mais rápido para quem chega
          com o risco mapeado do que para quem chega pedindo acesso.
        </Tip>
      </Step>

      <Step n={5} title="Escreva a política de uso de IA do time">
        <p>
          A última peça é combinar com o time como usar o agente. Uma página basta:
        </p>
        <Prompt>{`Escreva uma política de uso de IA de 1 página para o time de [ÁREA] da [EMPRESA], em linguagem simples.

Inclua:
1. Para que usar o Copilot e o agente do time (3-4 exemplos do nosso dia a dia)
2. O que nunca colocar num prompt (dados pessoais de clientes, senhas, informações de RH...)
3. Revisão humana: o que precisa ser revisado antes de sair para cliente ou para a diretoria
4. Responsabilidade: quem assina um texto gerado por IA é quem envia, não a IA
5. O que fazer se o Copilot mostrar algo que você não deveria ver
6. Quem é o dono do agente e a quem pedir mudanças

Formato: tópicos curtos, que caibam numa tela.`}</Prompt>
        <p className="mt-3">
          Salve a política no site do SharePoint do agente. Assim o próprio agente consegue responder
          "posso colocar isso no Copilot?" com a regra da empresa.
        </p>
      </Step>

      <div className="mt-8 p-5 rounded-xl" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>✓ CP7 concluído — Trilha Copilot 365 completa</p>
        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-4)" }}>
          Você começou descrevendo a empresa e terminou com um agente que conhece os documentos do negócio,
          age quando pedido, trabalha sozinho toda semana e tem regras combinadas com o TI.
          Esse é o caminho que qualquer área pode repetir: RH, comercial, operações, jurídico.
        </p>
        <Link href="/exercises" className="text-sm font-medium" style={{ color: "#0078d4" }}>
          ← Voltar ao índice do curso
        </Link>
      </div>

      <CompletedButton />

      <div className="mt-6 flex items-center justify-between">
        <Link href="/exercises/cp6" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "var(--text-4)" }}>
          ← CP6 Agente que age
        </Link>
        <Link href="/exercises" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "var(--text-4)" }}>
          Ver todos os exercícios →
        </Link>
      </div>
    </AppShell>
  );
}
