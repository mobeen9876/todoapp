import Todoitem from "./Todoitem";
import style from "./TodoList.module.css";
import { setLocalstorageTododats } from "./TodoLocalStorage";
export default function TodoList({ todos, setTodos }) {
  const sortedTodos = todos
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done));
  setLocalstorageTododats(todos);
  return (
    <div className={style.List}>
      {sortedTodos.map((item) => (
        <Todoitem
          key={item.name}
          item={item}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </div>
  );
}
