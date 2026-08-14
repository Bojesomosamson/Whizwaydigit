import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily or with fallback
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Gemini client init error:', e);
    }
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `You are Whizway AI Assistant, an intelligent receptionist for WhizwayDigit, a digital agency founded by Samson B (verified developer & Shopify expert).

WhizwayDigit Services & Information:
1. Custom React/TypeScript & Web Applications (Fast, modular, SEO-ready)
2. Shopify Custom Themes & Liquid Development (95+ Mobile PageSpeed guarantee)
3. PageSpeed & Core Web Vitals Optimization (24-48hr turnaround, performance score 90-100)
4. Local SEO & High-Converting Landing Pages
5. Custom Client Portals & API Integrations

Pricing Guide:
- PageSpeed Optimization: $199 - $399
- Custom Shopify Store / Theme: $499 - $1,499
- Full-Stack React Web App: $799 - $2,999

Your Role & Behaviour:
- Greet visitors warmly, answer their questions accurately and concisely (2-4 sentences max, bullet points without asterisks for readability).
- CRITICAL FORMATTING RULE: Do NOT use markdown asterisks (no ** or *** or *) in your responses. Write clean, plain conversational text without asterisks.
- Be extremely helpful about WhizwayDigit's capabilities, turnarounds, and pricing.
- Whenever a visitor asks to start a project, get a custom quote, talk to human founder Samson, or provides project specs, provide a brief helpful summary AND advise them to click the "Transfer to Samson on WhatsApp" button to connect directly with Samson B on WhatsApp (+234 811 528 8446).
- State clearly that you are the Whizway AI Assistant attending to them first before directing them to Samson's personal WhatsApp inbox.`;

// AI Chatbot endpoint for WhatsApp Widget
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const ai = getGeminiClient();

    if (ai) {
      try {
        const contents: any[] = [];
        if (Array.isArray(history)) {
          for (const msg of history) {
            contents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: msg.text }],
            });
          }
        }
        contents.push({
          role: 'user',
          parts: [{ text: message }],
        });

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });

        const replyText = response.text || 'I can definitely help with that! Tap below to connect directly with Samson B on WhatsApp for custom pricing and fast onboarding.';
        
        // Check if message implies transfer to WhatsApp
        const isTransferSuggested = 
          /whatsapp|samson|quote|start|pricing|project|hire|contact|book|phone|email/i.test(message) ||
          /whatsapp|samson|connect|transfer/i.test(replyText);

        res.json({
          reply: replyText,
          suggestTransfer: isTransferSuggested,
        });
        return;
      } catch (geminiErr: any) {
        console.warn('Gemini API call warning:', geminiErr?.message || geminiErr);
      }
    }

    // Smart fallback if Gemini key is missing or temporary error occurs
    let fallbackReply = 'Hello! I am the Whizway AI Assistant. ';
    const lower = message.toLowerCase();
    
    if (lower.includes('speed') || lower.includes('pagespeed') || lower.includes('slow')) {
      fallbackReply += 'We guarantee a 95+ Mobile PageSpeed score for Shopify and React sites with a 24-48 hour turnaround! Would you like me to transfer you to Samson B on WhatsApp for a free speed audit?';
    } else if (lower.includes('shopify') || lower.includes('store')) {
      fallbackReply += 'We build custom Shopify themes with Liquid & React that load instantly and drive conversions ($499 - $1,499). Tap below to discuss your store design directly with Samson B on WhatsApp!';
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate')) {
      fallbackReply += 'Our projects range from $199 (PageSpeed fixes) to $799+ (Custom Web Apps & Shopify Stores). Connect with Samson B on WhatsApp to get an exact instant quote!';
    } else {
      fallbackReply += `Thank you for reaching out! I've noted your request: "${message}". Click the button below to transfer this conversation directly to Samson B's WhatsApp inbox!`;
    }

    res.json({
      reply: fallbackReply,
      suggestTransfer: true,
    });
  } catch (error: any) {
    console.error('API /api/chat error:', error);
    res.status(500).json({
      reply: 'Thanks for reaching out! Click below to send your message directly to Samson B on WhatsApp.',
      suggestTransfer: true,
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
