import styles from "./item.module.css";

const Item = ({ fooditem }) => {
  return <li className={`list-group-item ${styles.item}`}>{fooditem}</li>;
};

export default Item;
