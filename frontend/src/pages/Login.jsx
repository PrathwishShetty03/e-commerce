import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/");
    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={submitHandler}>
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={changeHandler}
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          onChange={changeHandler}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;