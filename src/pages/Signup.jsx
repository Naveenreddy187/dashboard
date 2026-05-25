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

const Signup = () => {
  const navigate = useNavigate();

  const { signup } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const handleSignup = () => {
    setError("");

    if (!email || !password) {
      setError("All fields required");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must be 6 characters"
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      signup(email, password);

      setLoading(false);

      alert("Signup Successful");

      navigate("/");
    }, 1000);
  };

  return (
    <FormWrapper>
      <AuthCard title="Signup">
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
            onClick={handleSignup}
            loading={loading}
          >
            Signup
          </Button>

          <p className="text-center text-sm">
            Already have account?
            <Link
              to="/"
              className="text-blue-600 ml-2"
            >
              Login
            </Link>
          </p>
        </div>
      </AuthCard>
    </FormWrapper>
  );
};

export default Signup;