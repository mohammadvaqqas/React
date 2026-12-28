import Item from "./item";

const Fooditem = ({ food }) => {
  return (
    <ul className="list-group">
      {food.map((item) => (
        <Item key={item} fooditem={item}></Item>
      ))}

      {/* map ka use karke hum dynamic list bhi bana sakte hai. Jaise upar banaya gya hai */}
    </ul>
  );
};

export default Fooditem;
