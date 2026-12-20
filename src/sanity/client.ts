import dns from 'node:dns';
import net from 'node:net';
import { Agent, ProxyAgent, setGlobalDispatcher } from 'undici';
import { createClient } from '@sanity/client';

// --- Network hardening (server only) -------------------------------------------------------
// 1. Prefer IPv4 and give each address more time: avoids stalls on networks with broken IPv6.
try {
  dns.setDefaultResultOrder('ipv4first');
  net.setDefaultAutoSelectFamilyAttemptTimeout?.(2000);
} catch {
  /* older Node: ignore */
}

// 2. Node's fetch gives up connecting after 10s and ignores system proxies/VPN settings.
//    Wait up to 20s, and honour HTTPS_PROXY / HTTP_PROXY if you set one.
const connect = { timeout: 20_000 };
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy;
setGlobalDispatcher(
  proxy
    ? new ProxyAgent({ uri: proxy, connect, headersTimeout: 60_000 })
    : new Agent({ connect, headersTimeout: 60_000 }),
);

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  // Uses the same host as the Studio (api.sanity.io). Set SANITY_USE_CDN=true to try apicdn.sanity.io.
  useCdn: process.env.SANITY_USE_CDN === 'true',
  perspective: 'published', // never leak drafts
});
