import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
      await axios.post(
        "http://localhost:5000/api/users/register",
        formData
      );

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert("User Already Exists");
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={submitHandler}>
        <h1>Register</h1>

        <input
          type="text"
          placeholder="Name"
          name="name"
          onChange={changeHandler}
          required
        />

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

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;