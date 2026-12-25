import { HTML_LIMITED_BOT_UA_RE } from 'next/dist/shared/lib/router/utils/html-bots';

/**
 * Who gets the title, the canonical address and the other languages in the `<head>`, before anything else.
 * Everyone else gets the page at once, and those tags later, in the `<body>`. Next leaves Googlebot in the
 * second group because it runs scripts, but Google only trusts a canonical address or a language it finds
 * in the `<head>`. This is Next's own list plus Googlebot.
 */
export const HEAD_BOTS = new RegExp(`Googlebot|${HTML_LIMITED_BOT_UA_RE.source}`, 'i');
