import React, { useState } from "react";
import ApiService from "../services/ApiService";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {

const navigate = useNavigate();

const [formData, setFormData] = useState({
email: "",
token: "",
newPassword: "",
confirmPassword: ""
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});
};

const generateToken = async () => {
  try {

    const response =
      await ApiService.forgotPassword(
        formData.email
      );

    alert(
      "Your Reset Token is: " +
      response.data
    );

  } catch (error) {

    console.error(error);

    alert(
      "Failed to generate token"
    );
  }
};

const handleSubmit = async (e) => {


e.preventDefault();

if (
  formData.newPassword !==
  formData.confirmPassword
) {
  alert(
    "Passwords do not match"
  );
  return;
}

try {

  await ApiService.resetPassword(
    formData.email,
    formData.token,
    formData.newPassword
  );

  alert(
    "Password reset successful"
  );

  navigate("/login");

} catch (error) {

  console.error(error);

  alert(
    "Invalid token or user"
  );
}


};

return ( <div className="login-container">


  <h1>Reset Password</h1>

  <form onSubmit={handleSubmit}>

    <label>Email</label>
    <br /><br />

    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      placeholder="Enter email"
      required
    />

    <br /><br />

    <button
      type="button"
      className="button"
      onClick={generateToken}
    >
      Generate Token
    </button>

    <br /><br />

    <label>Reset Token</label>
    <br /><br />

    <input
      type="text"
      name="token"
      value={formData.token}
      onChange={handleChange}
      placeholder="Enter token"
      required
    />

    <br /><br />

    <label>New Password</label>
    <br /><br />

    <input
      type="password"
      name="newPassword"
      value={formData.newPassword}
      onChange={handleChange}
      placeholder="Enter new password"
      required
    />

    <br /><br />

    <label>Confirm Password</label>
    <br /><br />

    <input
      type="password"
      name="confirmPassword"
      value={formData.confirmPassword}
      onChange={handleChange}
      placeholder="Confirm password"
      required
    />

    <br /><br />

    <button
      type="submit"
      className="button"
    >
      Reset Password
    </button>

  </form>

</div>


);
};

export default ResetPassword;
