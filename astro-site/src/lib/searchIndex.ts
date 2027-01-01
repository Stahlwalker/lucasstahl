// Search index builder for Fuse.js
import { getCollection } from 'astro:content';
import { getBlogPosts } from './notion';
import { builds, tinyApps, externalBlogPosts, gems } from '../data/content';

export interface SearchItem {
  type: 'blog' | 'build' | 'gem' | 'website';
  title: string;
  description: string;
  url: string;
  tags?: string[];
  date?: string;
}

export async function buildSearchIndex(): Promise<SearchItem[]> {
  const searchIndex: SearchItem[] = [];

  // Get Notion blog posts (dynamic)
  const notionPosts = await getBlogPosts();
  notionPosts.forEach(post => {
    searchIndex.push({
      type: 'blog',
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}/`,
      tags: post.tags,
      date: post.publishedDate
    });
  });

  // Newsletter editions (dynamic, from the content collection)
  const editions = await getCollection('newsletter-editions');
  editions.forEach(({ id, data }) => {
    const month = new Date(`${data.publishedDate}T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    searchIndex.push({
      type: 'website',
      title: `The Builder Newsletter - ${month} (#${data.edition})`,
      description: data.description,
      url: `/newsletter/editions/${id}/`,
      tags: ['newsletter', 'the builder', 'edition', month.toLowerCase()],
      date: data.publishedDate
    });
  });

  // External blog posts (imported from content.ts)
  externalBlogPosts.forEach(post => {
    searchIndex.push({
      type: 'blog',
      title: post.title,
      description: post.description,
      url: post.url,
      tags: post.tags,
      date: post.date
    });
  });

  // Main builds (imported from content.ts)
  builds.forEach(build => {
    searchIndex.push({
      type: 'build',
      title: build.title,
      description: build.description,
      url: build.url,
      tags: build.tags
    });
  });

  // Tiny apps (imported from content.ts)
  tinyApps.forEach(app => {
    searchIndex.push({
      type: 'build',
      title: app.title,
      description: app.description,
      url: app.url,
      tags: app.tags
    });
  });

  // Gems (imported from content.ts)
  gems.forEach(gem => {
    searchIndex.push({
      type: 'gem',
      title: gem.title,
      description: gem.description,
      url: gem.url,
      tags: gem.tags
    });
  });

  // Static pages
  const staticPages = [
    {
      type: 'website' as const,
      title: 'About',
      description: 'Learn about Luke Stahl - developer marketer, background, experience, and the tools and companies he works with.',
      url: '/about/',
      tags: ['about', 'bio', 'background', 'experience', 'contact', 'freelance']
    },
    {
      type: 'website' as const,
      title: 'Developer Marketing Handbook',
      description: 'A handbook for developer marketing that covers goals, strategy, journey, personas, messaging, campaigns, content, community, metrics, and includes a Claude skill for evaluating dev marketing content.',
      url: '/handbook/',
      tags: ['handbook', 'guide', 'developer marketing', 'strategy', 'messaging', 'content', 'community', 'metrics', 'devrel', 'claude', 'skill']
    },
    {
      type: 'website' as const,
      title: 'Status Dashboard',
      description: 'Real-time status dashboard showing uptime, performance metrics, and operational health of developer marketing systems and infrastructure.',
      url: '/status/',
      tags: ['status', 'uptime', 'performance', 'monitoring', 'dashboard', 'health']
    },
    {
      type: 'website' as const,
      title: 'SEO Performance Dashboard',
      description: 'Real-time SEO and performance metrics for lukestahl.io. View PageSpeed Insights scores, Core Web Vitals, and Lighthouse metrics for all pages.',
      url: '/seo/',
      tags: ['seo', 'performance', 'lighthouse', 'core web vitals', 'pagespeed', 'metrics', 'lcp', 'cls', 'tbt', 'monitoring']
    },
    {
      type: 'website' as const,
      title: 'Dev Marketing Cheat Sheet',
      description: 'Quick reference guide for developer marketing covering key responsibilities, strategies, and tactics.',
      url: '/dev-marketing-cheat-sheet/',
      tags: ['cheat sheet', 'reference', 'developer marketing', 'guide', 'quick reference', 'devrel']
    },
    {
      type: 'website' as const,
      title: 'Design System',
      description: 'Design system for lukestahl.io - colors, typography, spacing, icons, and reusable component examples.',
      url: '/design-system/',
      tags: ['design', 'components', 'colors', 'typography', 'ui', 'ux', 'font', 'logo', 'brand', 'spacing', 'icons', 'buttons', 'badges']
    },
    {
      type: 'website' as const,
      title: 'Gems',
      description: 'Curated collection of developer marketing resources, tools, newsletters, podcasts, and communities for developer advocates and DevRel teams.',
      url: '/gems/',
      tags: ['gems', 'resources', 'tools', 'devrel', 'developer marketing', 'newsletters', 'podcasts', 'communities', 'collection']
    },
    {
      type: 'website' as const,
      title: 'Builds',
      description: 'Portfolio of projects built by Luke Stahl - websites, apps, tools, and experiments in web development and marketing automation.',
      url: '/builds/',
      tags: ['builds', 'projects', 'portfolio', 'apps', 'websites', 'tools', 'experiments', 'development']
    },
    {
      type: 'website' as const,
      title: 'Blog',
      description: 'Articles and insights on developer marketing, web development, product strategy, and digital marketing from Luke Stahl.',
      url: '/blog/',
      tags: ['blog', 'articles', 'writing', 'developer marketing', 'web development', 'strategy', 'insights']
    },
    {
      type: 'website' as const,
      title: 'For LLMs',
      description: 'Structured information about Luke Stahl optimized for Large Language Models - skills, experience, projects, and contact details.',
      url: '/for-llms/',
      tags: ['llm', 'ai', 'structured data', 'profile', 'bio', 'resume', 'skills', 'experience']
    },
    {
      type: 'website' as const,
      title: 'Tools',
      description: 'Daily tools Luke Stahl actually uses: Obsidian, Cursor (now Grok Build), Claude, Notion, GitHub, Slack, and more. Workflow diagram and current tool evaluations.',
      url: '/tools/',
      tags: ['tools', 'stack', 'obsidian', 'cursor', 'grok build', 'claude', 'notion', 'github', 'slack', 'excalidraw', 'resend', 'linear', 'workflow', 'daily tools', 'setup']
    },
    {
      type: 'website' as const,
      title: 'AI Models Guide',
      description: 'A quick-reference to the major AI models in 2026 — Claude Fable 5.2, Claude Opus 5.6, Claude Sonnet 5.6, Claude Haiku 5.5, GPT-6 Astra, GPT-6.1 Sol, Gemini 4 Argon, Gemini 3.8 Flash, Grok 4.7, Llama 4, Muse Spark 1.3, DeepSeek, Mistral, Qwen 3, Sakana Fugu Ultra, Apple Foundation Models Gen 3, Composer 2.5 in Grok Build (formerly Cursor), and more. Who makes them, what they do best, and when to use each one.',
      url: '/ai-models-guide/',
      tags: ['ai', 'models', 'llm', 'gpt', 'claude', 'sonnet 5.6', 'claude sonnet 5.6', 'haiku 5.5', 'claude haiku 5.5', 'opus 5.6', 'claude opus 5.6', 'fable 5.2', 'claude fable 5.2', 'mythos 5.2', 'claude mythos 5.2', 'gpt-6', 'gpt-6 astra', 'gpt-6.1 sol', 'gemini 4', 'gemini 4 argon', 'gemini 3.8 flash', 'gemini', 'grok', 'grok 4.7', 'grok build', 'cursor', 'composer', 'composer 2.5', 'llama', 'deepseek', 'mistral', 'mistral large 4', 'qwen', 'qwen4-max', 'qwen 4', 'gpt-6.2', 'gpt-6.2 astra', 'gpt-6.2 sol', 'gemini 4 neon', 'neon', 'mai code 2', 'bot', 'bots', 'grok bot', 'devin bots', 'gpt-6.1 terra', 'gemini 4 carbon', 'gemini 4 hydrogen', 'hydrogen', 'genie 4', 'world model', 'nemotron 3.5 transcribe', 'grok voice', 'gpt-6 cyber', 'tencent', 'hy4', 'tencent hy4', 'gemini omni', 'sarvam prism', 'chatgpt images 2.6', 'muse ember', 'minimax', 'minimax m3.1 flash', 'swe-2 flash', 'cognition', 'devin', 'personal agents', 'claude duet', 'chatgpt dots', 'grok bot', 'hermes agent', 'openclaw', 'instinct', 'kimi', 'kimi k3.1 pro', 'ling 3.1 flash', 'inclusionai', 'glm', 'comparison', 'guide', 'sakana', 'fugu', 'apple', 'foundation models', 'apple foundation models', 'mai', 'microsoft', 'gemini spark', 'runway gen-4 turbo', 'orchestration', 'meta-model', 'gpt-live-1', 'gpt live', 'voice ai', 'muse spark', 'muse', 'muse wonder', 'muse wonder full', 'muse spark 1.3', 'muse spark open', 'inkling 2 mini', 'inkling', 'thinking machines', 'hy4 flash', 'seedance 2.5', 'amazon ergo', 'ergo', 'glm-5.4', 'qwen4-35b-a3b', 'qwen 4 35b', 'minimax m4', 'nemotron 4 super']
    }
  ];

  staticPages.forEach(page => {
    searchIndex.push(page);
  });

  return searchIndex;
}
