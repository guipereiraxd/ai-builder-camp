// Static exercise content — edit the JSX directly to update text, prompts, and steps.
import Link from "next/link";
import AppShell from "../../components/AppShell";
import { Step, Prompt, Tip, Warning, ExerciseHeader, CompletedButton } from "../../components/ExerciseComponents";

export default function CopilotCP0() {
  return (
    <AppShell>
      {/* Mission badge */}
      <div className="flex items-center gap-2 mb-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full tracking-wide uppercase"
          style={{ background: "rgba(0,120,212,0.15)", color: "#0078d4", border: "1px solid rgba(0,120,212,0.3)" }}
        >
          ◈ Copilot CP0
        </span>
        <span className="text-xs" style={{ color: "var(--text-5)" }}>Trilha Copilot 365</span>
      </div>

      <ExerciseHeader
        act="Trilha Copilot 365"
        number="CP0"
        title="Ensine ao Copilot quem é a sua empresa"
        duration="20 min"
        description="O Copilot conhece seus emails e arquivos, mas não sabe o que a sua empresa vende, para quem, nem como ela fala. Neste exercício você cria um documento de contexto que será usado em todos os exercícios seguintes — e que vira o cérebro do agente que você vai construir no CP4."
        showLLMSelector={false}
      />

      {/* Context */}
      <div className="mb-8 p-4 rounded-lg" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>Por que começar por aqui</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
          A diferença entre uma resposta genérica e uma resposta útil quase nunca é o modelo de IA: é o contexto.
          Com um documento que descreve a empresa, cada prompt da trilha passa a gerar textos, análises e
          apresentações com os seus produtos, o seu público e o seu tom de voz — sem você repetir tudo a cada vez.
        </p>
      </div>

      <div className="mb-8 p-4 rounded-lg" style={{ border: "1px solid var(--border)", background: "var(--tint-2)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-1)" }}>Antes de começar</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
          Você precisa de uma conta Microsoft 365 com licença Copilot. Não precisa instalar nada:
          tudo acontece no navegador, em <a href="https://m365copilot.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0078d4" }}>m365copilot.com</a>,
          e no Word. Se o Copilot não aparecer para você, peça ao TI para verificar a licença.
        </p>
      </div>

      <Step n={1} title="Deixe o Copilot entrevistar você">
        <p>
          Em vez de escrever o documento do zero, inverta os papéis: o Copilot faz as perguntas, você responde.
          Abra o Copilot Chat em <a href="https://m365copilot.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0078d4" }}>m365copilot.com</a> (ou
          no app Copilot dentro do Teams) e cole:
        </p>
        <Prompt>{`Quero criar um documento de contexto sobre a minha empresa, para que você e outros agentes de IA me deem respostas mais úteis.

Me entreviste. Faça UMA pergunta por vez, espere minha resposta e só então faça a próxima. Cubra estes temas:

1. A empresa: o que fazemos, setor, tamanho, há quanto tempo existimos
2. Produtos e serviços: o que vendemos e como cobramos
3. Clientes: quem compra, qual problema resolvemos para eles
4. Diferenciais: por que nos escolhem em vez da concorrência
5. Concorrentes: os 3 principais
6. Tom de voz: como nos comunicamos (formal, próximo, técnico...) e palavras que evitamos
7. Meu papel: meu cargo, o que eu decido e o que mais consome meu tempo

Se uma resposta minha ficar vaga, peça um exemplo antes de seguir. Ao final, diga "Entrevista concluída".`}</Prompt>
        <Tip>
          Responda como falaria para um novo diretor no primeiro dia: direto e com exemplos reais.
          Respostas curtas funcionam — o Copilot pede mais detalhes quando precisa.
        </Tip>
      </Step>

      <Step n={2} title="Transforme a entrevista em um documento">
        <p>Quando o Copilot disser "Entrevista concluída", peça o documento na mesma conversa:</p>
        <Prompt>{`Com base nas minhas respostas, escreva o documento "Contexto da [NOME DA EMPRESA]" com estas seções:

## Quem somos
## O que vendemos
## Para quem vendemos
## Por que nos escolhem
## Concorrentes
## Como nos comunicamos (tom de voz, palavras que usamos e que evitamos)
## Meu papel e prioridades

Use frases curtas e objetivas. Máximo de 2 páginas. Não invente nada que eu não tenha dito —
se faltar informação em alguma seção, escreva [A COMPLETAR].`}</Prompt>
        <p className="mt-3">
          Leia o resultado com atenção. Corrija na conversa o que estiver errado ou impreciso antes de seguir.
        </p>
      </Step>

      <Step n={3} title="Salve no Word, no seu OneDrive">
        <p>
          O documento precisa ficar no OneDrive para que o Copilot consiga encontrá-lo nos próximos exercícios.
        </p>
        <div className="space-y-2 mt-3">
          {[
            "Abra o Word (no navegador ou no app) e crie um documento em branco.",
            "Cole o texto gerado pelo Copilot.",
            "Salve com o nome \"Contexto da [Empresa]\" em uma pasta do seu OneDrive.",
            "Preencha os trechos marcados com [A COMPLETAR].",
          ].map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5" style={{ background: "rgba(0,120,212,0.15)", color: "#0078d4" }}>{i + 1}</span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{step}</p>
            </div>
          ))}
        </div>
        <Warning>
          Este documento vai ser lido por agentes e, no CP4, compartilhado com o time.
          Não inclua dados de clientes específicos, números financeiros confidenciais ou estratégias sigilosas.
        </Warning>
      </Step>

      <Step n={4} title="Enriqueça com o que a empresa já tem">
        <p>
          Sua empresa provavelmente já tem material escrito: apresentação institucional, proposta comercial,
          manual de marca. Com o documento aberto no Word, abra o Copilot e peça para ele cruzar as fontes.
          Na maioria das versões, você referencia um arquivo digitando <code>/</code> e o nome dele:
        </p>
        <Prompt>{`Compare este documento com /[NOME DA APRESENTAÇÃO INSTITUCIONAL OU PROPOSTA].

Liste o que está no outro arquivo e falta aqui: produtos, números públicos, casos de clientes, diferenciais.
Depois sugira como incorporar cada item, sem aumentar o documento para mais de 2 páginas.`}</Prompt>
        <Tip>
          Se a referência com <code>/</code> não aparecer na sua versão, abra o outro arquivo, copie os trechos
          relevantes e cole no prompt.
        </Tip>
      </Step>

      <Step n={5} title="Teste: com e sem contexto">
        <p>
          A prova de que o documento funciona é a diferença na resposta. Volte ao Copilot Chat,
          abra uma conversa nova e peça sem contexto:
        </p>
        <Prompt>{`Escreva um post de LinkedIn de 5 linhas anunciando um novo cliente da minha empresa.`}</Prompt>
        <p className="mt-3">Agora, em outra conversa nova, peça o mesmo apontando para o documento:</p>
        <Prompt>{`Usando /Contexto da [Empresa], escreva um post de LinkedIn de 5 linhas anunciando um novo cliente da minha empresa.
Siga o tom de voz descrito no documento.`}</Prompt>
        <p className="mt-3">
          Compare as duas versões. A segunda deve soar como a sua empresa. Se não soar, a seção
          <strong style={{ color: "var(--text-1)" }}> Como nos comunicamos</strong> precisa de mais exemplos — ajuste e teste de novo.
        </p>
      </Step>

      <div className="mt-8 p-5 rounded-xl" style={{ border: "1px solid rgba(0,120,212,0.2)", background: "rgba(0,120,212,0.04)" }}>
        <p className="text-sm font-semibold mb-2" style={{ color: "#0078d4" }}>✓ CP0 concluído</p>
        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-4)" }}>
          Você tem agora o documento que todos os exercícios seguintes vão usar.
          No CP1 você coloca esse contexto para trabalhar no Word, no Excel e no PowerPoint.
        </p>
        <Link href="/exercises/cp1" className="text-sm font-medium" style={{ color: "#0078d4" }}>
          CP1: Copilot no Word, Excel e PowerPoint →
        </Link>
      </div>

      <CompletedButton />

      <div className="mt-6 flex items-center justify-between">
        <Link href="/exercises" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "var(--text-4)" }}>
          ← Voltar ao índice
        </Link>
        <Link href="/exercises/cp1" className="inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors" style={{ color: "#0078d4" }}>
          CP1 Word, Excel e PowerPoint →
        </Link>
      </div>
    </AppShell>
  );
}
