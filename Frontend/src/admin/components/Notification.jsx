
import { useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  X,
} from "lucide-react";

function Notification({
  type = "success",
  title,
  message,
  onClose,
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: {
      icon: CheckCircle2,
      color: "text-green-600",
      background: "bg-green-50",
      border: "border-green-200",
      defaultTitle: "Success",
    },
    error: {
      icon: XCircle,
      color: "text-red-600",
      background: "bg-red-50",
      border: "border-red-200",
      defaultTitle: "Something went wrong",
    },
    warning: {
      icon: AlertCircle,
      color: "text-yellow-600",
      background: "bg-yellow-50",
      border: "border-yellow-200",
      defaultTitle: "Warning",
    },
  };

  const style = styles[type] || styles.success;
  const Icon = style.icon;

  return (
    <div
      role="alert"
      className={`fixed bottom-5 right-5 z-[100] w-[calc(100%-40px)] max-w-sm flex items-start gap-3 p-4 rounded-xl border shadow-lg ${style.background} ${style.border}`}
    >
      <Icon
        size={23}
        className={`${style.color} shrink-0 mt-0.5`}
      />

      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold text-sm ${style.color}`}>
          {title || style.defaultTitle}
        </h3>

        {message && (
          <p className="text-sm text-gray-600 mt-1">
            {message}
          </p>
        )}
      </div>

      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-700 transition"
        aria-label="Close notification"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default Notification;
