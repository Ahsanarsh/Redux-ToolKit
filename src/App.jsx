import React from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

const App = () => {
  return (
    <div>
      <h1>Learn About Redux Toolkit</h1>
      <AddTodo />
      <Todos />
    </div>
  );
};
export default App;
