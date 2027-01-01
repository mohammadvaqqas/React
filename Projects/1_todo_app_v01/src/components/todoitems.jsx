import Todoitem from "./todoitem";
import styles from "./todoitems.module.css";

const TodoItems = ({ todoItems }) => {
  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <Todoitem
          key={item.name}
          tododate={item.dueDate}
          todoitem={item.name}
        ></Todoitem>
      ))}
    </div>
  );
};

export default TodoItems;
