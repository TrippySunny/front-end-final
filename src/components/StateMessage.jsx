export default function StateMessage({ title, text, children, tone = "default" }) {
  return (
    <div className="state-message">
      {tone === "error" && (
        <p className="text-danger" style={{ fontWeight: 700, margin: "0 0 0.5rem" }}>
          Что-то пошло не так
        </p>
      )}
      {title && <h2>{title}</h2>}
      {text && <p className="muted">{text}</p>}
      {children && <div className="cluster" style={{ justifyContent: "center", marginTop: "1rem" }}>{children}</div>}
    </div>
  );
}
