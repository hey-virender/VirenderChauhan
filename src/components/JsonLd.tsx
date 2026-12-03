// Renders JSON-LD structured data safely.
// JSON.stringify alone does not escape "<", so a value containing "</script>"
// could close the tag early and inject HTML. Escaping <, > and & as unicode
// keeps the JSON valid for Google and harmless to the browser.
const escapeJson = (data: unknown) =>
  JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

export const JsonLd = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeJson(data) }} />
);

export default JsonLd;
