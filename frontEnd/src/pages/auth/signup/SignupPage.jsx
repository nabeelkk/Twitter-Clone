import { Link } from "react-router-dom";
import { useState } from "react";

import XSvg from "../../../components/svgs/X";

import { MdOutlineMail, MdPassword, MdDriveFileRenameOutline } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    fullName: "",
    password: "",
  });

  const {mutate, isError, isPending, error} = useMutation({
    mutationFn: async (email, username, fullName, password) => {
      try {
        const res = await fetch('api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, username, fullName, password}),
      });

      const data = await res.json();
      if(data.error) throw new Error(data.error);
      return data;
     } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
        toast.success('Signup successful!');
    },
    onError: (error) => {
        toast.error(error.message);
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData,"form data")
    mutate(formData)
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

          <button className="btn btn-primary w-full mt-2 rounded-full">{
            isPending ? 'Loading...' : 'Sign Up'
            }</button>
            {isError && <p className="text-red-500">{error.message}</p>}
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
