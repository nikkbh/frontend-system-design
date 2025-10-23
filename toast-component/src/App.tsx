import { useState } from "react";
import "./App.css";
import useToast, { type ToastPosition } from "./hooks/useToast";

function App() {
  const [position, setPosition] = useState<ToastPosition>("top-right");
  const { triggerToast, ToastComponent } = useToast(position);

  return (
    <div className="flex flex-col h-100 items-center justify-center">
      <div className="flex items-center justify-between mr-8 gap-x-2 mb-8">
        <label
          htmlFor="position"
          className="mb-1 text-sm font-medium text-gray-700"
        >
          Toast position
        </label>
        <div className="relative">
          <select
            id="position"
            value={position}
            onChange={(e) => setPosition(e.target.value as ToastPosition)}
            className="appearance-none pr-8 pl-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="top-right">Top right</option>
            <option value="top-left">Top left</option>
            <option value="bottom-right">Bottom right</option>
            <option value="bottom-left">Bottom left</option>
          </select>

          <svg
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() =>
            triggerToast({
              level: "success",
              message: "Message delivered successfully!",
              onClose: () => {},
            })
          }
          type="button"
          className="bg-gray-300 border border-gray-500 p-2 m-2 rounded-md hover:bg-gray-400"
        >
          Trigger Success
        </button>
        <button
          onClick={() =>
            triggerToast({
              level: "error",
              message: "Message failed to deliver!",
              onClose: () => {},
            })
          }
          type="button"
          className="bg-gray-300 border border-gray-500 p-2 m-2 rounded-md hover:bg-gray-400"
        >
          Trigger Error
        </button>
        <button
          onClick={() =>
            triggerToast({
              level: "info",
              message: "Information message!",
              onClose: () => {},
            })
          }
          type="button"
          className="bg-gray-300 border border-gray-500 p-2 m-2 rounded-md hover:bg-gray-400"
        >
          Trigger Info
        </button>
        <button
          onClick={() =>
            triggerToast({
              level: "warning",
              message: "Something to be aware of!",
              onClose: () => {},
            })
          }
          type="button"
          className="bg-gray-300 border border-gray-500 p-2 m-2 rounded-md hover:bg-gray-400"
        >
          Trigger Warning
        </button>
      </div>
      {ToastComponent}
    </div>
  );
}

export default App;
