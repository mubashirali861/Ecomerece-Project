import "./SignupPage.css";
import user from "../../assets/user.webp";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { getUser, signup } from "../../Services/userService";
import { Navigate } from "react-router-dom";
let schema = z
  .object({
    name: z
      .string()
      .min(3, { message: "Name should be at least 3 characters" }),
    email: z.string().email({ message: "please enter valid email" }).min(3),
    password: z
      .string()
      .min(8, { message: "password should be at least 8 character" }),
    confirmpassword: z.string(),
    address: z
      .string()
      .min(15, { message: "Address must be at least 15 characters" }),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Confirm password does not match password.",
    path: ["confirmpassword"],
  });
const SignupPage = () => {
  let [profilepic, setProfilepic] = useState(null);
  let [formError, setFormError] = useState("");
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });
  let onSubmit = async (formData) => {
    try {
      await signup(formData, profilepic);
      window.location = "/";
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setFormError(err.response.data.message);
      }
    }
  };

  if (getUser()) {
    return <Navigate to="/" />;
  }

  return (
    <section className="align_center form_page">
      <form
        className="authentication_form signup_form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2>SignUp Form</h2>

        <div className="image_input_section">
          <div className="image_preview">
            <img
              src={profilepic ? URL.createObjectURL(profilepic) : user}
              id="file-ip-1-preview"
            />
          </div>
          <label htmlFor="file-ip-1" className="image_label">
            Upload Image
          </label>
          <input
            type="file"
            onChange={(e) => setProfilepic(e.target.files[0])}
            id="file-ip-1"
            className="image_input"
          />
        </div>

        {/* Form Inputs */}
        <div className="form_inputs signup_form_input">
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              className="form_text_input"
              {...register("name")}
              type="text"
              placeholder="Enter your name"
            />
            {errors.name && (
              <em className="forms_error">{errors.name.message}</em>
            )}
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="form_text_input"
              type="email"
              {...register("email")}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <em className="forms_error">{errors.email.message}</em>
            )}
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              {...register("password")}
              className="form_text_input"
              type="password"
              placeholder="Enter your password"
            />
            {errors.password && (
              <em className="forms_error">{errors.password.message}</em>
            )}
          </div>

          <div>
            <label htmlFor="cpassword">Confirm Password</label>
            <input
              id="cpassword"
              className="form_text_input"
              type="password"
              placeholder="Enter confirm password"
              {...register("confirmpassword")}
            />
            {errors.confirmpassword && (
              <em className="forms_error">{errors.confirmpassword.message}</em>
            )}
          </div>

          <div className="signup_textares_section">
            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              {...register("address")}
              className="input_textarea"
              placeholder="Enter delivery address"
            />
            {errors.address && (
              <em className="forms_error">{errors.address.message}</em>
            )}
          </div>
        </div>
        {formError && <em className="form_error">{formError}</em>}

        <button className="search_button form_submit" type="submit">
          Submit
        </button>
      </form>
    </section>
  );
};

export default SignupPage;

// name - Name should be at least 3 characters.
// email - Please enter valid email
// password - Password must be at least 8 characters.
// confirmPassword - Confirm Password does not match Password
// deliveryAddress - Address must be at least 15 characters.
