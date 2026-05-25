const AuthCard = ({ title, children }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
      <h1 className="text-3xl font-bold text-center mb-6">
        {title}
      </h1>

      {children}
    </div>
  );
};

export default AuthCard;