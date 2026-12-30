# TypeHear

Plataforma pessoal de estudo de inglês por meio de vídeos do YouTube, inspirada na metodologia de **ditado interativo (typing practice)** com sincronização por frase, tradução sob demanda e apoio da **Google Gemini API**.

## Funcionalidades (v1)

- **Biblioteca Curada (custo zero de API):** cenas reais e sincronizadas (ex.: *Friends — Pivot!* e *TED Talk — Try Something New for 30 Days*), já com pontuação revisada, tradução PT-BR e explicações de expressões idiomáticas e *listening*.
- **Qualquer link do YouTube:** extração automática de legendas em inglês com timestamps e **cache local em disco** (`server/cache/`) para evitar chamadas repetidas.
- **Fallback manual:** permite colar legendas `.srt` / `.vtt` ou texto simples quando um vídeo não possui legendas disponíveis.
- **Player sincronizado com auto-pausa:** pausa automaticamente ao final de cada frase e oferece controle de velocidade (`0.75×`, `0.85×`, `1×`, `1.15×`).
- **Ditado mascarado em tempo real:** pontos (`•`) em tipografia monoespaçada (`JetBrains Mono`), pontuação preenchida automaticamente, destaque visual de acerto/erro (*micro-shake*) e precisão em tempo real.
- **Apoio com Google Gemini API (opcional):** correção de pontuação/segmentação, tradução PT-BR sob demanda e botão **Explicar frase** (*phrasal verbs*, gramática e *connected speech*).
- **Dark Mode e Light Mode** + histórico recente salvo no navegador.

## Atalhos de Teclado (sem conflito com o navegador)

- `Tab` ou `Alt + R` — Repetir frase atual
- `Esc` ou `Alt + Espaço` — Pausar / Continuar vídeo
- `Alt + H` ou `F2` — Dica progressiva em 3 níveis (1º: definição/pista → 2º: 1ª letra → 3º: palavra inteira)
- `Alt + T` ou `F4` — Mostrar / Ocultar tradução PT-BR
- `Alt + ←` / `Alt + →` — Frase anterior / Próxima frase
- `Enter` — Avançar ao concluir a frase atual

## Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. *(Opcional)* Para ativar pontuação inteligente, traduções automáticas em novos vídeos e o botão **Explicar frase** via Gemini, crie um arquivo `.env` a partir de `.env.example` e adicione sua chave gratuita do [Google AI Studio](https://aistudio.google.com/apikey):
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   GEMINI_MODEL=gemini-2.5-flash
   ```
   *(Sem a chave, o app já funciona normalmente com a Biblioteca Curada completa e legendas do YouTube!)*
3. Inicie frontend + backend juntos:
   ```bash
   npm run dev
   ```
4. Acesse no navegador: `http://localhost:5173`
