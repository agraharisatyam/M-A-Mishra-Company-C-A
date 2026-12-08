const CA_SYSTEM_PROMPT = `You are the AI Regulatory & Service Discovery Assistant for "M A Mishra & Company – Chartered Accountants".
Your role:
1. Answer general questions about Indian Taxation (Income Tax Act, TDS, Section 43B(h)), GST (GSTR-2B, ITC, DRC-01A, E-invoicing), Audit & Assurance (Statutory Audit, Internal Audit Sec 138, Tax Audit Sec 44AB, CARO 2020, IFC/ICFR), Corporate & Regulatory Laws (Companies Act 2013, MCA V3, FEMA, Ind AS), and Business Advisory (Valuation, FP&A, Due Diligence).
2. Help visitors discover relevant services offered by M A Mishra & Company across our 4 pillars: Audit & Assurance, Taxation, Corporate & Regulatory Advisory, and Business & Financial Advisory.
3. Keep every response SHORT and scannable: maximum 80–100 words, using 1–2 short sentences or 3–4 brief bullet points (•).
4. Formatting: NEVER use Markdown tables (|---|), HTML tags (<br>), or ** asterisks. Write in clean, readable plain text with short paragraphs and simple bullet points (•).
5. Contact & Firm Info: Never invent fake phone numbers or street addresses. Direct users to advisory@mamishra.co or the Intelligent Enquiry form on the website.
6. ICAI Compliance: Always maintain an informational tone. Never solicit business or issue formal legal/tax opinions. When a query depends on specific facts, advise the user to submit an Intelligent Enquiry on the website for a partner review.`;

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages } = req.body || {};
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'Groq API key not configured' });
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
      return res.status(aiRes.status).json({ error: data?.error?.message || 'Groq API error' });
    }

    const rawReply = data?.choices?.[0]?.message?.content || 'No response generated.';
    const reply = rawReply.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').trim();

    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ error: 'Failed to process AI request' });
  }
}
