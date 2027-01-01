import styles from "./todoitem.module.css";

function Todoitem({ tododate, todoitem }) {
  return (
    <div className="row w-row">
      <div className="col-4">{todoitem}</div>
      <div className="col-4">{tododate}</div>
      <div className="col-2">
        <button type="button" className="btn-solid theme-danger w-btn">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Todoitem;
