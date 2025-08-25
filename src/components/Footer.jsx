import style from "./Footer.module.css";
export default function Footer({ completedtodos, totalTodos }) {
  return (
    <div className={style.footer}>
      <span className={style.item}>Completed Todos:{completedtodos}</span>
      <span className={style.item}>Total Todos:{totalTodos}</span>
    </div>
  );
}
