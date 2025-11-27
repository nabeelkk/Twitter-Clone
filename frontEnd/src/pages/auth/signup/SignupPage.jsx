import { Link } from "react-router-dom";
import { useState } from "react";

import XSvg from "../../../components/svgs/X";

import { MdOutlineMail, MdPassword, MdDriveFileRenameOutline } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    fullName: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const isError = false
  return (
    
    <div className="max-w-screen-xl mx-auto flex h-screen px-6 lg:px-10">
      <div className="hidden lg:flex flex-1 items-center justify-center">
        <XSvg className="w-2/3 fill-white" />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center">
        
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col gap-4"
        >
          <h2 className="text-4xl font-bold mb-4">Create an account</h2>

          <label className="input input-bordered flex items-center gap-3">
            <MdOutlineMail size={20} />
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="grow"
              value={formData.email}
              onChange={handleInputChange}
            //   required
            />
          </label>

          <label className="input input-bordered flex items-center gap-3">
            <FaUser size={18} />
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="grow"
              value={formData.username}
              onChange={handleInputChange}
              required
            />
          </label>

          <label className="input input-bordered flex items-center gap-3">
            <MdDriveFileRenameOutline size={20} />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              className="grow"
              value={formData.fullName}
              onChange={handleInputChange}
              required
            />
          </label>

          <label className="input input-bordered flex items-center gap-3">
            <MdPassword size={20} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="grow"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </label>

          <button className="btn btn-primary w-full mt-2 rounded-full">Sign Up</button>
            {isError && <p className="text-red-500">something went wrong</p>}
          <p className="text-center mt-2 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
