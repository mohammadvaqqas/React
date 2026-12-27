function Apptodo() {
  return (
    <div class="row w-row">
      <div class="col-4">
        <input type="text" placeholder="Enter TO-DO here" />
      </div>
      <div class="col-4">
        <input type="date" />
      </div>
      <div class="col-2">
        <button type="button" class="btn-solid theme-success w-btn">
          Add
        </button>
      </div>
    </div>
  );
}

export default Apptodo;
