export const getLocalstorageTododats = () => {
  const savedTodos = localStorage.getItem("Todos");
  return JSON.parse(savedTodos) || [];
};
export const setLocalstorageTododats = (todos) => {
  return localStorage.setItem("Todos", JSON.stringify(todos));
};
