/**
 * Firestore Seed Script
 *
 * Run this once to populate your Firestore database with sample data.
 * Usage: Add your Firebase config to .env, then run:
 *   node src/lib/seed.js
 *
 * Or use it from the browser console by importing and calling seedDatabase().
 */

import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const sampleTools = [
  {
    name: 'ChatGPT',
    description: 'Advanced conversational AI by OpenAI. Generates text, answers questions, writes code, and assists with a wide range of tasks using large language models.',
    category: 'Chatbots',
    icon_url: 'https://cdn.worldvectorlogo.com/logos/chatgpt-6.svg',
    website_url: 'https://chat.openai.com',
  },
  {
    name: 'Midjourney',
    description: 'AI art generator that creates stunning images from text descriptions. Known for its artistic, painterly style and high-quality outputs.',
    category: 'Image Generation',
    icon_url: 'https://cdn.worldvectorlogo.com/logos/midjourney.svg',
    website_url: 'https://www.midjourney.com',
  },
  {
    name: 'GitHub Copilot',
    description: 'AI pair programmer that suggests code completions in real-time. Built on OpenAI Codex, it integrates directly into your IDE for seamless coding assistance.',
    category: 'Coding',
    icon_url: 'https://github.githubassets.com/favicons/favicon-dark.svg',
    website_url: 'https://github.com/features/copilot',
  },
  {
    name: 'DALL·E 3',
    description: 'OpenAI\'s latest image generation model. Creates photorealistic and artistic images from natural language descriptions with improved accuracy and detail.',
    category: 'Image Generation',
    icon_url: 'https://cdn.worldvectorlogo.com/logos/openai-2.svg',
    website_url: 'https://openai.com/dall-e-3',
  },
  {
    name: 'Claude',
    description: 'Anthropic\'s AI assistant focused on being helpful, harmless, and honest. Excels at long-form analysis, coding, and nuanced conversations.',
    category: 'Chatbots',
    icon_url: 'https://www.anthropic.com/favicon.ico',
    website_url: 'https://claude.ai',
  },
  {
    name: 'ElevenLabs',
    description: 'AI voice generation platform. Converts text to incredibly natural-sounding speech with customizable voices, accents, and emotional tones.',
    category: 'Audio',
    icon_url: 'https://elevenlabs.io/favicon.ico',
    website_url: 'https://elevenlabs.io',
  },
  {
    name: 'Runway ML',
    description: 'AI-powered creative suite for video generation and editing. Features Gen-2 for text-to-video, motion brush, and advanced video manipulation tools.',
    category: 'Video',
    icon_url: 'https://runway.ml/favicon.ico',
    website_url: 'https://runway.ml',
  },
  {
    name: 'Hugging Face',
    description: 'The GitHub of machine learning. A platform for sharing, discovering, and deploying AI models, datasets, and applications with a massive open-source community.',
    category: 'ML Platform',
    icon_url: 'https://huggingface.co/favicon.ico',
    website_url: 'https://huggingface.co',
  },
  {
    name: 'Jasper',
    description: 'AI content creation platform for marketing teams. Generates blog posts, social media copy, ads, and more with brand voice customization.',
    category: 'Writing',
    icon_url: 'https://www.jasper.ai/favicon.ico',
    website_url: 'https://www.jasper.ai',
  },
  {
    name: 'Cursor',
    description: 'AI-first code editor built on VS Code. Features intelligent code completion, natural language editing, and deep codebase understanding.',
    category: 'Coding',
    icon_url: 'https://cursor.sh/favicon.ico',
    website_url: 'https://cursor.sh',
  },
  {
    name: 'Suno',
    description: 'AI music generation platform that creates full songs from text prompts. Generates vocals, instrumentals, and complete arrangements in any genre.',
    category: 'Audio',
    icon_url: 'https://suno.com/favicon.ico',
    website_url: 'https://suno.com',
  },
  {
    name: 'Perplexity',
    description: 'AI-powered search engine that provides direct, cited answers instead of links. Combines real-time web search with large language model understanding.',
    category: 'Search',
    icon_url: 'https://www.perplexity.ai/favicon.ico',
    website_url: 'https://www.perplexity.ai',
  },
];

const sampleArticles = [
  {
    title: 'The Rise of AI Agents: How Autonomous Systems Are Changing Everything',
    slug: 'rise-of-ai-agents',
    topic: 'AI News',
    preview: 'From simple chatbots to autonomous agents that can plan, reason, and execute complex tasks — a deep dive into the next frontier of artificial intelligence.',
    cover_image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
    likes: 42,
    content: `
      <p>The concept of AI agents has evolved dramatically over the past year. What started as simple conversational interfaces has transformed into sophisticated systems capable of autonomous reasoning, planning, and execution.</p>
      <h2>What Are AI Agents?</h2>
      <p>An AI agent is a system that can <strong>perceive its environment</strong>, make decisions, and take actions to achieve specific goals. Unlike traditional chatbots that simply respond to prompts, agents can break down complex tasks, use tools, and iterate on their approach.</p>
      <h2>The Architecture Behind Modern Agents</h2>
      <p>Modern AI agents typically consist of several key components:</p>
      <ul>
        <li><strong>Planning Module</strong> — Breaks down high-level goals into actionable steps</li>
        <li><strong>Memory System</strong> — Maintains context across long interactions</li>
        <li><strong>Tool Use</strong> — Interfaces with external APIs, databases, and services</li>
        <li><strong>Reflection</strong> — Evaluates its own outputs and corrects course</li>
      </ul>
      <h2>Real-World Applications</h2>
      <p>Companies are already deploying AI agents in production environments. From automated customer service to code generation pipelines, the applications are expanding rapidly.</p>
      <blockquote>The next decade will be defined not by AI that answers questions, but by AI that completes missions.</blockquote>
      <p>As these systems mature, we'll see a fundamental shift in how work gets done — from human-directed tasks to human-supervised autonomous workflows.</p>
    `,
  },
  {
    title: 'A Beginner\'s Guide to Building Your First RAG Application',
    slug: 'beginners-guide-rag',
    topic: 'Tutorials',
    preview: 'Retrieval-Augmented Generation combines the power of search with large language models. Learn how to build your first RAG pipeline from scratch.',
    cover_image_url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200',
    likes: 128,
    content: `
      <p>Retrieval-Augmented Generation (RAG) is one of the most practical and powerful patterns in modern AI development. It solves the fundamental problem of LLM hallucination by grounding responses in real data.</p>
      <h2>Why RAG?</h2>
      <p>Large language models are trained on static datasets and can produce confident but incorrect answers. RAG fixes this by <strong>retrieving relevant documents</strong> before generating a response.</p>
      <h2>The RAG Pipeline</h2>
      <p>A typical RAG application follows these steps:</p>
      <ol>
        <li><strong>Indexing</strong> — Your documents are split into chunks and converted to vector embeddings</li>
        <li><strong>Retrieval</strong> — When a user asks a question, relevant chunks are found via similarity search</li>
        <li><strong>Generation</strong> — The LLM receives the question + retrieved context and generates an answer</li>
      </ol>
      <h2>Getting Started</h2>
      <p>You'll need a few key tools: a vector database (like Pinecone or Chroma), an embedding model, and an LLM. The entire pipeline can be built in under 100 lines of Python using frameworks like LangChain or LlamaIndex.</p>
      <h3>Key Considerations</h3>
      <p>Chunk size matters — too small and you lose context, too large and you dilute relevance. Start with 500-token chunks with 50-token overlap. Experiment with different embedding models; the choice significantly impacts retrieval quality.</p>
    `,
  },
  {
    title: 'The Ethics of AI Art: Who Owns a Machine-Generated Masterpiece?',
    slug: 'ethics-ai-art',
    topic: 'Ethics',
    preview: 'As AI-generated art floods the internet, fundamental questions about creativity, copyright, and compensation remain unanswered.',
    cover_image_url: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=1200',
    likes: 87,
    content: `
      <p>When Midjourney creates a breathtaking landscape or DALL·E generates a photorealistic portrait, who deserves the credit? The person who wrote the prompt? The company that built the model? Or the millions of artists whose work trained the AI?</p>
      <h2>The Copyright Question</h2>
      <p>Courts around the world are grappling with whether AI-generated content can be copyrighted. In the U.S., the Copyright Office has maintained that <strong>human authorship is a requirement</strong> for copyright protection.</p>
      <h2>The Training Data Problem</h2>
      <p>Most image generation models were trained on billions of images scraped from the internet — often without the creators' knowledge or consent. This has led to multiple lawsuits from artists who claim their styles are being replicated without compensation.</p>
      <blockquote>Art is fundamentally human. The question isn't whether machines can create beauty, but whether that creation carries the same meaning.</blockquote>
      <h2>A Path Forward</h2>
      <p>Several proposals are emerging: opt-in training datasets, royalty systems for style replication, and new licensing frameworks specifically designed for AI-generated content. The solution will likely involve a combination of technology, law, and cultural norms.</p>
    `,
  },
  {
    title: 'GPT-5 and Beyond: What to Expect from Next-Gen Language Models',
    slug: 'gpt5-and-beyond',
    topic: 'AI News',
    preview: 'With GPT-4 already reshaping industries, the next generation promises even more dramatic capabilities. Here\'s what researchers are working on.',
    cover_image_url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200',
    likes: 203,
    content: `
      <p>The progression from GPT-3 to GPT-4 brought multimodal understanding, better reasoning, and significantly improved reliability. But what comes next?</p>
      <h2>Expected Capabilities</h2>
      <p>Industry insiders suggest the next generation of language models will feature:</p>
      <ul>
        <li><strong>Extended context windows</strong> — Processing millions of tokens for book-length understanding</li>
        <li><strong>Improved reasoning</strong> — Better logical chains and mathematical proofs</li>
        <li><strong>Native multimodality</strong> — Seamless integration of text, image, audio, and video</li>
        <li><strong>Real-time learning</strong> — Adapting to new information without full retraining</li>
      </ul>
      <h2>The Scaling Debate</h2>
      <p>There's an active debate about whether simply scaling models larger will continue to yield improvements, or whether architectural innovations are needed. Some researchers argue we're approaching the limits of transformer-based scaling.</p>
      <h2>Impact on Society</h2>
      <p>If next-gen models deliver on their promise, the impact on knowledge work, education, and creative industries will be <strong>profound</strong>. Preparing for this shift is not just a technical challenge — it's a societal one.</p>
    `,
  },
  {
    title: 'Running LLMs Locally: A Practical Guide to Ollama and Open Models',
    slug: 'running-llms-locally',
    topic: 'Tutorials',
    preview: 'Privacy-focused and cost-free — learn how to run powerful open-source language models on your own hardware with Ollama.',
    cover_image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200',
    likes: 156,
    content: `
      <p>While cloud-based APIs offer convenience, running language models locally gives you <strong>complete control</strong> over your data, zero API costs, and the ability to work offline. Tools like Ollama make this surprisingly easy.</p>
      <h2>Why Run Locally?</h2>
      <ul>
        <li><strong>Privacy</strong> — Your data never leaves your machine</li>
        <li><strong>Cost</strong> — No per-token charges</li>
        <li><strong>Speed</strong> — No network latency for inference</li>
        <li><strong>Customization</strong> — Fine-tune models for your specific use case</li>
      </ul>
      <h2>Getting Started with Ollama</h2>
      <p>Ollama is a lightweight framework that lets you run open-source LLMs with a single command. Installation is straightforward on macOS, Linux, and Windows.</p>
      <h3>Hardware Requirements</h3>
      <p>For 7B parameter models, you'll need at least 8GB of RAM. For 13B models, 16GB is recommended. If you have an NVIDIA GPU with 8GB+ VRAM, inference speeds will be significantly faster.</p>
      <h3>Popular Open Models</h3>
      <p>Some of the best open models available today include Llama 3, Mistral, Gemma, and Phi-3. Each has different strengths — Llama 3 excels at general tasks, while Mistral is known for efficiency.</p>
    `,
  },
  {
    title: 'AI in Healthcare: Promise, Progress, and Pitfalls',
    slug: 'ai-healthcare',
    topic: 'Industry',
    preview: 'From diagnostic imaging to drug discovery, AI is transforming healthcare. But adoption comes with unique challenges around safety and bias.',
    cover_image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200',
    likes: 91,
    content: `
      <p>Healthcare stands to be one of the industries most transformed by artificial intelligence. From reading X-rays to discovering new drugs, AI systems are already outperforming humans in specific medical tasks.</p>
      <h2>Where AI Excels</h2>
      <ul>
        <li><strong>Diagnostic Imaging</strong> — AI can detect cancers, fractures, and anomalies in medical scans with superhuman accuracy</li>
        <li><strong>Drug Discovery</strong> — Machine learning accelerates the identification of potential drug candidates from billions to months</li>
        <li><strong>Clinical Documentation</strong> — AI scribes reduce physician burnout by automating note-taking</li>
      </ul>
      <h2>The Challenges</h2>
      <p>Despite the promise, healthcare AI faces significant hurdles:</p>
      <p><strong>Bias in training data</strong> can lead to models that perform poorly on underrepresented populations. <strong>Regulatory approval</strong> is slow and complex. And the <strong>liability question</strong> — who is responsible when an AI makes a wrong diagnosis — remains unresolved.</p>
      <blockquote>AI should augment clinicians, not replace them. The goal is better outcomes for patients, not just faster algorithms.</blockquote>
      <h2>Looking Ahead</h2>
      <p>The next five years will likely see AI become standard in radiology departments, pathology labs, and clinical trial design. But successful adoption requires careful validation, transparent reporting, and ongoing monitoring.</p>
    `,
  },
];

export async function seedDatabase() {
  console.log('🌱 Seeding database...');

  // Seed tools
  console.log('Adding tools...');
  for (const tool of sampleTools) {
    try {
      await addDoc(collection(db, 'tools'), {
        ...tool,
        created_at: serverTimestamp(),
      });
      console.log(`  ✅ ${tool.name}`);
    } catch (err) {
      console.error(`  ❌ ${tool.name}:`, err.message);
    }
  }

  // Seed articles
  console.log('Adding articles...');
  for (const article of sampleArticles) {
    try {
      await addDoc(collection(db, 'articles'), {
        ...article,
        created_at: serverTimestamp(),
      });
      console.log(`  ✅ ${article.title}`);
    } catch (err) {
      console.error(`  ❌ ${article.title}:`, err.message);
    }
  }

  console.log('🎉 Seeding complete!');
}

// Make it accessible from the browser console
if (typeof window !== 'undefined') {
  window.seedDatabase = seedDatabase;
}
