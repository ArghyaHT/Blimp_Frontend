export const DEFAULT_EDITOR_CONTENT = `
      <h2 style="text-align:center;">Welcome to the blimp editor 👋</h2>

      <p>
        Type anything you want and style it however you like ✨.
        You can format your text using the toolbar above.
      </p>

      <p>
        Try using <strong>Bold</strong>, <em>Italic</em>, <u>Underline</u>, or
        <s>Strikethrough</s>.
        You can also change <span style="text-align:center; display:block;"><strong>alignment</strong></span>.
      </p>

      <h3>Features you can use:</h3>
      <ul>
        <li>Bold, Italic, Underline, Strike</li>
        <li>Left / Center / Right / Justify alignment</li>
        <li>Bullet and Numbered Lists</li>
        <li>Quotes</li>
      </ul>

      <p>Here's a quick example list:</p>
      <ul>
        <li>First bullet item</li>
        <li>Second bullet item</li>
      </ul>

      <blockquote>
        “Writing is the painting of the voice.” — Voltaire
      </blockquote>

      <p>
        Start editing this text to begin!
      </p>
    `;

export function isDefaultEditorContent(html = "") {
  const plain = String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain) return false;
  return (
    plain.includes("Welcome to the blimp editor") &&
    plain.includes("Start editing this text to begin!")
  );
}
