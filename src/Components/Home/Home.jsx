import React, { useState, useEffect, useContext } from 'react'
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from 'axios';
import Swal from 'sweetalert2';
import { UserContext } from '../context/Context.jsx';

const taskSchema = z.object({
  title: z.string().min(3, "at least 3 char"),
  description: z.string().min(5, "at least 5 char"),
});



export default function Home() {
  let { token } = useContext(UserContext);
  const [tasks, setTasks] = useState([]);


  const [taskNeed, UpdateTaskNeed] = useState(null);

  const getTasks = async () => {
    try {
      const response = await axios.get("https://todo-nti.vercel.app/todo/get-all", {
        headers: { token }
      });
      setTasks(response.data.todos);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTasks();

  }, []);


  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: zodResolver(taskSchema) });



  const {
    register: registerUpdate,
    handleSubmit: handleSubmitUpdate,
    formState: { errors: errorsUpdate, isSubmitting: isSubmittingUpdate },
    reset: resetUpdate,
  } = useForm({ resolver: zodResolver(taskSchema) });





  const onSubmit = async (data) => {
    try {
      await axios.post("https://todo-nti.vercel.app/todo/create", data, {
        headers: { token }
      });
      getTasks();
      reset();
    } catch (error) {
      console.log(error);
    }
  };


  // Swal.fire({
  //   title: "Are you sure?",
  //   text: "You won't be able to revert this!",
  //   icon: "warning",
  //   showCancelButton: true,
  //   confirmButtonColor: "#3085d6",
  //   cancelButtonColor: "#d33",
  //   confirmButtonText: "Yes, delete it!"
  // }).then((result) => {
  //   if (result.isConfirmed) {
  //     Swal.fire({
  //       title: "Deleted!",
  //       text: "Your file has been deleted.",
  //       icon: "success"
  //     });
  //   }
  // });



  const deleteTask = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {

        await axios.delete(`https://todo-nti.vercel.app/todo/delete-todo/${id}`, {
          headers: { token }
        });
        getTasks();
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });

      }
    });
  };


  const openUpdateModal = (task) => {
    UpdateTaskNeed(task);
    resetUpdate({ title: task.title, description: task.description });
  };


  const onUpdate = async (data) => {
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.patch(
          `https://todo-nti.vercel.app/todo/update-todo/${taskNeed._id}`,
          data,
          { headers: { token } }
        );
        await getTasks();
        UpdateTaskNeed(null);
        Swal.fire("Saved!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
        UpdateTaskNeed(null);
      }
    });
  };

  return (
    <div>
      <div className="container">

        <form onSubmit={handleSubmit(onSubmit)} className="mb-6 mt-[-140px] bg-gray-300 py-6 px-6 rounded-2xl shadow-lg shadow-gray-500">
          <div className="relative z-0 w-full mb-5 group">
            <input type="text" {...register("title")} id="title"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer "
              placeholder=" " />
            <label htmlFor="title" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Title</label>
            {errors.title && <p className="text-red-600 text-xs mt-1">{errors.title.message}</p>}
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <textarea {...register("description")} id="description" rows={4}
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer resize-none"
              placeholder=" " />
            <label htmlFor="description" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Description</label>
            {errors.description && <p className="text-red-600 text-xs mt-1">{errors.description.message}</p>}
          </div>

          <div className="flex justify-center">
            <button type="submit" disabled={isSubmitting}
              className={`text-white cursor-pointer bg-gray-700 hover:bg-gray-600 flex items-center gap-2 box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none transition-opacity ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}>
              {isSubmitting && (
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              )}
              {isSubmitting ? "in progress" : "Add new"}
            </button>
          </div>
        </form>



        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {tasks.map((task) => (
            <div key={task._id} className="bg-gray-300 py-4 px-5 rounded-2xl flex flex-col gap-3 shadow-lg shadow-gray-600 ">
              <h3 className="text-heading font-semibold text-lg">{task.title}</h3>
              <p className="text-body text-sm flex-1">{task.description}</p>
              <div className="flex gap-2 mt-2">
                <button onClick={() => deleteTask(task._id)}
                  className="flex-1 text-white bg-red-500 hover:bg-red-600 font-medium rounded-base text-sm px-4 py-2 cursor-pointer">
                  Delete
                </button>
                <button onClick={() => openUpdateModal(task)}
                  className="flex-1 text-white bg-warning hover:bg-fg-warning-subtle font-medium rounded-base text-sm px-4 py-2 cursor-pointer">
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>

        {taskNeed && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-300 py-6 px-6 rounded-2xl w-full max-w-md mx-4">
              <h2 className="text-heading font-semibold text-lg mb-4">Editing</h2>

              <form onSubmit={handleSubmitUpdate(onUpdate)}>
                <div className="relative z-0 w-full mb-5 group">
                  <input type="text" {...registerUpdate("title")} id="update-title"
                    className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                    placeholder=" " />
                  <label htmlFor="update-title" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Title</label>
                  {errorsUpdate.title && <p className="text-red-600 text-xs mt-1">{errorsUpdate.title.message}</p>}
                </div>

                <div className="relative z-0 w-full mb-5 group">
                  <textarea {...registerUpdate("description")} id="update-description" rows={4}
                    className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer resize-none"
                    placeholder=" " />
                  <label htmlFor="update-description" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Description</label>
                  {errorsUpdate.description && <p className="text-red-600 text-xs mt-1">{errorsUpdate.description.message}</p>}
                </div>

                <div className="flex gap-2">
                  <button type="button" onClick={() => UpdateTaskNeed(null)}
                    className="flex-1 text-heading bg-gray-400 hover:bg-gray-500 font-medium rounded-base text-sm px-4 py-2 cursor-pointer">
                    cancel
                  </button>
                  <button type="submit" disabled={isSubmittingUpdate}
                    className={`flex-1 text-white bg-brand hover:bg-brand-strong font-medium rounded-base text-sm px-4 py-2 cursor-pointer flex items-center justify-center gap-2 ${isSubmittingUpdate ? "opacity-50 cursor-not-allowed" : ""}`}>
                    {isSubmittingUpdate && (
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                    )}
                    {isSubmittingUpdate ? "in progress" : "Edit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
} 