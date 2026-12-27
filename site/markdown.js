/**
 * Small markdown-it additions, so course pages read the same on GitHub and on the site:
 *  - heading ids (GitHub-style slugs)
 *  - "- [ ]" checkboxes
 *  - "> [!CAUTION]", "> [!WARNING]", "> [!NOTE]" callouts, shown as Hazard, Warning, Note
 */
const CALLOUTS = {
  CAUTION: ["hazard", "Hazard"],
  WARNING: ["warning", "Warning"],
  NOTE: ["note", "Note"],
};

function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

function plainText(inline) {
  return inline.children
    .filter((t) => t.type === "text" || t.type === "code_inline")
    .map((t) => t.content)
    .join("");
}

module.exports = function courseMarkdown(md) {
  md.core.ruler.push("heading_ids", (state) => {
    const seen = new Map();
    state.tokens.forEach((token, i) => {
      if (token.type !== "heading_open") return;
      const base = slugify(plainText(state.tokens[i + 1]));
      const count = seen.get(base) || 0;
      seen.set(base, count + 1);
      token.attrSet("id", count ? `${base}-${count}` : base);
    });
  });

  md.core.ruler.after("inline", "checkboxes", (state) => {
    const { tokens } = state;
    for (let i = 2; i < tokens.length; i++) {
      if (
        tokens[i].type !== "inline" ||
        tokens[i - 1].type !== "paragraph_open" ||
        tokens[i - 2].type !== "list_item_open"
      ) {
        continue;
      }
      const first = tokens[i].children[0];
      const match = first?.type === "text" && first.content.match(/^\[([ xX])\]\s+/);
      if (!match) continue;
      first.content = first.content.slice(match[0].length);
      const box = new state.Token("html_inline", "", 0);
      box.content = `<input type="checkbox"${match[1] === " " ? "" : " checked"}> `;
      tokens[i].children.unshift(box);
      tokens[i - 2].attrJoin("class", "check");
    }
  });

  md.core.ruler.after("inline", "callouts", (state) => {
    const { tokens } = state;
    for (let i = 0; i + 2 < tokens.length; i++) {
      if (tokens[i].type !== "blockquote_open" || tokens[i + 2].type !== "inline") continue;
      const children = tokens[i + 2].children;
      const match = children[0]?.content.match(/^\[!(CAUTION|WARNING|NOTE)\]$/);
      if (!match) continue;
      const [kind, label] = CALLOUTS[match[1]];
      tokens[i].attrJoin("class", `callout callout--${kind}`);
      const lead = new state.Token("html_inline", "", 0);
      lead.content = `<strong class="callout__label">${label}.</strong> `;
      // Replace the marker and the line break after it.
      children.splice(0, children[1]?.type === "softbreak" ? 2 : 1, lead);
    }
  });
};
