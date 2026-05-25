import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Input from "../components/auth/Input";
import Button from "../components/auth/Button";
import AuthCard from "../components/auth/AuthCard";
import FormWrapper from "../components/auth/FormWrapper";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [loading, setLoading] =
    useState(false);

  const handleReset = () => {
    if (!email) {
      alert("Enter email");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      alert(
        "Password reset link simulated"
      );

      navigate("/");
    }, 1000);
  };

  return (
    <FormWrapper>
      <AuthCard title="Forgot Password">
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <Button
            onClick={handleReset}
            loading={loading}
          >
            Send Reset Link
          </Button>

          <Link
            to="/"
            className="text-blue-600 text-sm"
          >
            Back to Login
          </Link>
        </div>
      </AuthCard>
    </FormWrapper>
  );
};

export default ForgotPassword;