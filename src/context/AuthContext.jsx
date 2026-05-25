import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) ||
      null
  );

  const signup = (email, password) => {
    const newUser = {
      email,
      password,
    };

    localStorage.setItem(
      "registeredUser",
      JSON.stringify(newUser)
    );
  };

  const login = (email, password) => {
    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (
      savedUser?.email === email &&
      savedUser?.password === password
    ) {
      setUser(savedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(savedUser)
      );

      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);

    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);