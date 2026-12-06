export function Secao({ id, titulo, rotulo, children }) {
  return (
    <section id={id} aria-label={rotulo}>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
