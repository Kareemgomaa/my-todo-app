// import { useFormik } from 'formik'
import React from 'react'
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'




export default function Register() {
  let navigate = useNavigate();
  const registerSchema = z.object({
    name: z.string().min(3, "at least 3 char"),
    email: z.string().email("invalid mail"),
    password: z.string().min(8, "at least 8 char"),
    confirmPassword: z.string()
  }).refine((data) => data.password === data.confirmPassword, {
    message: "The password does not match",
    path: ["confirmPassword"],
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  let onSubmit = async (data) => {
    try {
      const response = await axios.post("https://todo-nti.vercel.app/user/signup", data);
      console.log(response.data);
      navigate('/login')
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  // let valueForm = useFormik({
  //   initialValues: {
  //     name: '',
  //     email: '',
  //     password: '',
  //     confirmPassword: '',
  //   } ,
  //   onSubmit : function (values) {
  //     console.log(values)
  //   },

  //   validate: function(values){
  //     let error = {};
  //     if (values.name == ''){
  //       error.name = "Name Is Required"
  //     }
  //     if (values.email == ''){
  //       values.email = "Email is Not Valid"
  //     }
  //   }
  // })
  // console.log(valueForm.errors)

  return (
    <div>
      <div className="container ">
        <form onSubmit={handleSubmit(onSubmit)} className="  mb-6 mt-[-140px] bg-gray-300 py-6 px-6 rounded-2xl">
          <div className="relative z-0 w-full mb-5 group">
            <input type="text" {...register("name")} name="name" id="name" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
            <label htmlFor="name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Name</label>
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div className="relative z-0 w-full mb-5 group">
            <input type="email" {...register("email")} name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
            <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Email address</label>
            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div className="relative z-0 w-full mb-5 group">
            <input type="password" {...register("password")} name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
            <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Password</label>
            {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <div className="relative z-0 w-full mb-5 group">
            <input type="password" {...register("confirmPassword")} name="confirmPassword" id="confirmPassword" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
            <label htmlFor="confirmPassword" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Confirm password</label>
            {errors.confirmPassword && <p className="text-red-600 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`text-white cursor-pointer  bg-gray-700 box-border border border-transparent hover:bg-gray-600 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none flex items-center gap-2 transition-opacity
      ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isSubmitting && (
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              )}
              {isSubmitting ? "Loading " : "Submit"}
            </button>
          </div></form>

      </div>
    </div>
  )
}
