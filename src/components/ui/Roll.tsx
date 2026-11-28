/** Texto que "rola" para cima no hover do link/botão pai. */
export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll" aria-hidden="true">
      <span data-text={text}>{text}</span>
    </span>
  );
}
