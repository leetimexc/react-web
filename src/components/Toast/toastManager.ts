import { createRoot } from "react-dom/client";
import React from "react";

interface ToastProps {
  message: string;
  duration?: number;
  type?: "success" | "error" | "warning" | "info";
  onClose?: () => void;
}

// Toast 管理器
class ToastManager {
  private container: HTMLDivElement | null = null;

  private getContainer() {
    if (!this.container) {
      this.container = document.createElement("div");
      this.container.id = "toast-container";
      document.body.appendChild(this.container);
    }
    return this.container;
  }

  show(options: ToastProps | string) {
    // 动态导入Toast组件以避免循环依赖
    import("./index").then(({ Toast }) => {
      const container = this.getContainer();
      const toastWrapper = document.createElement("div");
      container.appendChild(toastWrapper);

      const props: ToastProps =
        typeof options === "string" ? { message: options } : options;

      const root = createRoot(toastWrapper);
      root.render(
        React.createElement(Toast, {
          ...props,
          onClose: () => {
            root.unmount();
            container.removeChild(toastWrapper);
            if (container.children.length === 0 && this.container) {
              document.body.removeChild(this.container);
              this.container = null;
            }
          }
        })
      );
    });
  }

  success(message: string, duration?: number) {
    this.show({ message, type: "success", duration });
  }

  error(message: string, duration?: number) {
    this.show({ message, type: "error", duration });
  }

  warning(message: string, duration?: number) {
    this.show({ message, type: "warning", duration });
  }

  info(message: string, duration?: number) {
    this.show({ message, type: "info", duration });
  }
}

// 创建全局实例
const toastManager = new ToastManager();

// 挂载到 window 对象
if (typeof window !== "undefined") {
  (window as any).$toast = toastManager;
}

// 导出类型声明
declare global {
  interface Window {
    $toast: ToastManager;
  }
}

export default toastManager;
export { ToastManager };
export type { ToastProps };
