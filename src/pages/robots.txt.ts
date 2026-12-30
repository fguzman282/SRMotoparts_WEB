import type { APIRoute } from 'astro';

// Rastreadores de buscadores de IA que se permiten de forma explícita
const BOTS_IA = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'CCBot',
];

export const GET: APIRoute = ({ site }) => {
  const lineas = ['User-agent: *', 'Allow: /', ''];
  for (const bot of BOTS_IA) lineas.push(`User-agent: ${bot}`, 'Allow: /', '');
  if (site) lineas.push(`Sitemap: ${new URL('/sitemap-index.xml', site).href}`);
  return new Response(lineas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
