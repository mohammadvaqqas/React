const Item = ({ fooditem }) => {
  return (
    <li key={fooditem} className="list-group-item">
      {fooditem}
    </li>
  );
};

export default Item;
