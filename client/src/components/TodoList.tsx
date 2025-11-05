import { type Todo } from '../types/todo';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => (
  <div className="mt-4">
    <h2 className="font-semibold mb-2">TO DO</h2>
    {todos.length === 0 && <div className="text-gray-400">No tasks</div>}
    {todos.map(todo => (
      <div key={todo.id} className="flex items-center justify-between bg-gray-800 p-3 mb-2 rounded">
        <button
          onClick={() => onToggle(todo.id)}
          className="w-5 h-5 border-2 border-gray-400 rounded-full focus:outline-none"
        >
          {todo.done ? <span className="w-3 h-3 bg-green-500 rounded-full block"></span> : ''}
        </button>
        <span className="flex-1 ml-3">{todo.task}</span>
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-400 px-2"
        >✕</button>
      </div>
    ))}
  </div>
);

export default TodoList;
