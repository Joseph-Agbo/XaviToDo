import React, { useState } from "react";
import { IoMdTime } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { AiFillDelete } from "react-icons/ai";

function TaskPanel({ task, index, updateTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);
  const [editedDueDate, setEditedDueDate] = useState(task.dueDate);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedName(task.name);
    setEditedDueDate(task.dueDate);
  };

  const handleSave = () => {
    const updatedTask = {
      ...task,
      name: editedName,
      dueDate: editedDueDate,
      id: task.id,
    };
    updateTask(task.id, updatedTask);
    setIsEditing(false);
  };

  return (
    <div className="mx-auto w-[80%] bg-zinc-200 mt-3 rounded-md flex justify-between items-center p-8">
      <div className="flex items-center gap-x-2">
        <p className="text-black">{index + 1}</p>
        <input type="checkbox" className="mt-1" />
        {isEditing ? (
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            className="outline-none"
            autoFocus
          />
        ) : (
          <p>{task.name}</p>
        )}
      </div>
      <div className="flex items-center gap-x-2">
        <IoMdTime className="mt-0.5" />
        {isEditing ? (
          <input
            type="date"
            value={editedDueDate}
            onChange={(e) => setEditedDueDate(e.target.value)}
          />
        ) : (
          <p className="text-black">{task.dueDate}</p>
        )}
      </div>
      <div className="flex items-center gap-x-3 cursor-pointer">
        {isEditing ? (
          <button
            type="button"
            className="md:cursor-pointer rounded-md py-0.5 px-1 bg-green-600 text-white"
            title="Save Changes"
            onClick={handleSave}
          >
            Save
          </button>
        ) : (
          <CiEdit
            onClick={handleEdit}
            className="size-7 text-black"
            title="Edit"
          />
        )}
        <AiFillDelete onClick={() => deleteTask(task.id)} className="size-7 text-red-500" title="Delete" />
      </div>
    </div>
  );
}

export default TaskPanel;
