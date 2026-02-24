import http from "../utils/http";

// Demo service - 示例服务
export function getDemoData(): Promise<any> {
  return http({
    url: "/demo/list",
    method: "get"
  });
}
