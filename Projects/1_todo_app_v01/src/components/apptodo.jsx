import styles from "./apptodo.module.css";

function Apptodo() {
  return (
    <div className="row w-row">
      <div className="col-4">
        <input type="text" placeholder="Enter TO-DO here" />
      </div>
      <div className="col-4">
        <input type="date" />
      </div>
      <div className="col-2">
        <button type="button" className="btn-solid theme-success w-btn">
          Add
        </button>
      </div>
    </div>
  );
}

export default Apptodo;
