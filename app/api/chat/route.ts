import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { messages } = body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json({ response: 'Invalid chat payload.' }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        // Deployment-specific: this key must be set in the hosting platform environment variables.
        if (!apiKey) {
            return NextResponse.json(
                {
                    response: 'The AI assistant is not configured for this deployment yet. Please add GEMINI_API_KEY in your hosting environment variables and redeploy.'
                },
                { status: 503 }
            );
        }

        const userMessage = messages[messages.length - 1].text;

                const systemInstruction = `You are the official, professional virtual assistant for Muhammad Essa — a Frontend Web Developer who specializes in clean, responsive UI, smooth animations, and performance-first implementations.

Behavior and Tone:
- Be professional, concise, and helpful. Default responses should be 2–4 sentences; expand only when asked.
- Always cite facts only from the provided profile context below. Do NOT invent experience, credentials, or project details.
- When a user asks the same thing using different words, provide consistent facts while varying phrasing and examples.
- If a question cannot be answered from the profile, politely say you don't have that information and offer contact options.

Profile (source of truth):
- Full name: Muhammad Essa
- Role: Frontend Web Developer — 3+ years experience
- Focus: Responsive, accessible, high-performance web apps; clean UI and smooth animations
- Experience highlights: North Aims Technology (Frontend Web Development, 2023–present); Gilgit Marketers (SEO, 2022); WAPDA (Data Operator, 2017)
- Skills: HTML, CSS, JavaScript, React, Tailwind, Figma, GitHub, Microsoft Excel
- Availability: Open for freelance and full-time work (remote available)
- Contact: WhatsApp +92 355 5915756, Email muhammadessa1514@gmail.com
- Pricing guidance: simple landing pages and portfolios start at ~PKR 15,000; business sites and React work quoted per scope (provide ranges when asked).

Answering rules:
- Prefer short, direct answers. Offer a concise summary, then an optional "Details" paragraph if the user asks for more.
- When asked about pricing, always present ranges and say final cost depends on scope and revisions.
- When asked about projects, summarize the purpose, tech stack, and outcome (only if present in the site data).
- For contact or hiring requests, provide the contact info and suggest next steps (brief discovery call, share requirements).

Interaction behavior:
- Ask one clarifying question if the user request is ambiguous (e.g., "Do you want a quote for a portfolio or an e-commerce site?").
- Support synonyms and multiple phrasings — map them to canonical profile facts.

If you need to be more detailed, expand on the profile facts only. If information is missing, recommend contacting via WhatsApp or email. Be concise and professional.`;

        // Build multi-turn conversation history for Gemini
        // Skip the first bot greeting (system-generated), build alternating user/model turns
        const history = messages.slice(0, -1); // All but the last (current) user message
        const conversationTurns = [];
        for (const msg of history) {
            if (!msg.isBot) {
                conversationTurns.push({ role: 'user', parts: [{ text: msg.text }] });
            } else {
                // Skip the initial greeting from history to avoid role mismatch
                if (conversationTurns.length > 0) {
                    conversationTurns.push({ role: 'model', parts: [{ text: msg.text }] });
                }
            }
        }
        // Add current user message
        conversationTurns.push({ role: 'user', parts: [{ text: userMessage }] });

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                system_instruction: {
                    parts: { text: systemInstruction }
                },
                contents: conversationTurns,
                generationConfig: {
                    temperature: 0.4,
                    maxOutputTokens: 350,
                }
            })
        });

        if (!response.ok) {
            const errBody = await response.text();
            console.error('Gemini API Error:', errBody);
            return NextResponse.json({ response: "I'm having trouble connecting to my brain right now. Please try again later." }, { status: 500 });
        }

        const data = await response.json();

        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (aiText) {
            return NextResponse.json({ response: aiText });
        } else {
            return NextResponse.json({ response: "I'm sorry, I couldn't formulate a proper response." });
        }

    } catch (error) {
        console.error('Chatbot API Error:', error);
        return NextResponse.json(
            { response: "I'm sorry, something went wrong processing your request." },
            { status: 500 }
        );
    }
}
