import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateTodo } from "../features/todoSlice/todoSlice";

const Todos = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      dispatch(updateTodo({ id, text: editText }));
    }
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <>
      {todos.map((todo) => (
        <div key={todo.id}>
          {editingId === todo.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button type="button" onClick={() => saveEdit(todo.id)}>
                Save
              </button>
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <span>{todo.text}</span>
              <button type="button" onClick={() => startEdit(todo)}>
                Edit
              </button>
            </>
          )}
        </div>
      ))}
    </>
  );
};

export default Todos;
