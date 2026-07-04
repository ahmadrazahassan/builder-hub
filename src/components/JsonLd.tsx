/**
 * Renders a JSON-LD <script>. The `<` escaping prevents any string in the data
 * from breaking out of the script context.
 */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
