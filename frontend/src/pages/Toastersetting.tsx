import { useEffect, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import type { Toast } from "react-hot-toast";

import "../css/Toastersetting.css";

const TOAST_TIME = 4000;

function CustomToast({ item }: { item: Toast }) {
  const [isHovered, setIsHovered] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  // Close the toast after 4 seconds.
  useEffect(() => {
    if (isHovered || !item.visible) {
      return;
    }

    const timer = setTimeout(() => {
      toast.dismiss(item.id);
    }, TOAST_TIME);

    // Clear the timer when hovering or removing the toast.
    return () => clearTimeout(timer);
  }, [isHovered, timerKey, item.id, item.visible]);

  function handleMouseEnter() {
    setIsHovered(true);

    // Restart the progress line from the beginning.
    setTimerKey((previousKey) => previousKey + 1);
  }

  function handleMouseLeave() {
    setIsHovered(false);
  }

  const isSuccess = item.type === "success";
  const isError = item.type === "error";

  return (
    <div
      className={`custom-toast ${
        isSuccess ? "toast-success" : isError ? "toast-error" : ""
      } ${item.visible ? "toast-visible" : "toast-hidden"}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="status"
    >
      <div className="toast-content">
        <span className="toast-icon" aria-hidden="true">
          {isSuccess ? "✓" : isError ? "!" : "ℹ"}
        </span>

        <span className="toast-message">
          {typeof item.message === "function"
            ? item.message(item)
            : item.message}
        </span>

        <button
          type="button"
          className="toast-close"
          onClick={() => toast.dismiss(item.id)}
          aria-label="Close notification"
        >
          ×
        </button>
      </div>

      <div className="toast-progress-track">
        <div
          key={timerKey}
          className="toast-progress"
          style={{
            animationDuration: `${TOAST_TIME}ms`,
            animationPlayState: isHovered ? "paused" : "running",
          }}
        />
      </div>
    </div>
  );
}

function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: Infinity,
      }}
    >
      {(item) => <CustomToast item={item} />}
    </Toaster>
  );
}

export default AppToaster;