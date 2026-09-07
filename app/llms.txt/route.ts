import { contactEmail } from "@/lib/contact";
import { siteConfig, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const link = (hash = "") => new URL(`/${hash}`, siteUrl).toString();
  const content = `# ${siteConfig.name}

> ${siteConfig.description}

O PredictDT conecta máquinas e equipamentos físicos a uma representação digital dinâmica. A solução organiza sinais e medições industriais para apoiar monitoramento, identificação de desvios, análise de alertas e simulações operacionais.

## Conteúdo principal

- [Visão geral](${link("#inicio")}): proposta de inteligência industrial do PredictDT.
- [Digital Twin](${link("#digital-twin")}): representação digital e contexto operacional do ativo.
- [Predict Edge](${link("#edge")}): aquisição de sinais e dados de campo.
- [Monitoramento](${link("#plataforma")}): organização das leituras e do estado dos ativos.
- [Alertas e análise](${link("#alertas")}): identificação de desvios e apoio à decisão.
- [Simulação](${link("#simulacao")}): avaliação de cenários antes de alterações no ativo real.
- [Contato](${link("#contato")}): solicitação de demonstração.

## Contato

- E-mail: ${contactEmail}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
