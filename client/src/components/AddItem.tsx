import { useState } from "react";

interface AddItemProps {
  onAdd: (task: string) => void;
}

const AddItem: React.FC<AddItemProps> = ({ onAdd }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.trim()) {
      onAdd(task.trim());
      setTask("");
    }
  };
  return (
    <form
      className="flex items-center bg-gray-700 rounded px-4 py-2 mt-4"
      onSubmit={handleSubmit}
    >
      <input
        className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none"
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Add Item"
      />
      <button
        type="submit"
        className="ml-2 text-white bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center"
      >
        +
      </button>
    </form>
  );
};

export default AddItem;
