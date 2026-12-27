function Todoitem1 () {
    let todoitem = 'Buy Milk'
    let tododate = '26/12/2026'
    return (
        <div class="row w-row">
        <div class="col-4">
          {todoitem}
        </div>
        <div class="col-4">
          {tododate}
        </div>
        <div class="col-2">
          <button type="button" class="btn-solid theme-danger w-btn">Delete</button>
        </div>
      </div>
    )
}

export default Todoitem1;