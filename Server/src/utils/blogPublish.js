const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '0595cdf30114699ca8b6e3fc3a09ac6c';
const INDEXNOW_HOST = 'mailstora.com';

function siteUrl() {
  return (process.env.FRONTEND_URL || 'https://mailstora.com').replace(/\/$/, '');
}

function postUrl(slug) {
  return `https://${INDEXNOW_HOST}/blog/${slug}/`;
}

function pingIndexNow(urls) {
  const urlList = [...new Set((urls || []).filter(Boolean))];
  if (!urlList.length) return;
  const body = JSON.stringify({
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,
    urlList: urlList.slice(0, 10000),
  });
  fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body,
  }).catch((err) => {
    console.error('IndexNow ping failed:', err.message);
  });
}

function revalidateBlog(paths) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return;
  const target = `${siteUrl()}/api/revalidate/`;
  fetch(target, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-revalidate-secret': secret,
    },
    body: JSON.stringify({ paths: paths || [] }),
  }).catch((err) => {
    console.error('Blog revalidate failed:', err.message);
  });
}

function blogPathsFor(slug) {
  const paths = ['/blog/', '/sitemap.xml', '/rss.xml', '/llms.txt', '/llms-full.txt'];
  if (slug) paths.push(`/blog/${slug}/`);
  return paths;
}

/** Fire-and-forget IndexNow + on-demand ISR after a post is published or updated. */
function notifyPublishedPost(post, previousSlug) {
  if (!post || post.status !== 'published' || !post.slug) return;
  const urls = [postUrl(post.slug), `https://${INDEXNOW_HOST}/blog/`, `https://${INDEXNOW_HOST}/sitemap.xml`, `https://${INDEXNOW_HOST}/rss.xml`];
  if (previousSlug && previousSlug !== post.slug) urls.push(postUrl(previousSlug));
  pingIndexNow(urls);
  const paths = blogPathsFor(post.slug);
  if (previousSlug && previousSlug !== post.slug) paths.push(`/blog/${previousSlug}/`);
  revalidateBlog(paths);
}

module.exports = { pingIndexNow, revalidateBlog, notifyPublishedPost, blogPathsFor, postUrl };
