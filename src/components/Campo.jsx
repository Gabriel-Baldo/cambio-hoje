export function Campo({ id, rotulo, children }) {
  return (
    <div>
      <label htmlFor={id}>{rotulo}</label>
      {children}
    </div>
  );
}
