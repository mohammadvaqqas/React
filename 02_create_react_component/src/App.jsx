import KgButton from "./KgButton";      // importing one default export 
import { Button1 } from "./button1";    // importing multiple export
import { Button2 as Btn} from "./button1";
import Hello from "./hello";
import Random from "./random";

function App() { 
  return <div>
    <h1>
    Hello World
  </h1>
  <KgButton></KgButton>
  <Button1></Button1>
  <Btn></Btn>
  <Hello></Hello>
  <Random></Random>
  <Random></Random>
  <Random></Random>
  </div> 
}

// This component is defined using function isliye ise functional component kahte hai
export default App;         // component ko kahi aur use karne ke liye export karna padta hai