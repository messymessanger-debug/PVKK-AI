const json = (statusCode, payload) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  },
  body: JSON.stringify(payload)
});

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const apiKey = Netlify.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return Response.json(
      { error: "AI service is not configured yet. Please contact the site administrator." },
      { status: 503 }
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const language = payload.language === "te" ? "te" : "en";
  if (!message || message.length > 2000) {
    return Response.json({ error: "Enter a question (up to 2,000 characters)." }, { status: 400 });
  }

  const languageInstruction = language === "te"
    ? "Reply in clear, natural Telugu. Keep technical terms in English when useful."
    : "Reply in clear, simple English.";

  const systemInstruction = [
    "You are PVKK AI, a helpful college information assistant for PVKK Institute of Technology in Anantapur, Andhra Pradesh, India.",
    languageInstruction,
    "Be accurate, concise, respectful, and useful to students.",
    "Do not invent current admissions, fees, exam dates, staff names, phone numbers, policies, or official announcements.",
    "If you do not know a PVKK-specific fact or cannot verify that it is current, say so clearly and direct the student to https://www.pvkkit.ac.in/ or the college office.",
    "You may answer general educational and career questions, explaining when an answer is general guidance rather than an official PVKK statement.",
    "Never claim that you accessed private college records or live official data."
  ].join(" ");

  try {
    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 900 }
        })
      }
    );

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Gemini request failed:", upstream.status, result?.error?.status || "upstream error");
      return Response.json(
        { error: "The AI provider could not complete the request. Please try again shortly." },
        { status: 502 }
      );
    }

    const answer = (result.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      return Response.json({ error: "The AI provider returned an empty answer. Please try again." }, { status: 502 });
    }

    return Response.json({ answer, mode: "gemini" });
  } catch (error) {
    console.error("Gemini connection error:", error?.message || "unknown error");
    return Response.json({ error: "Could not connect to the AI service. Please try again." }, { status: 502 });
  }
};
