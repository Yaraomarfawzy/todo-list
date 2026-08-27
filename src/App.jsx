import { useState } from "react";
import Form from "./components/Form";
import List from "./components/list";
import Title from "./components/Title";
import Progress from "./components/progress";
import Pop from "./components/pop";

function App() {
  const [items, setItems] = useState([]);
  const [description, setDescription] = useState("");
  const [popupMessage, setPopupMessage] = useState("");

  const completedTasks = items.filter((item) => item.completed).length;
  const progressPercent = items.length === 0 ? 0 : (completedTasks / items.length) * 100;

  function AddTask(newTask) {
    setItems((prevItems) => [...prevItems, newTask]);
  }

  function toggleTask(id) {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, completed: !item.completed };

        if (updated.completed) {
          setPopupMessage("شطور 🎉");
          setTimeout(() => setPopupMessage(""), 1200);
        }

        return updated;
      })
    );
  }

  function deleteTask(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  return (
    <main className="App">
      <div className="container">
        <div className="todo">
          <Title />
          <Progress percent={progressPercent} />
          <Form description={description} setDescription={setDescription} onAddTask={AddTask} />
          <List items={items} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
          <Pop message={popupMessage} />
        </div>
      </div>
    </main>
  );
}

export default App
