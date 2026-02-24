import axios from "axios";
import type { AxiosRequestConfig } from "axios";
import axiosRetry from "axios-retry";
axiosRetry(axios, { retries: 3 });

// 取到对应的环境变量url
// Mock 模式下不设置 baseURL，让 mock 插件能够拦截请求
// export const baseURL =
//   import.meta.env.MODE === "mock" ? "" : import.meta.env.VITE_BASE_API;
export const baseURL = import.meta.env.VITE_BASE_API;

// 定义一个枚举code
const ResCode = {
  notLogin: 1001,
  notPower: 1002
  // ... 其他状态码
} as const;

// 自定义配置
interface IAxiosParam extends AxiosRequestConfig<any> {
  /**
   * 接口是否需要完整的res，默认不需要，直接返回res.data
   */
  needRes?: boolean;
  /**
   * 接口异常时是否进行统一拦截提示
   */
  noAlert?: boolean;
}

// 定义一个接口类型
export interface IResponse<T = any> {
  code?: number;
  data?: T;
  msg?: string;
  message?: string; // 支持 message 字段（有些接口返回 message，有些返回 msg）
  success?: boolean; // 支持 success 字段
  result?: any; // 支持 result 字段（mock 数据使用）
}

// 创建一个axios实例
const request = axios.create({
  baseURL,
  timeout: 6000000,
  withCredentials: true // 浏览器是否应该发送凭据（如 cookies、授权头等）到跨域请求的服务器
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // const token = getToken(); // 自定义获取token
    // if (config?.headers && token) {
    //   config.headers["Authorization"] = token || "";
    // }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 将方法封装成一个函数
const http = async <T = any>(config: IAxiosParam): Promise<T> => {
  return request(config)
    .then((res: IResponse) => {
      console.log("HTTP 响应数据:", res); // 调试日志
      switch (res.code) {
        case ResCode.notLogin:
          // 未登录
          // window.location.href = '/login';
          break;
        case ResCode.notPower:
          // 无权限
          // window.location.href = '/403';
          break;
      }

      if (res.code !== 200 && !config.noAlert) {
        // 异常提示
        const errorMsg = res.message || res.msg || "出现问题啦~";
        // alert(errorMsg);
        // return Promise.reject(new Error(errorMsg)); // 抛出错误而不是返回 undefined
        console.error(errorMsg);
      }

      // 处理返回数据
      // 如果需要完整响应，直接返回
      if (config.needRes) {
        return res;
      }

      // 否则返回数据部分
      // Mock 数据结构: { code, success, result: {...} }
      // 真实接口结构: { code, data: {...} }
      if (res.result !== undefined) {
        return res.result; // Mock 数据返回 result
      } else if (res.data !== undefined) {
        return res.data; // 真实接口返回 data
      }

      return res; // 其他情况返回整个响应
    })
    .catch((res) => {
      return Promise.reject(res);
    });
};

export default http;
