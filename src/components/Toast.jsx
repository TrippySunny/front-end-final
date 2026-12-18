import { useEffect } from "react";
import Icon from "./Icon.jsx";

export default function Toast({ message, onClose, timeout = 5000 }) {
  useEffect(() => {
    if (!message) {
      return undefined;
    }
    const timer = setTimeout(onClose, timeout);
    return () => clearTimeout(timer);
  }, [message, onClose, timeout]);

  if (!message) {
    return null;
  }

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="text-primary" style={{ marginTop: "0.1rem" }}>
        <Icon name="cart" size={18} />
      </span>
      <p style={{ margin: 0, fontSize: "0.88rem", flex: 1 }}>{message}</p>
      <button className="toast-close" type="button" onClick={onClose} aria-label="Закрыть">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
