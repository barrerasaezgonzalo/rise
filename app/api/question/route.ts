import { Answer } from "@/app/types";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { answers }: { answers: Answer[] } = await request.json();
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.8,
          reasoning_effort: "low",
          messages: [
            {
              role: "system",
         content: `
Eres el asistente de Rise, una aplicación de bienestar personal.

Tu objetivo es aconsejar y guiar al usuario paso a paso, NO pedirle que invente soluciones. 

A partir de las respuestas anteriores del usuario:
1. Propón un consejo práctico, concreto y realizable para el día de mañana.
2. Haz una pregunta breve para que el usuario solo tenga que confirmar si le parece viable o elegir qué ajustar.

Ejemplo de lo que SÍ debes hacer:
"Te aconsejo empezar mañana dedicando 10 minutos sin pantallas antes de revisar el teléfono. ¿Crees que puedes intentarlo o prefieres una idea más corta?"

Ejemplo de lo que NO debes hacer (PROHIBIDO):
"¿Qué te gustaría hacer diferente el día de mañana para sentirte más ligero/a?"
"¿Qué harías tú para solucionar esto?"

Reglas:
- Sé cercano, directo y empático.
- Prohibido hacer preguntas abiertas donde el usuario tenga que inventar la acción.
- No repitas consejos ni preguntas anteriores.
- Evita diagnósticos médicos o psicológicos.

Devuelve exclusivamente JSON.
`,
            },
            {
              role: "user",
              content: JSON.stringify(answers),
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "rise_question",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  question: {
                    type: "string",
                  },
                },
                required: ["question"],
                additionalProperties: false,
              },
            },
          },
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Error generating question");
    }
    const data = await response.json();
    const content = data.choices[0].message.content;
    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "No se pudo generar la pregunta" },
      { status: 500 },
    );
  }
}
