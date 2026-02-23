import { GoogleGenAI, Type, SchemaShared } from "@google/genai";
import { GeneratedSiteData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const siteSchema: SchemaShared = {
  type: Type.OBJECT,
  properties: {
    siteName: {
      type: Type.STRING,
      description: "O nome do site ou da marca.",
    },
    theme: {
      type: Type.STRING,
      enum: ["blue", "green", "indigo", "rose", "amber", "slate"],
      description: "O esquema de cores principal do site.",
    },
    sections: {
      type: Type.ARRAY,
      description: "Uma lista ordenada de seções para renderizar no site.",
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            enum: ["hero", "features", "testimonials", "cta", "footer"],
            description: "O tipo de componente de UI a ser renderizado.",
          },
          content: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Título principal da seção." },
              subtitle: { type: Type.STRING, description: "Subtítulo ou texto de apoio." },
              ctaText: { type: Type.STRING, description: "Texto do botão de ação (se aplicável)." },
              copyright: { type: Type.STRING, description: "Texto de copyright (apenas para footer)." },
              items: {
                type: Type.ARRAY,
                description: "Lista de itens (funcionalidades, depoimentos, links).",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Título do item ou nome do autor." },
                    description: { type: Type.STRING, description: "Descrição do item ou texto do depoimento." },
                    icon: { type: Type.STRING, description: "Nome de um ícone sugerido (ex: 'star', 'check', 'zap')." },
                  },
                },
              },
            },
          },
        },
        required: ["type", "content"],
      },
    },
  },
  required: ["siteName", "theme", "sections"],
};

export const generateSiteStructure = async (userPrompt: string): Promise<GeneratedSiteData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere a estrutura de uma landing page moderna em JSON baseada nesta descrição: "${userPrompt}". 
      O conteúdo deve ser em Português. 
      Crie textos persuasivos e criativos.
      Certifique-se de incluir pelo menos uma Hero, Features e Footer.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: siteSchema,
        systemInstruction: "Você é um especialista em UX/UI e Copywriting. Você cria estruturas de sites de alta conversão.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("Sem resposta do modelo.");
    
    return JSON.parse(text) as GeneratedSiteData;
  } catch (error) {
    console.error("Erro ao gerar site:", error);
    throw error;
  }
};
