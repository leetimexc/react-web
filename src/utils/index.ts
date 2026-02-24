/**
 * 动态设置根元素字体大小
 * 根据屏幕宽度自动计算 font-size，实现真正的响应式 rem
 */

// 基准字体大小
const BASE_FONT_SIZE = 16;

/**
 * 设置根元素字体大小
 */
export function setRootFontSize() {
  const html = document.documentElement;
  const clientWidth = html.clientWidth;

  // 根据屏幕宽度计算字体大小
  let fontSize = BASE_FONT_SIZE;

  if (clientWidth <= 768) {
    // 移动端：14px
    fontSize = 14;
  } else if (clientWidth >= 1920) {
    // 大屏幕：18px
    fontSize = 16;
  } else {
    // 中间屏幕：线性插值计算
    // 768px -> 14px, 1920px -> 18px
    fontSize = 14 + ((clientWidth - 768) / (1920 - 768)) * (16 - 14);
  }

  html.style.fontSize = `${fontSize}px`;
  console.log(
    `[REM] Screen width: ${clientWidth}px, Root font-size: ${fontSize.toFixed(2)}px`
  );
}

/**
 * 初始化 rem 设置
 */
export function initRem() {
  // 初始设置
  setRootFontSize();

  // 监听窗口大小变化
  window.addEventListener("resize", setRootFontSize);

  // 监听屏幕方向变化（移动端）
  window.addEventListener("orientationchange", setRootFontSize);
}

/**
 * 清理事件监听（如果需要）
 */
export function cleanupRem() {
  window.removeEventListener("resize", setRootFontSize);
  window.removeEventListener("orientationchange", setRootFontSize);
}
