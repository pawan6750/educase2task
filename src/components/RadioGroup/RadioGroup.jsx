import './RadioGroup.css';

function RadioGroup({ label, name, options, value, onChange, required = false }) {
  return (
    <div className="radio-group">
      <span className="radio-group__label">
        {label}
        {required && <span className="radio-group__required">*</span>}
      </span>
      <div className="radio-group__options">
        {options.map((option) => (
          <label key={option} className="radio-group__option">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span className="radio-group__circle">
              <span className="radio-group__dot" />
            </span>
            <span className="radio-group__text">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default RadioGroup;
