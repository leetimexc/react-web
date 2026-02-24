import React, { useState, useEffect } from "react";

interface BackToTopProps {
  /** 滚动多少像素后显示按钮，默认 300 */
  showAfter?: number;
  /** 距离右边的距离，默认 40px */
  right?: number;
  /** 距离底部的距离，默认 40px */
  bottom?: number;
}

const BackToTop: React.FC<BackToTopProps> = ({
  showAfter = 300,
  right = 40,
  bottom = 40
}) => {
  const [isVisible, setIsVisible] = useState(false);

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > showAfter);
    };

    window.addEventListener("scroll", handleScroll);
    // 初始检查
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showAfter]);

  // 返回顶部
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed z-1000 w-48px h-48px rounded-full bg-white border-1px border-solid border-#E5E5E5 flex items-center justify-center cursor-pointer transition-all duration-300 hover:(bg-#F5F5F5 border-#CFB3A5) shadow-md"
      style={{
        right: `${right}px`,
        bottom: `${bottom}px`
      }}
      aria-label="返回顶部"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-#666"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
};

export default BackToTop;
