export default function FormField({ label, name, error, hint, required, children }) {
  const errorId = error ? `${name}-error` : undefined;
  const hintId = hint ? `${name}-hint` : undefined;

  return (
    <div className="field">
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      {children({ id: name, "aria-invalid": Boolean(error), "aria-describedby": errorId || hintId })}
      {hint && !error && (
        <span className="field-hint" id={hintId}>
          {hint}
        </span>
      )}
      {error && (
        <span className="field-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
