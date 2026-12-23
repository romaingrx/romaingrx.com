import { toString as utilToString } from 'mdast-util-to-string';
import getReadingTime from 'reading-time';

const containsMath = (node) =>
  node.type === 'math' ||
  node.type === 'inlineMath' ||
  (node.children?.some(containsMath) ?? false);

/** Expose an entry's reading time and whether it needs the KaTeX stylesheet. */
export function remarkEntryStats() {
  return (tree, { data }) => {
    // Skip MDX import/export blocks: they are code, not reading material.
    const prose = { ...tree, children: tree.children.filter((node) => node.type !== 'mdxjsEsm') };
    data.astro.frontmatter.minutesRead = getReadingTime(utilToString(prose)).text;
    data.astro.frontmatter.hasMath = containsMath(tree);
  };
}
