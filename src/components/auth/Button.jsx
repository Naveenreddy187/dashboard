const Button = ({
  children,
  onClick,
  loading,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;