const Input = ({
  type,
  placeholder,
  value,
  onChange,
  icon,
}) => {
  return (
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <span className="absolute right-4 top-4">
        {icon}
      </span>
    </div>
  );
};

export default Input;