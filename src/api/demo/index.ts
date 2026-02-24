import http from "@/utils/http.js";

// Demo API - 获取列表数据
export const getDemoList = (params?: { page?: number; pageSize?: number }) => {
  return http({
    url: "/demo/list",
    method: "get",
    params
  });
};

// Demo API - 获取详情
export const getDemoDetail = (id: string | number) => {
  return http({
    url: `/demo/detail/${id}`,
    method: "get"
  });
};

// Demo API - 提交数据
export const postDemoData = (data: Record<string, any>) => {
  return http({
    url: "/demo/submit",
    method: "post",
    data
  });
};
