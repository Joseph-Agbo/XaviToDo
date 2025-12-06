import React, { useState } from 'react'

function TaskForm({isFormOpen, createTask}) {
    const today = new Date().toISOString().split("T")[0];
    const [taskname, setTaskName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleTaskName = (e) => {
        setTaskName(e.target.value);
    }

    const handleDueDate = (e) => {
        setDueDate(e.target.value);
    }

    const submitTask = (e) => {
        e.preventDefault();
        const newTask = {
            name: taskname,
            dueDate: dueDate
        };
        createTask(newTask);
        setTaskName("");
        setDueDate("");
    }
  
  
    return (
    <div className={`${isFormOpen ? "block" : "hidden"} mx-auto w-[80%] border-2 rounded-lg`}>
        <form onSubmit={submitTask} className='md:flex md:justify-between md:flex-row flex flex-col gap-y-8 p-6 md:gap-y-0'>
            <div>
                <input type="text" value={taskname} onChange={handleTaskName} className='border p-3 outline-green-300' placeholder='Add task here' />
            </div>
            <div className='md:flex md:items-center md:flex-row md:gap-y-0 flex flex-col gap-y-1 gap-x-1'>
                <p>Due Date:</p>
                <input type="date" min={today} value={dueDate} onChange={handleDueDate} className='border p-3 outline-green-300' required />
            </div>
            <button type='submit' className='bg-green-600  text-white rounded-md px-3 py-5 cursor-pointer md:py-0'>
                Add New Task
            </button>
        </form>
    </div>
  )
}

export default TaskForm