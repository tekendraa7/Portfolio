/** Fixed, slowly drifting light behind the glass. Purely decorative. */
export function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__light aurora__light--a" />
      <div className="aurora__light aurora__light--b" />
      <div className="aurora__light aurora__light--c" />
      <div className="aurora__grain" />
    </div>
  );
}
