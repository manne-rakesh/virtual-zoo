import React, { useMemo, useState } from 'react';

type AnimalRef = {
    id: string;
    name: string;
    scientificName: string;
    habitat: string;
    status: string;
    diet: string;
    lifespan: string;
    speed: string;
    facts: string[];
    description: string;
    emoji: string;
};

interface ChatBotProps {
    contextAnimal?: AnimalRef | null;
}

type ChatMessage = {
    role: 'user' | 'assistant' | 'system';
    content: string;
};

export default function ChatBot({ contextAnimal }: ChatBotProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    // Hardcoded API key for immediate use
    const apiKey = 'AIzaSyCVDP-wOSAFvt-FvPy3S32w2S3dQcl7A5A';


    const systemPreamble = useMemo(() => {
        if (!contextAnimal) return 'You are a helpful wildlife guide chatbot.';
        const { name, scientificName, habitat, status, diet, lifespan, speed, description } = contextAnimal;
        return `You are a helpful wildlife guide chatbot embedded in a virtual zoo. Answer in concise, kid-friendly language.

Animal focus:
- Name: ${name}
- Scientific name: ${scientificName}
- Habitat: ${habitat}
- Conservation status: ${status}
- Diet: ${diet}
- Lifespan: ${lifespan}
- Max speed: ${speed}
- Summary: ${description}`;
    }, [contextAnimal]);

    async function sendMessage() {
        const trimmed = input.trim();
        if (!trimmed || loading) return;
        setInput('');
        const next = [...messages, { role: 'user', content: trimmed } as ChatMessage];
        setMessages(next);
        setLoading(true);
        try {
            if (!apiKey) {
                throw new Error('Missing VITE_GEMINI_API_KEY');
            }

            const payload = {
                contents: [
                    {
                        role: 'user',
                        parts: [
                            {
                                text: `${systemPreamble}\n\nUser: ${trimmed}`
                            }
                        ]
                    }
                ]
            };

            const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-goog-api-key': apiKey
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text || `HTTP ${res.status}`);
            }

            const data = await res.json();
            // The response shape typically has candidates[0].content.parts[0].text
            const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
            setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
        } catch (err: any) {
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: `There was an error contacting the AI service: ${err?.message || err}` }
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-4 md:p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl">💬</div>
                <h2 className="text-xl md:text-2xl font-bold">Animal Guide Chat</h2>
            </div>

            {contextAnimal && (
                <div className="mb-4 text-white/80 text-sm md:text-base">
                    Chatting about: <span className="font-semibold">{contextAnimal.name}</span>
                    <span className="ml-2">{contextAnimal.emoji}</span>
                </div>
            )}

            <div className="h-80 overflow-y-auto bg-black/30 rounded-xl p-3 md:p-4 space-y-3">
                {messages.length === 0 && (
                    <div className="text-white/60 text-sm">
                        Ask about diet, habitat, behavior, conservation, or fun facts!
                    </div>
                )}
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`${m.role === 'user' ? 'bg-blue-600' : 'bg-white/15'} px-3 py-2 rounded-lg max-w-[85%] whitespace-pre-wrap`}>{m.content}</div>
                    </div>
                ))}
                {loading && (
                    <div className="text-white/60 text-sm">Thinking…</div>
                )}
            </div>

            <div className="mt-4 flex gap-2">
                <input
                    className="flex-1 px-3 py-2 rounded-lg bg-white/90 text-black focus:outline-none"
                    placeholder="Type your question…"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') sendMessage();
                    }}
                    disabled={loading}
                />
                <button
                    onClick={sendMessage}
                    disabled={loading || !input.trim()}
                    className={`px-4 py-2 rounded-lg font-semibold ${loading || !input.trim() ? 'bg-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                >
                    Send
                </button>
            </div>
        </div>
    );
}


