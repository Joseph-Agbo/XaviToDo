import React, { useState } from "react";
import { IoIosAddCircle } from "react-icons/io";
import TaskForm from "../components/TaskForm";
import TaskPanel from "../components/TaskPanel";
import { MdOutlineCancel } from "react-icons/md";
import { v4 as uuidv4 } from "uuid";

function MyTodoPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [tasks, setTasks] = useState([]);

  const createTask = (newTask) => {
    newTask.id = uuidv4();
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div>
      <div className="space-y-10">
        <div className="bg-cyan-700 h-35 text-white text-4xl flex justify-center items-center">
          Todo App
        </div>
        <div>
          <div className="flex justify-center items-center p-4 rounded-lg text-xl cursor-pointer">
            <p className="bg-teal-500 rounded-l-md p-3 text-indigo-900">
              Today
            </p>
            <p className="bg-amber-200 p-3">Pending</p>
            <p className="bg-amber-200 p-3 rounded-r-md">Overdue</p>
          </div>
        </div>
        <div className=" mx-auto w-[80%] flex justify-between">
          <p className="text-black font-semibold text-2xl">Tasks</p>
          <button
            className={`${
              isFormOpen ? "bg-red-500" : "bg-green-600"
            } flex items-center cursor-pointer gap-x-1 rounded-md text-white p-2.5`}
            onClick={() => setIsFormOpen(!isFormOpen)}
          >
            <span>
              {isFormOpen ? (
                <MdOutlineCancel className="mt-0.5" />
              ) : (
                <IoIosAddCircle className=" bg-green-500 mt-0.5" />
              )}
            </span>
            <span>{isFormOpen ? "Close" : "Add Task"}</span>
          </button>
        </div>
      </div>
      <div className="mt-4">
        <TaskForm isFormOpen={isFormOpen} createTask={createTask} />
      </div>
      <div>
        {tasks.length === 0 ? (
          <p className="flex justify-center text-lg text-black">No task added Yet</p>
        ) : (
          tasks.map((task, index) => (
            <TaskPanel task={task} index={index} key={task.id} updateTask={updateTask} deleteTask={deleteTask} />
          ))
        )}
      </div>
    </div>
  );
}

export default MyTodoPage;
