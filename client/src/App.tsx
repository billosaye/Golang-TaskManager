import Header from "./components/Header";
import AddItem from "./components/AddItem";
import TodoList from "./components/TodoList";
import CompletedList from "./components/CompletedList";
import { useTodos } from "./hooks/useTodos";

const App = () => {
  const { todos, loading, add, toggle, remove } = useTodos();
  const activeTodos = todos.filter(todo => !todo.done);
  const completedTodos = todos.filter(todo => todo.done);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <div className="max-w-md mx-auto">
        <AddItem onAdd={add} />
        {loading ? (
          <div>Loading...</div>
        ) : (
          <>
            <TodoList todos={activeTodos} onToggle={toggle} onDelete={remove} />
            <CompletedList todos={completedTodos} onToggle={toggle} />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
