import React, { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {toast} from "react-hot-toast";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
const Signup = () => {
  const {axios, navigate } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const onChangeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // Sends signup data to the backend API. (API CALLING login and signup)
        const {data}= await axios.post("/api/user/signup", formData); 
        console.log("data",data);
        if(data.success){
          navigate("/login");
          toast.success(data.message);
        }else{
          toast.error(data.message); // Displays error message if signup fails.
        }
    }catch (error) {
      toast.error(error.response.data.message); // Displays error message if API call fails.
    }
  };

  return (
    <div>
      <form
        onSubmit={submitHandler}
        className="sm:w-[350px] w-full mx-auto mt-36 text-center border border-gray-300/60 rounded-2xl px-8 bg-white"
      >
        <h1 className="text-heading text-3xl mt-10 font-medium">Signup</h1>

        <p className="text-paragraph text-sm mt-2">
          Please sign up to continue
        </p>

        {/* Name Input */}
        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <User className="w-4 h-4" />

          <input
            type="text"
            name="name"
            placeholder="Username"
            className="border-none outline-none ring-0 w-full"
            value={formData.name}
            onChange={onChangeHandler}
            required
          />
        </div>

        {/* Email Input */}
        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Mail className="w-4 h-4" />

          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="border-none outline-none ring-0 w-full"
            value={formData.email}
            onChange={onChangeHandler}
            required
          />
          {/* role input */}
        </div>
        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <select
             className="border-none outline-none ring-0 w-full"
            name="role"
            onChange={onChangeHandler}
            formdata={formData.role}
            required
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="owner">Owner</option>
          </select>
        </div>

        {/* Password Input */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Lock className="w-4 h-4" />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border-none outline-none ring-0 w-full"
            value={formData.password}
            onChange={onChangeHandler}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-full text-white bg-primary hover:opacity-90 transition-opacity cursor-pointer mt-3"
        >
          Signup
        </button>

        <p className="text-gray-500 text-sm mt-3 mb-11">
          Already have an account?{" "}
          <Link to="/login" className="text-primary">
            Login Here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
