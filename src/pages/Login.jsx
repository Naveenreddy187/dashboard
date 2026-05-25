import { useState } from "react";

import {
  Eye,
  EyeOff,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import Input from "../components/auth/Input";
import Button from "../components/auth/Button";
import AuthCard from "../components/auth/AuthCard";
import FormWrapper from "../components/auth/FormWrapper";

import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    if (!email || !password) {
      setError("All fields required");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const success = login(
        email,
        password
      );

      if (success) {
        navigate("/dashboard");
      } else {
        setError(
          "Invalid email or password"
        );
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <FormWrapper>
      <AuthCard title="Login">
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <Input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            icon={
              showPassword ? (
                <EyeOff
                  size={20}
                  onClick={() =>
                    setShowPassword(false)
                  }
                />
              ) : (
                <Eye
                  size={20}
                  onClick={() =>
                    setShowPassword(true)
                  }
                />
              )
            }
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <Button
            onClick={handleLogin}
            loading={loading}
          >
            Login
          </Button>

          <div className="flex justify-between text-sm">
            <Link
              to="/signup"
              className="text-blue-600"
            >
              Signup
            </Link>

            <Link
              to="/forgot-password"
              className="text-blue-600"
            >
              Forgot Password
            </Link>
          </div>
        </div>
      </AuthCard>
    </FormWrapper>
  );
};

export default Login;