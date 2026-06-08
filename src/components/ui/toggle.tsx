interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  id?: string;
}

export function Toggle({ checked, onChange, id }: ToggleProps) {
  return (
    <button
      role="switch"
      id={id}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="toggle-track"
    >
      <span
        className="toggle-thumb"
        data-checked={checked ? "true" : "false"}
      />
    </button>
  );
}