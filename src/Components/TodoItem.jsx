import styles from "./todoItem.module.css";
export default function TodoItem({ item, todos, setTodos }) {
  function handleDelete(item) {
    console.log("delete " + item);
    setTodos(todos.filter((todo) => todo !== item));
  }
  function handleClick() {
    console.log("click");
  }
  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <span onClick={() => ({ handleClick })}>{item.name}</span>

        <span>
          <button
            className={styles.deleteButton}
            onClick={() => handleDelete(item)}
          >
            X
          </button>
        </span>
      </div>
      <hr className={styles.line} />
    </div>
  );
}
