import './InputField.css';

function InputField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
}) {
  return (
    <div className="input-field">
      <div className="input-field__wrapper">
        <label className="input-field__label" htmlFor={name}>
          {label}
          {required && <span className="input-field__required">*</span>}
        </label>
        <input
          id={name}
          className="input-field__input"
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export default InputField;
