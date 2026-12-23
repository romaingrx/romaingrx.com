import path from 'node:path';
import rehypeCitation from 'rehype-citation';

/**
 * rehype-citation wrapper with automatic References heading generation.
 *
 * Features:
 * - Resolves bibliography paths relative to markdown file
 * - Automatically adds "References" heading when bibliography is present
 */
export const rehypeCitationRelative =
  (options = {}) =>
  async (tree, file) => {
    const filePath = file.history[file.history.length - 1];
    const fileDirectory = path.dirname(filePath);
    const frontmatter = file.data.astro?.frontmatter || {};

    // Skip if no bibliography is specified
    if (!frontmatter.bibliography) {
      return;
    }

    // Add References heading to the tree before processing citations
    addReferencesHeading(tree);

    const cslStyle = frontmatter.csl || options.csl || 'apa';

    // Configure rehype-citation
    const config = {
      path: fileDirectory,
      linkCitations: true,
      csl: cslStyle,
      showTooltips: true,
      tooltipAttribute: 'title',
      inlineBibClass: [], // Disable inline bibliography
      ...options,
    };

    await rehypeCitation(config)(tree, file);
  };

/**
 * Adds a "References" heading to the end of the document tree
 */
function addReferencesHeading(tree) {
  const referencesHeading = {
    type: 'element',
    tagName: 'h2',
    properties: {
      id: 'references',
      className: ['references-heading'],
    },
    children: [
      {
        type: 'text',
        value: 'References',
      },
    ],
  };

  tree.children.push(referencesHeading);
}
