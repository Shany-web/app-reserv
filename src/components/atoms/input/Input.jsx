import "./Input.css";

const Input = ({
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  variant = "default",
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      className={`input input--${variant}`}
    />
  );
};

export default Input;
