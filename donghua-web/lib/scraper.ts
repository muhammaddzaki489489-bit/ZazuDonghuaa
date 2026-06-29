import axios from 'axios';
import * as cheerio from 'cheerio';
import https from 'https';

const BASE_URL = 'https://donghub.vip';

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.104 Mobile Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.2903.70',
];

let uaIndex = 0;

function randomDelay(min = 800, max = 2500) {
  return new Promise(r => setTimeout(r, Math.floor(Math.random() * (max - min + 1)) + min));
}

function randomIp() {
  return `${Math.floor(Math.random()*254)+1}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*254)+1}`;
}

function getHeaders(ref?: string) {
  const ua = USER_AGENTS[uaIndex % USER_AGENTS.length];
  uaIndex++;
  const fakeIp = randomIp();
  const isMobile = ua.includes('Mobile') || ua.includes('iPhone') || ua.includes('Android');
  const platform = ua.includes('Windows') ? 'Windows' : ua.includes('Mac') ? 'macOS' : 'Linux';
  const browser = ua.includes('Firefox') ? 'Firefox' : ua.includes('Edg') ? 'Edge' : 'Chrome';
  return {
    'User-Agent': ua,
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept-Encoding': 'gzip, deflate, br',
    'Referer': ref || `${BASE_URL}/`,
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'DNT': '1',
    'Sec-Ch-Ua': browser === 'Chrome'
      ? '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"'
      : '"Firefox";v="133", "Not_A Brand";v="24"',
    'Sec-Ch-Ua-Mobile': isMobile ? '?1' : '?0',
    'Sec-Ch-Ua-Platform': `"${platform}"`,
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'same-origin',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1',
    'Connection': 'keep-alive',
    'X-Forwarded-For': fakeIp,
    'Client-IP': fakeIp,
    'X-Real-IP': fakeIp,
  };
}

const httpsAgent = new https.Agent({ rejectUnauthorized: false, keepAlive: true });

async function fetchHtml(url: string, retries = 5): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      await randomDelay(800, 2000);
      const res = await axios({
        url,
        method: 'GET',
        headers: getHeaders(url),
        timeout: 60000,
        httpsAgent,
        maxRedirects: 5,
        decompress: true,
        validateStatus: (s) => s >= 200 && s < 400,
      });
      const html = res.data as string;
      if (html && html.length > 500 && !html.includes('403 Forbidden')) return html;
      if (i < retries - 1) await randomDelay(3000, 6000);
    } catch (e: any) {
      if (i < retries - 1) await randomDelay(3000, 6000);
      else throw new Error(`Gagal fetch: ${url}`);
    }
  }
  throw new Error(`Gagal fetch setelah ${retries} retry`);
}

function parsePagination($: cheerio.CheerioAPI) {
  let current = 1;
  let hasNext = false;
  let nextUrl: string | null = null;

  const currentEl = $('.hpage .current, .page-numbers.current').first();
  if (currentEl.length) {
    const t = currentEl.text().trim();
    if (/^\d+$/.test(t)) current = parseInt(t);
  }
  const nextEl = $('.hpage .r, .pagination .next, .page-numbers.next').first();
  if (nextEl.length) {
    const href = nextEl.attr('href');
    if (href) {
      hasNext = true;
      nextUrl = href.startsWith('http') ? href : BASE_URL + href;
    }
  }
  return { current, hasNext, nextUrl };
}

export interface DonghuaItem {
  title: string;
  slug: string;
  poster: string | null;
  type: string | null;
  status: string | null;
  episode: string | null;
}

function parseCard($: cheerio.CheerioAPI, el: cheerio.Element): DonghuaItem | null {
  const $el = $(el);
  const link = $el.find('a').first().attr('href') || '';
  const title = $el.find('.tt h2, .jdlflm, .eggtitle, .tt').first().text().trim();
  const poster = $el.find('img').attr('data-src') || $el.find('img').attr('src') || null;
  const type = $el.find('.typez, .eggtype').first().text().trim() || null;
  const status = $el.find('.status, .bt .epx').first().text().trim() || null;
  const episode = $el.find('.eggepisode, .bt .epx').first().text().trim() || null;
  if (!link || !title) return null;
  const fullUrl = link.startsWith('http') ? link : BASE_URL + link;
  const slug = fullUrl.replace(BASE_URL + '/', '').replace(/\/$/, '');
  return { title, slug, poster, type, status, episode };
}

function extractBase64Streams(html: string): { server: string; url: string }[] {
  const streams: { server: string; url: string }[] = [];
  const pattern = /[A-Za-z0-9+/]{50,}={0,2}/g;
  const matches = html.match(pattern);
  if (matches) {
    for (const match of matches) {
      try {
        const decoded = Buffer.from(match, 'base64').toString('utf-8');
        if (decoded.includes('ok.ru') || decoded.includes('dailymotion')) {
          const srcMatch = decoded.match(/src=["']([^"']+)["']/);
          if (srcMatch) {
            const url = srcMatch[1].startsWith('//') ? 'https:' + srcMatch[1] : srcMatch[1];
            if (!streams.find(s => s.url === url)) {
              streams.push({ server: decoded.includes('ok.ru') ? 'OKRU' : 'Dailymotion', url });
            }
          }
        }
      } catch { /* skip */ }
    }
  }
  return streams;
}

// ─── Public API ────────────────────────────────────────────────────────────────

export async function getHome(page = 1) {
  const url = page === 1 ? `${BASE_URL}/` : `${BASE_URL}/page/${page}/`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: DonghuaItem[] = [];
  $('.listupd.normal .bs.styleegg, .listupd .bs').each((_, el) => {
    const card = parseCard($, el);
    if (card) items.push(card);
  });
  const { current, hasNext } = parsePagination($);
  return { items, currentPage: current, hasNext };
}

export async function getOngoing(page = 1) {
  const url = page === 1
    ? `${BASE_URL}/anime/?status=ongoing&order=update`
    : `${BASE_URL}/anime/?page=${page}&status=ongoing&order=update`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: DonghuaItem[] = [];
  $('.listupd .bs').each((_, el) => {
    const card = parseCard($, el);
    if (card) items.push(card);
  });
  const { current, hasNext } = parsePagination($);
  return { items, currentPage: current, hasNext };
}

export async function getCompleted(page = 1) {
  const url = page === 1
    ? `${BASE_URL}/anime/?status=completed&order=update`
    : `${BASE_URL}/anime/?page=${page}&status=completed&order=update`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: DonghuaItem[] = [];
  $('.listupd .bs').each((_, el) => {
    const card = parseCard($, el);
    if (card) items.push(card);
  });
  const { current, hasNext } = parsePagination($);
  return { items, currentPage: current, hasNext };
}

export async function getSearch(query: string, page = 1) {
  const url = `${BASE_URL}/?s=${encodeURIComponent(query)}${page > 1 ? `&page=${page}` : ''}`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: DonghuaItem[] = [];
  $('.listupd .bs').each((_, el) => {
    const card = parseCard($, el);
    if (card) items.push(card);
  });
  const { current, hasNext } = parsePagination($);
  return { items, query, currentPage: current, hasNext };
}

export async function getGenre(slug: string, page = 1) {
  const url = page === 1
    ? `${BASE_URL}/genres/${slug}/`
    : `${BASE_URL}/genres/${slug}/page/${page}/`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: DonghuaItem[] = [];
  $('.listupd .bs').each((_, el) => {
    const card = parseCard($, el);
    if (card) items.push(card);
  });
  const { current, hasNext } = parsePagination($);
  return { items, slug, currentPage: current, hasNext };
}

export async function getSchedule() {
  const url = `${BASE_URL}/schedule/`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
  const schedule: Record<string, { title: string; slug: string; episode: string; sub: string; poster: string | null }[]> = {};
  for (const day of days) {
    const dayItems: typeof schedule[string] = [];
    $(`.schedulepage.sch_${day} .listupd .bs`).each((_, el) => {
      const $el = $(el);
      const link = $el.find('.bsx a').attr('href') || $el.find('a').first().attr('href') || '';
      const title = $el.find('.tt').text().trim();
      const episode = $el.find('.bt .epx').text().trim();
      const sub = $el.find('.bt .sb').text().trim();
      const poster = $el.find('img').attr('data-src') || $el.find('img').attr('src') || null;
      if (link && title) {
        const fullUrl = link.startsWith('http') ? link : BASE_URL + link;
        const slug = fullUrl.replace(BASE_URL + '/', '').replace(/\/$/, '');
        dayItems.push({ title, slug, episode, sub, poster });
      }
    });
    if (dayItems.length) schedule[day] = dayItems;
  }
  return { schedule };
}

export async function getDetail(slug: string) {
  const url = `${BASE_URL}/${slug}/`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);

  const title = $('.infox .infolimit h2').text().trim() || $('h1.entry-title').text().trim() || 'Unknown';
  const poster = $('.thumb img').attr('data-src') || $('.thumb img').attr('src') || null;
  const rating = $('.rating strong').text().trim().replace('Rating ', '') || null;
  const synopsis = $('.sinopc p').text().trim() || $('.desc').text().trim() || null;

  const genres: { name: string; slug: string }[] = [];
  $('.genxed a').each((_, el) => {
    const name = $(el).text().trim();
    const href = $(el).attr('href') || '';
    const gSlug = href.replace(`${BASE_URL}/genres/`, '').replace(/\//g, '');
    if (name) genres.push({ name, slug: gSlug });
  });

  const info: Record<string, string> = {};
  $('.infox .spe span').each((_, el) => {
    const text = $(el).text().trim();
    const parts = text.split(':');
    if (parts.length > 1) {
      const key = parts[0].trim().toLowerCase();
      const val = parts.slice(1).join(':').trim();
      if (key && val) info[key] = val;
    }
  });

  const episodes: { number: string; title: string; slug: string; date: string | null }[] = [];
  $('.episodelist ul li, .bxcl .eplister ul li').each((_, el) => {
    const $el = $(el);
    const link = $el.find('a').attr('href') || '';
    const rawTitle = $el.find('a .epl-title').text().trim() || $el.find('a').text().trim();
    const date = $el.find('.epl-date, .zeebr').text().trim() || null;
    if (link && rawTitle) {
      const fullUrl = link.startsWith('http') ? link : BASE_URL + link;
      const epSlug = fullUrl.replace(BASE_URL + '/', '').replace(/\/$/, '');
      const match = link.match(/episode-(\d+)/);
      episodes.push({
        number: match ? match[1] : '?',
        title: rawTitle.replace(/\s+/g, ' ').trim(),
        slug: epSlug,
        date,
      });
    }
  });

  return {
    slug,
    title,
    poster,
    rating,
    synopsis,
    genres,
    status: info['status'] || null,
    studio: info['studio'] || null,
    released: info['released'] || info['tayang'] || null,
    duration: info['duration'] || info['durasi'] || null,
    type: info['type'] || info['tipe'] || null,
    totalEps: info['episode'] || info['total episode'] || null,
    episodes: episodes.sort((a, b) => parseInt(a.number) - parseInt(b.number)),
  };
}

export async function getEpisode(slug: string) {
  const url = `${BASE_URL}/${slug}/`;
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);

  const title = $('.entry-title').text().trim() || $('h1').first().text().trim() || null;
  const animeSlug = slug.replace(/-episode-\d+.*$/, '');
  const epMatch = slug.match(/episode-(\d+)/);
  const epNum = epMatch ? parseInt(epMatch[1]) : null;

  // Streams dari mirror select
  const streams: { server: string; url: string }[] = [];
  $('.mirrorstream select.mirror option').each((_, el) => {
    const value = $(el).val() as string;
    if (value && value.length > 10) {
      try {
        const decoded = Buffer.from(value, 'base64').toString('utf-8');
        const srcMatch = decoded.match(/src=["']([^"']+)["']/);
        if (srcMatch) {
          const streamUrl = srcMatch[1].startsWith('//') ? 'https:' + srcMatch[1] : srcMatch[1];
          streams.push({ server: $(el).text().trim(), url: streamUrl });
        }
      } catch { /* skip */ }
    }
  });

  // Fallback base64 streams
  for (const s of extractBase64Streams(html)) {
    if (!streams.find(x => x.url === s.url)) streams.push(s);
  }

  // Ambil iframeUrl dari stream pertama
  const iframeUrl = streams.length > 0 ? streams[0].url : null;

  // Navigation
  const prevHref = $('.naveps .nvs:first-child a').attr('href') || null;
  const nextHref = $('.naveps .nvs:last-child a').attr('href') || null;

  const toSlug = (href: string | null) => {
    if (!href) return null;
    const full = href.startsWith('http') ? href : BASE_URL + href;
    return full.replace(BASE_URL + '/', '').replace(/\/$/, '');
  };

  const prevEpisode = toSlug(prevHref) || (epNum && epNum > 1 ? `${animeSlug}-episode-${epNum - 1}` : null);
  const nextEpisode = toSlug(nextHref);

  // Episode list dari detail page
  let episodeList: { title: string; slug: string; info: string }[] = [];
  try {
    const detailHtml = await fetchHtml(`${BASE_URL}/${animeSlug}/`);
    const $d = cheerio.load(detailHtml);
    $d('.episodelist ul li, .bxcl .eplister ul li').each((_, el) => {
      const a = $d(el).find('a');
      const href = a.attr('href') || '';
      const epTitle = a.text().trim();
      const date = $d(el).find('.epl-date, .zeebr').text().trim();
      if (href) {
        const full = href.startsWith('http') ? href : BASE_URL + href;
        const epSlug = full.replace(BASE_URL + '/', '').replace(/\/$/, '');
        episodeList.push({ title: epTitle, slug: epSlug, info: date });
      }
    });
    episodeList = episodeList.sort((a, b) => {
      const na = parseInt(a.slug.match(/episode-(\d+)/)?.[1] || '0');
      const nb = parseInt(b.slug.match(/episode-(\d+)/)?.[1] || '0');
      return na - nb;
    });
  } catch { /* skip */ }

  return {
    title,
    iframeUrl,
    streams,
    prevEpisode,
    nextEpisode,
    allEpisodesSlug: animeSlug,
    episodeList,
  };
}
