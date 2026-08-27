function List({ items, onToggleTask, onDeleteTask }) {
  return (
    <div>
      {items.map((item) => {
        const { id, description, completed } = item;

        return (
          <div key={id} className="list-item">
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onToggleTask(id)}
            />
            <span className={completed ? "completed" : ""}>
              {description}
            </span>
            <button type="button" className="delete-btn" onClick={() => onDeleteTask(id)}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default List;
