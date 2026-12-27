import Appname from "./components/appname";
import Apptodo from "./components/apptodo";
import Todoitem1 from "./components/todoitem1";
import Todoitem2 from "./components/todoitem2";
import "./App.css";

function App() {
  return (
    <center id="todo-container">
      <Appname />
      <Apptodo />
      <div className="items-container">
        <Todoitem1 />
        <Todoitem2 />
      </div>
      
    </center>
  );
}

export default App;
