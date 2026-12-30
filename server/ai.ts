import { GoogleGenAI } from "@google/genai";
import type { Phrase, PhraseExplanation } from "../shared/types.js";

function getClient(): { ai: GoogleGenAI; model: string } | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  return { ai: new GoogleGenAI({ apiKey }), model };
}

export function isAiEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export async function enhancePhrasesWithGemini(phrases: Phrase[]): Promise<Phrase[]> {
  const client = getClient();
  if (!client || phrases.length === 0) return phrases;

  const { ai, model } = client;
  const enhanced: Phrase[] = [];
  const batchSize = 25;

  for (let i = 0; i < phrases.length; i += batchSize) {
    const slice = phrases.slice(i, i + batchSize);
    const prompt = [
      "You are an expert English-as-a-Second-Language editor and Brazilian Portuguese translator.",
      "You will receive an array of English subtitle phrases extracted from a YouTube video.",
      "For EACH item, preserve the exact 'id', 'start', and 'end' values, and:",
      "1. Fix capitalization, missing punctuation, and obvious ASR caption typos in 'text' WITHOUT changing the spoken words.",
      "2. Provide a natural, idiomatic Brazilian Portuguese translation in 'translationPt'.",
      "Return ONLY valid JSON matching: { \"items\": [ { \"id\": number, \"text\": string, \"translationPt\": string } ] }.",
      "",
      JSON.stringify(slice.map((p) => ({ id: p.id, text: p.text }))),
    ].join("\n");

    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const rawText = response.text?.trim() ?? "";
      const parsed = JSON.parse(rawText) as {
        items?: Array<{ id: number; text?: string; translationPt?: string }>;
      };

      const byId = new Map<number, { text?: string; translationPt?: string }>();
      for (const item of parsed.items ?? []) {
        byId.set(item.id, item);
      }

      for (const original of slice) {
        const updated = byId.get(original.id);
        enhanced.push({
          ...original,
          text: updated?.text?.trim() || original.text,
          translationPt: updated?.translationPt?.trim() || original.translationPt,
        });
      }
    } catch {
      // Graceful fallback: keep original slice if AI call fails
      enhanced.push(...slice);
    }
  }

  return enhanced;
}

export async function explainPhraseWithGemini(
  phraseText: string,
  prevText?: string,
  nextText?: string
): Promise<PhraseExplanation> {
  const client = getClient();
  if (!client) {
    throw new Error(
      "GEMINI_API_KEY não configurada no arquivo .env. Adicione sua chave gratuita do Google AI Studio para usar explicações com IA."
    );
  }

  const { ai, model } = client;

  const prompt = [
    "Você é um professor bilíngue de inglês para falantes de português do Brasil, especialista em compreensão auditiva (listening) e expressões naturais.",
    "Explique a frase em inglês abaixo de forma clara, objetiva e didática em português do Brasil.",
    prevText ? `Contexto anterior: "${prevText}"` : "",
    `Frase atual: "${phraseText}"`,
    nextText ? `Contexto seguinte: "${nextText}"` : "",
    "",
    "Retorne APENAS JSON válido no formato:",
    "{",
    '  "summaryPt": "Resumo curto e claro do significado e tom da frase no contexto",',
    '  "expressions": [ { "term": "phrasal verb / idiom / expressão", "meaningPt": "significado natural em PT-BR", "example": "exemplo curto em inglês" } ],',
    '  "grammarNotes": [ "observação gramatical curta e prática" ],',
    '  "pronunciationTip": "Dica prática de listening/connected speech (ex: reduções, ligações de som)"',
    "}",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.3,
    },
  });

  const rawText = response.text?.trim() ?? "";
  const parsed = JSON.parse(rawText) as Partial<PhraseExplanation>;

  return {
    summaryPt: parsed.summaryPt || "Explicação gerada com sucesso.",
    expressions: Array.isArray(parsed.expressions) ? parsed.expressions : [],
    grammarNotes: Array.isArray(parsed.grammarNotes) ? parsed.grammarNotes : [],
    pronunciationTip: parsed.pronunciationTip,
  };
}
