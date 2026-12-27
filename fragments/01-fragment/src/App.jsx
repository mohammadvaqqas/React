import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  // let foodItems = ["Dal", "Salad", "Milk", "Roti", "Green vegetables"];
  let foodItems = [];


  // conditional rendering

  // if (foodItems.length === 0) {
  //   return <h3>There is no food.</h3>
  // }

  return (
    <React.Fragment>
      {/* <div> */}
      <h1>Healthy Foods</h1>
      {/* using ternery operator  */}
      {foodItems.length === 0 ? <h3>There is no food.</h3> : null}

      {/* another method using logical operator */}
      {/* {foodItems.length === 0 && <h3>There is no food.</h3>} */}


      <ul className="list-group">
        {foodItems.map(item => <li key = {item} className="list-group-item">{item}</li>)}

        {/* map ka use karke hum dynamic list bhi bana sakte hai. Jaise upar banaya gya hai */}
        
      </ul>
      {/* </div> */}
    </React.Fragment>

    // Har list ko alag alag id dena chahiye key = {id}

    // sabse outer me jo div laga hua hai wo lagana zroori hai, matlb ki hum return me sirf ek hi element return kar sakte hai. do adjucent element reuturn nahi hoga.
    // Isi ko fix karne ke liye fragments ka use kiya jata hai. Jo hai react fragment tag. Ye wrap to kar deta hai but DOM par burden nahi padta hai. We can also use <></> this in place of <React.Fragment></React.Fragment>
  );
}

export default App;
