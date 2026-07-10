"use client";

import { useState,useEffect } from "react";



export default function CreateTasksPage() {
  const [task, setTask] = useState("");
  const [taskdata, setTaskData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
     setTaskData([...taskdata, task]);  
  };

  useEffect(() => {
    console.log("Task data updated:", taskdata);
  }, [taskdata]);
  return (
    <div>
      <h1>Create contact</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <button type="submit">Create contact</button> 
      </form>
      <table>
        <thead>
          <tr>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{taskdata.join(", ")}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
