import type { Models } from "@rematch/core";
import { createModel } from "@rematch/core";

// Demo model - 示例状态管理
export const demo = createModel<RootModel>()({
  state: {
    count: 0,
    message: "Hello from Rematch!"
  },
  reducers: {
    increment(state) {
      return { ...state, count: state.count + 1 };
    },
    setMessage(state, payload: string) {
      return { ...state, message: payload };
    }
  },
  effects: (dispatch) => ({
    async asyncIncrement() {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      dispatch.demo.increment();
    }
  })
});

// RootModel接口定义了整个应用的状态模型类型规范
export interface RootModel extends Models<RootModel> {
  demo: typeof demo;
}

// models对象是实际存放各个业务模块状态类型的容器
export const models: RootModel = {
  demo
};
