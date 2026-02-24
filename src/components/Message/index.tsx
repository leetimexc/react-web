/**
 * Message 弹窗组件 - 高度灵活的模态框组件
 *
 * 使用示例：
 *
 * // 1. Cookie 同意弹窗
 * <Message
 *   visible={showCookie}
 *   onClose={() => setShowCookie(false)}
 *   width={350}
 *   title="本网站使用 Cookie"
 *   content={
 *     <div>
 *       <p className="mb-8px">Vivlara使用 Cookie 以便更好地为您提供产品或服务。</p>
 *       <p>您可以查看 <a href="#" className="text-#c9a882 underline">隐私政策</a> 以了解Cookie改变使用信息的详情。</p>
 *     </div>
 *   }
 *   footer={
 *     <>
 *       <button className="px-32px py-12px border border-#ddd bg-transparent rounded cursor-pointer hover:bg-#f5f5f5 transition">
 *         不允许
 *       </button>
 *       <button className="px-32px py-12px bg-#c9a882 text-white border-none rounded cursor-pointer hover:bg-#b89872 transition">
 *         全部允许
 *       </button>
 *     </>
 *   }
 * />
 *
 * // 2. 二维码弹窗
 * <Message
 *   visible={showQRCode}
 *   onClose={() => setShowQRCode(false)}
 *   width={400}
 *   title="扫码进入官方微信商城下单"
 *   content={
 *     <div>
 *       <img src={qrCodeImage} alt="QR Code" className="w-200px h-200px mx-auto mb-16px" />
 *       <p className="text-13px text-#999">Lume 女士运动休闲鞋</p>
 *       <p className="text-13px text-#999">U99210 | 品类号 | 文件</p>
 *     </div>
 *   }
 * />
 */

import React, { useEffect } from "react";
import type { ReactNode } from "react";

export interface MessageProps {
  /** 是否显示弹窗 */
  visible: boolean;
  /** 关闭弹窗回调 */
  onClose?: () => void;
  /** 弹窗标题 */
  title?: ReactNode;
  /** 弹窗内容 */
  content?: ReactNode;
  /** 底部操作区域 */
  footer?: ReactNode;
  /** 是否显示关闭按钮 */
  showClose?: boolean;
  /** 弹窗宽度 */
  width?: string | number;
  /** 点击遮罩层是否关闭 */
  maskClosable?: boolean;
  /** 自定义类名 */
  className?: string;
  /** 弹窗层级 */
  zIndex?: number;
  left?: boolean;
  titleClassName?: string;
}

const Message: React.FC<MessageProps> = ({
  visible,
  onClose,
  title,
  content,
  footer,
  showClose = true,
  width = 350,
  maskClosable = true,
  className = "",
  zIndex = 1000,
  left = false,
  titleClassName = ""
}) => {
  // 阻止背景滚动
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  // ESC 键关闭
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && visible && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [visible, onClose]);

  if (!visible) return null;

  const handleMaskClick = () => {
    if (maskClosable && onClose) {
      onClose();
    }
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const widthStyle = typeof width === "number" ? `${width / 16}rem` : width;

  return (
    <>
      <style>
        {`
          @keyframes messageOverlayFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes messageSlideUp {
            from {
              opacity: 0;
              transform: translateY(1.25rem);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 bg-black/50 flex-center"
        style={{
          zIndex,
          animation: "messageOverlayFadeIn 0.3s ease-in-out"
        }}
        onClick={handleMaskClick}
      >
        {/* 弹窗容器 */}
        <div
          className={`relative bg-white rounded-8px pt-40px px-68px pb-60px max-w-90vw max-h-90vh overflow-auto ${className}`}
          style={{
            width: widthStyle,
            boxShadow: "0 0.25rem 1.25rem rgba(0, 0, 0, 0.15)",
            animation: "messageSlideUp 0.3s ease-out"
          }}
          onClick={handleContentClick}
        >
          {/* 关闭按钮 */}
          {showClose && onClose && (
            <button
              className="absolute top-16px right-16px bg-transparent border-none cursor-pointer p-4px flex-center text-#666 transition-all rounded-4px hover:text-#333 hover:bg-black/5 active:scale-95"
              onClick={onClose}
              aria-label="关闭"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* 标题 */}
          {title && (
            <div
              className={`text-30px font-600 text-#000000 mt-40px lh-normal  ${left ? "text-left" : "text-center"}  ${titleClassName}`}
            >
              {title}
            </div>
          )}

          {/* 内容 */}
          {content && (
            // <div className="text-14px text-#666 lh-1.6 mb-24px text-center">
            <div>{content}</div>
          )}

          {/* 底部操作区 */}
          {footer && (
            <div className="flex gap-16px justify-between items-center">
              {footer}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Message;
