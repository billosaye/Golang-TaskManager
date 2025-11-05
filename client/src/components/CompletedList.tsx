import { type Todo } from '../types/todo';

interface CompletedListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
}

const CompletedList: React.FC<CompletedListProps> = ({ todos, onToggle }) => (
  <div className="mt-6">
    <h2 className="font-semibold mb-2">COMPLETED</h2>
    {todos.length === 0 && <div className="text-gray-400">No completed tasks</div>}
    {todos.map(todo => (
      <div key={todo.id} className="flex items-center bg-gray-800 p-3 mb-2 rounded opacity-60">
        <button
          onClick={() => onToggle(todo.id)}
          className="w-5 h-5 border-2 border-green-500 rounded-full flex items-center justify-center mr-3"
        >
          <span className="w-3 h-3 bg-green-500 rounded-full block"></span>
        </button>
        <span className="line-through">{todo.task}</span>
      </div>
    ))}
  </div>
);

export default CompletedList;
