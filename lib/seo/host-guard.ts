/**
 * B2B 独立站多域名 / *.vercel.app 防裸奔收录与规范域名守卫
 *
 * 适用范围：
 * 1. Next.js middleware.ts（作为 Vercel Domain Redirect 的应用层双保险兜底；绝不跳转 /api 与 /admin 代理路径）
 * 2. app/robots.ts（配合 export const dynamic = 'force-dynamic' 按请求域名输出 Allow/Disallow）
 * 3. app/layout.tsx generateMetadata（非正式域名自动返回 noindex, nofollow；正式域名返回 max-image-preview:large）
 */

export const NON_CANONICAL_ROBOTS_HEADER = 'noindex, nofollow, noarchive';

const EXCLUDED_REDIRECT_PREFIXES = [
  '/api',
  '/admin',
  '/_next',
  '/service-expired',
  '/favicon.ico',
  '/icon',
  '/apple-icon',
];

export function normalizeHost(raw: string | null | undefined): string | null {
  if (typeof raw !== 'string') return null;
  const first = raw.split(',')[0]?.trim().toLowerCase() ?? '';
  if (!first) return null;
  const withoutProto = first.replace(/^https?:\/\//i, '').split('/')[0]?.split('?')[0]?.split('#')[0] ?? '';
  const bare = withoutProto.replace(/:\d+$/, '').trim();
  if (!bare || /[\s\\*]/.test(bare)) return null;
  return bare;
}

export function isLocalDevHost(host: string | null | undefined): boolean {
  const h = normalizeHost(host);
  if (!h) return false;
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h.endsWith('.local') || h.endsWith('.localhost');
}

export function isVercelPreviewHost(host: string | null | undefined): boolean {
  const h = normalizeHost(host);
  return Boolean(h && h.endsWith('.vercel.app'));
}

/**
 * 解析已确认的正式外部域名主机名；若仍处于预览期（为空、*.vercel.app 或占位域名），返回 null。
 */
export function resolveCanonicalFormalHost(rawDomain: string | null | undefined): string | null {
  const h = normalizeHost(rawDomain);
  if (!h || !h.includes('.')) return null;
  if (isLocalDevHost(h) || isVercelPreviewHost(h)) return null;
  if (/\.(internal|invalid|test|example)$/i.test(h) || h.includes('placeholder')) return null;
  return h;
}

export function isHostRedirectExcludedPath(pathname: string): boolean {
  const clean = pathname || '/';
  return EXCLUDED_REDIRECT_PREFIXES.some((prefix) => {
    if (clean === prefix) return true;
    if (prefix.includes('.')) return clean === prefix;
    return clean.startsWith(`${prefix}/`) || (prefix.startsWith('/icon') && clean.startsWith('/icon'));
  });
}

export interface HostSeoInput {
  requestHost: string | null | undefined;
  canonicalHost: string | null;
  pathname: string;
  method?: string;
}

export interface HostSeoDecision {
  action: 'allow_index' | 'redirect_permanent' | 'noindex';
  statusCode: 308 | null;
  targetHost: string | null;
  headers: Record<string, string>;
}

/**
 * 判断当前请求主机应放行索引、308 跳转到正式域名，还是强制返回 noindex（试运行期或豁免路径）。
 *
 * 注意：
 * - 绝不对 /api/*、/admin/*、/_next/*、/service-expired 执行域名跳转，避免破坏后台代理和 POST/CORS。
 * - canonicalHost 为 null 或与 requestHost 相同时绝不跳转，彻底避免循环重定向。
 */
export function evaluateHostSeoDecision(input: HostSeoInput): HostSeoDecision {
  const reqHost = normalizeHost(input.requestHost);
  const canonical = resolveCanonicalFormalHost(input.canonicalHost);
  const method = (input.method || 'GET').toUpperCase();
  const excluded = isHostRedirectExcludedPath(input.pathname);

  if (!reqHost || isLocalDevHost(reqHost)) {
    return { action: 'noindex', statusCode: null, targetHost: null, headers: {} };
  }

  // 1. 尚无正式域名（试运行 / 预览期）：绝不跳转，强制 noindex + no-store
  if (!canonical) {
    return {
      action: 'noindex',
      statusCode: null,
      targetHost: null,
      headers: {
        'X-Robots-Tag': NON_CANONICAL_ROBOTS_HEADER,
        'Cache-Control': 'private, no-store, max-age=0',
        'CDN-Cache-Control': 'no-store',
        'Vercel-CDN-Cache-Control': 'no-store',
      },
    };
  }

  // 2. 请求已命中正式规范域名
  if (reqHost === canonical) {
    return { action: 'allow_index', statusCode: null, targetHost: canonical, headers: {} };
  }

  // 3. 请求为 *.vercel.app 或非规范域名（如 apex/www 别名）：
  //    对非 API/后台的 GET/HEAD 请求执行 308 永久重定向；豁免路径仅打 noindex，避免干扰接口/代理
  if (!excluded && (method === 'GET' || method === 'HEAD')) {
    return {
      action: 'redirect_permanent',
      statusCode: 308,
      targetHost: canonical,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
      },
    };
  }

  return {
    action: 'noindex',
    statusCode: null,
    targetHost: null,
    headers: {
      'X-Robots-Tag': NON_CANONICAL_ROBOTS_HEADER,
      'Cache-Control': 'private, no-store, max-age=0',
      'CDN-Cache-Control': 'no-store',
      'Vercel-CDN-Cache-Control': 'no-store',
    },
  };
}

export function buildHostRobotsRules(input: {
  requestHost: string | null | undefined;
  canonicalHost: string | null;
  extraDisallow?: string[];
}) {
  const reqHost = normalizeHost(input.requestHost);
  const canonical = resolveCanonicalFormalHost(input.canonicalHost);
  const isNonCanonical = !canonical || !reqHost || isVercelPreviewHost(reqHost) || reqHost !== canonical;

  if (isNonCanonical) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  const disallow = Array.from(
    new Set(['/admin/', '/api/', '/thank-you/', '/service-expired', ...(input.extraDisallow ?? [])])
  );
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
    ],
    sitemap: `https://${canonical}/sitemap.xml`,
  };
}

export function buildHostAwareRobotsMetadata(input: {
  requestHost: string | null | undefined;
  canonicalHost: string | null;
}) {
  const reqHost = normalizeHost(input.requestHost);
  const canonical = resolveCanonicalFormalHost(input.canonicalHost);
  const isNonCanonical = !canonical || !reqHost || isVercelPreviewHost(reqHost) || reqHost !== canonical;

  if (isNonCanonical) {
    return {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    };
  }

  return {
    index: true,
    follow: true,
    'max-image-preview': 'large' as const,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large' as const,
    },
  };
}

/**
 * 在词边界安全截断 SEO 标题或描述，避免生成器/回退文案超过 65（Title）或 155（Description）字符上限。
 */
export function clampSeoText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const slice = clean.slice(0, maxLength + 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLength * 0.6) ? slice.slice(0, lastSpace) : clean.slice(0, maxLength);
  return cut.replace(/[,;:\-–—\s]+$/, '').trim();
}
