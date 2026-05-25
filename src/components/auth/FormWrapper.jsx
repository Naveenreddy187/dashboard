const FormWrapper = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100 px-4">
      {children}
    </div>
  );
};

export default FormWrapper;