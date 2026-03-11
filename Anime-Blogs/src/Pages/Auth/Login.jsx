import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { SetUsers } from "../../services/authSlice";
import { useLoginUserMutation } from "../../services/apiSlice"; // Hook import karein

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [value, setValue] = useState({ email: "", password: "" });

  // RTK Query Mutation Hook
  const [loginUser, { isLoading, error }] = useLoginUserMutation();

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await loginUser(value).unwrap();

    // Ensure res.user exists before stringifying
    if (res.user) {
      localStorage.setItem("user", JSON.stringify(res.user));
    }
    if (res.token) {
      localStorage.setItem("token", res.token);
    }

    // Dispatch the actual object structure your reducer expects
    dispatch(SetUsers({ data: res }));
    navigate("/");
  } catch (err) {
    console.error("Login failed", err);
  }
};

  return (
    <div className="LoginCon">
      <div className="LoginPage">
        {/* ... Image section ... */}
        <form onSubmit={handleSubmit} className="loginInput">
          <h2 style={{ color: "red" }}>Log In</h2>
          {/* Error message dikhane ke liye */}
          {error && (
            <p style={{ color: "yellow" }}>
              {error.data?.message || "Invalid Credentials"}
            </p>
          )}

          <input
            onChange={handleChange}
            value={value.email}
            type="email"
            placeholder="Email"
            name="email"
            required
          />
          <input
            onChange={handleChange}
            value={value.password}
            type="password"
            placeholder="Password"
            name="password"
            required
          />

          <button type="submit" className="login" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <Link
            to={"/register"}
            style={{ display: "block", color: "red", marginTop: "10px" }}
          >
            Create new account
          </Link>
        </form>
      </div>
    </div>
  );
}
