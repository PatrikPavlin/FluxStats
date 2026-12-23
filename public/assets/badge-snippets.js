export const markdownAlt = (value) => value.replace(/[\r\n]+/g, ' ').replace(/([\\\[\]])/g, '\\$1');
const htmlAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function webLink(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

export function badgeSnippets(url, label, link) {
  const href = webLink(link);
  const imageMarkdown = `![${markdownAlt(label)}](${url})`;
  const imageHtml = `<img src="${htmlAttr(url)}" alt="${htmlAttr(label)}" />`;
  return {
    markdown: href ? `[${imageMarkdown}](<${href}>)` : imageMarkdown,
    html: href ? `<a href="${htmlAttr(href)}">${imageHtml}</a>` : imageHtml,
  };
}

// The selected preset's editable link takes precedence over its catalogue link.
// Other gallery items retain their own catalogue links.
export function presetCopyLink(state, category, item, presetLinks) {
  if (state.link_badge !== 'true') return '';
  if (state.source === 'preset' && state.preset === category && state.preset_item === item)
    return state.link;
  return presetLinks[item] ?? '';
}
