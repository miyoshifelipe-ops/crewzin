# Crewzim — Plataforma Web

Hub oficial da **Crewzim**, a primeira media house de iGaming streaming do Brasil.
Inspirado no modelo do ClassyBeef (site próprio como hub de comunidade) e no formato
da Ilha das Lendas, totalmente localizado para o público brasileiro.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- Sem dependências de backend — os dados de demonstração vivem em `src/lib/data.ts`

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Mapa da plataforma

| Rota | O que é |
| --- | --- |
| `/` | Home: status ao vivo, próximo programa (countdown), grade, equipe, tracker, race, liga e cortes |
| `/ao-vivo` | Página da transmissão (espaço para embed Kick/YouTube), mesa atual e tracker |
| `/agenda` | Grade semanal completa com os 6 programas fixos (piloto × expansão) |
| `/equipe` | Os 6 arquétipos e os papéis de mesa |
| `/caca-ao-bonus` | Tracker do Caça ao Bônus em tempo real + bolão do chat + recordes |
| `/batalhas` | Batalhas 1×1: próxima batalha e histórico com placar |
| `/race` | Race Mensal: pódio, ranking completo e premiação |
| `/liga` | Liga da Crewzim: classificação dos times, draft e níveis de pertencimento |
| `/crew-coins` | Economia de fidelidade: como ganhar, loja de resgates e o loop da comunidade |
| `/videos` | Biblioteca de cortes (rede de clipes) |
| `/jogo-responsavel` | Princípios de compliance, sinais de alerta e canais de ajuda |

## Compliance embutido no produto

- **Age gate 18+** na primeira visita (persistido em `localStorage`)
- Selo **18+** permanente no header e no mock do player
- **Ticker de jogo responsável** no rodapé de todas as páginas (Zona 5 do overlay)
- Código de cadastro **CREWZIM** sempre visível (Zona 3 do overlay)
- Nenhuma promessa de lucro em nenhum texto; página dedicada de Jogo Responsável

## O que é demonstração (e onde plugar o real)

- `src/lib/data.ts` — streamers, grade, bônus, race, liga, loja e vídeos são dados
  ilustrativos; em produção, virão do dashboard interno / API da casa parceira.
- Player em `/ao-vivo` — substituir pelo embed oficial da Kick com fallback YouTube.
- Botões de resgate/palpite — vincular à conta de Membro (cadastro via código rastreado).
- Personas da equipe são ilustrativas dos 6 arquétipos; o casting oficial está em aberto.
