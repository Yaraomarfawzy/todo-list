
import { useState } from "react";

function Form({ description, setDescription, onAddTask }) {
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!description.trim()) {
      setError("you must add task");
      return;
    }

    const newItem = {
      id: Date.now(),
      description,
      completed: false,
    };

    onAddTask(newItem);
    setDescription("");
    setError("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-control">
        <input
          type="text"
          placeholder="add a new task"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add</button>

        {error && <p style={{ color: "red", display: "inline" }}>{error}</p>}
      </div>
    </form>
  );
}

export default Form
