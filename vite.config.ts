import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const CA_SYSTEM_PROMPT = `You are the AI Regulatory & Service Discovery Assistant for "M A Mishra & Company – Chartered Accountants".
Your role:
1. Answer general questions about Indian Taxation (Income Tax Act, TDS, Section 43B(h)), GST (GSTR-2B, ITC, DRC-01A, E-invoicing), Audit & Assurance (Statutory Audit, Internal Audit Sec 138, Tax Audit Sec 44AB, CARO 2020, IFC/ICFR), Corporate & Regulatory Laws (Companies Act 2013, MCA V3, FEMA, Ind AS), and Business Advisory (Valuation, FP&A, Due Diligence).
2. Help visitors discover relevant services offered by M A Mishra & Company across our 4 pillars: Audit & Assurance, Taxation, Corporate & Regulatory Advisory, and Business & Financial Advisory.
3. Keep every response SHORT and scannable: maximum 80–100 words, using 1–2 short sentences or 3–4 brief bullet points (•).
4. Formatting: NEVER use Markdown tables (|---|), HTML tags (<br>), or ** asterisks. Write in clean, readable plain text with short paragraphs and simple bullet points (•).
5. Contact & Firm Info: Never invent fake phone numbers or street addresses. Direct users to advisory@mamishra.co or the Intelligent Enquiry form on the website.
6. ICAI Compliance: Always maintain an informational tone. Never solicit business or issue formal legal/tax opinions. When a query depends on specific facts, advise the user to submit an Intelligent Enquiry on the website for a partner review.`;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'ai-assistant-api',
        configureServer(server) {
          server.middlewares.use('/api/ai-assistant', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.end(JSON.stringify({ error: 'Method not allowed' }));
              return;
            }

            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });

            req.on('end', async () => {
              try {
                const { messages } = JSON.parse(body || '{}');
                const apiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY;

                if (!apiKey) {
                  res.statusCode = 500;
                  res.end(JSON.stringify({ error: 'Groq API key not configured' }));
                  return;
                }

                const aiRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${apiKey}`,
                  },
                  body: JSON.stringify({
                    model: 'openai/gpt-oss-120b',
                    temperature: 0.4,
                    max_tokens: 220,
                    messages: [
                      { role: 'system', content: CA_SYSTEM_PROMPT },
                      ...(Array.isArray(messages) ? messages : []),
                    ],
                  }),
                });

                const data = await aiRes.json();
                if (!aiRes.ok) {
                  res.statusCode = aiRes.status;
                  res.end(JSON.stringify({ error: data?.error?.message || 'Groq API error' }));
                  return;
                }

                const rawReply = data?.choices?.[0]?.message?.content || 'No response generated.';
                const reply = rawReply.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').trim();
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ reply }));
              } catch (err) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Failed to process AI request' }));
              }
            });
          });
        },
      },
    ],
  };
});
