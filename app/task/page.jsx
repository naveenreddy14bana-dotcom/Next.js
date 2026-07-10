

export default async function TaskPage() {
  console.log("TaskPage rendered");
  const response = await fetch("http://jsonplaceholder.typicode.com/todos");
  const tasks = await response.json();

  console.log("Fetched tasks:", tasks);

  return (
    <div>
      <h1>Task List</h1>
      <ul>
        <table  >
          <thead>
            <tr>
              <th>Company</th>
              <th>Contact</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.completed ? "Completed" : "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ul>
    </div>
  );
}