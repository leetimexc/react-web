## 技术栈

React + TypeScript + Vite + Rematch + UnoCSS

## 手机端适配

使用pxtorem进行适配，1rem = 100px

思路： pxtorem + postcss-px-to-viewport

## 横屏翻转

用媒体查询 强制横屏旋转

竖屏时通过 `@media screen and (orientation: portrait)` 对 `#root` 进行 `rotate(90deg)` 旋转，
配合 `width: 100vh / height: 100vw` 及 `margin` 偏移实现强制横屏显示。

## 三大模块

- 直播页面 `/live`
- 媒资库 `/media`
- 商城 `/shop`
