import { useId } from 'react';

/** Переключатель из нескольких вариантов на нативных radio: работает с клавиатуры. */
export function SegmentedControl({ legend, options, value, onChange }) {
  const name = useId();

  return (
    <fieldset className="segmented">
      <legend>{legend}</legend>
      <div>
        {options.map(({ id, label }) => (
          <label key={id}>
            <input
              type="radio"
              name={name}
              value={id}
              checked={id === value}
              onChange={() => onChange(id)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
