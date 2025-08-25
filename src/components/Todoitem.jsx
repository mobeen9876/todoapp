import style from "./Todoitem.module.css";
export default function Todoitem({ item, todos, setTodos }) {
  function handleDelete(item) {
    console.log("Delete item", item);
    setTodos(todos.filter((todo) => todo !== item));
  }
  function handleClick(name) {
    const newArray = todos.map((todo) =>
      todo.name === name ? { ...todo, done: !todo.done } : todo
    );
    setTodos(newArray);
  }
  const className = item.done ? style.complete : "";
  return (
    <div className={style.item}>
      <div className={style.itemName}>
        <span className={className} onClick={() => handleClick(item.name)}>
          {" "}
          {item.name}
        </span>

        <span>
          <button onClick={() => handleDelete(item)} className={style.btn}>
            x
          </button>
        </span>
      </div>
      <hr className={style.line} />
    </div>
  );
}
