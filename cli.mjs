#!/usr/bin/env node
/**
 * Stdio MCP bridge for Tailwind Social (https://social.tailwind.reviews/api/mcp).
 * Zero runtime dependencies. Requires Node.js 20+.
 */
import { createInterface } from 'node:readline';

const origin = new URL(process.env.TAILWIND_SOCIAL_URL || 'https://social.tailwind.reviews');
if (
  origin.origin !== 'https://social.tailwind.reviews' &&
  origin.origin !== 'https://smm.cleanwhale.pl' &&
  !(origin.protocol === 'http:' && origin.hostname === '127.0.0.1')
) {
  throw new Error('Expected https://social.tailwind.reviews, https://smm.cleanwhale.pl, or a loopback test URL.');
}

const apiKey = process.env.TAILWIND_SOCIAL_API_KEY || process.env.CLEANWHALE_POST_API_KEY || '';
const send = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');
const error = (id, code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });

for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  let request;
  try {
    request = JSON.parse(trimmed);
  } catch {
    error(null, -32700, 'Parse error');
    continue;
  }
  if (!request || request.jsonrpc !== '2.0' || typeof request.method !== 'string') {
    error(null, -32600, 'Invalid request');
    continue;
  }
  try {
    const res = await fetch(`${origin.origin}/api/mcp`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(60000),
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(request),
    });
    if (request.id === undefined) continue;
    const message = await res.json();
    if (message.jsonrpc !== '2.0' || message.id !== request.id) {
      throw new Error('Mismatched JSON-RPC response');
    }
    send(message);
  } catch {
    if (request.id !== undefined) {
      error(request.id, -32603, 'Tailwind Social request failed. Check your API key and network connection.');
    }
  }
}
