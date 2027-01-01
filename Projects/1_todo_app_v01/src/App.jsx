import Appname from "./components/appname";
import Apptodo from "./components/apptodo";
import TodoItems from "./components/todoitems";
import "./App.css";

function App() {
  const todoItems = [
    {
      name: "Buy Milk",
      dueDate: "26/12/2026",
    },
    {
      name: "Go To College",
      dueDate: "26/12/2026",
    },
    {
      name: "Drink water",
      dueDate: "today",
    },
  ];
  return (
    <center id="todo-container">
      <Appname />
      <Apptodo />
      <TodoItems todoItems={todoItems}></TodoItems>
    </center>
  );
}

export default App;
