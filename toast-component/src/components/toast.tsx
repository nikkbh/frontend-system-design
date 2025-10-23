import {
  AiOutlineCheckCircle,
  AiOutlineClose,
  AiOutlineCloseCircle,
  AiOutlineInfoCircle,
  AiOutlineWarning,
} from "react-icons/ai";
import { cn } from "../lib/utils";

const iconStyles = "mr-2";

const icons = {
  info: <AiOutlineInfoCircle className={iconStyles} />,
  success: <AiOutlineCheckCircle className={iconStyles} />,
  warning: <AiOutlineWarning className={iconStyles} />,
  error: <AiOutlineCloseCircle className={iconStyles} />,
};

export type ToastProps = {
  level: "info" | "success" | "warning" | "error";
  message: string;
  onClose: () => void;
  duration?: number;
};

export default function Toast({ level, message, onClose }: ToastProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between m-2 p-4 rounded shadow-md text-white font-sans font-medium",
        level === "info"
          ? "bg-[#56a5ff] border border-blue-400"
          : level === "success"
          ? "bg-green-500 border border-green-700"
          : level === "warning"
          ? "bg-yellow-500 border border-yellow-700"
          : "bg-red-500 border border-red-700"
      )}
    >
      {icons[level]} {message}{" "}
      <AiOutlineClose
        className="cursor-pointer flex items-center ml-1"
        color="white"
        onClick={() => onClose()}
      />
    </div>
  );
}
