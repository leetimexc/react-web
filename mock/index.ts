import { MockMethod } from "vite-plugin-mock";

const apiMock: MockMethod[] = [
  // Demo - 获取列表数据
  {
    url: "/demo/list",
    method: "get",
    response: ({ query }: any) => {
      const page = Number(query.page) || 1;
      const pageSize = Number(query.pageSize) || 10;

      // 生成模拟数据
      const total = 25;
      const items = Array.from(
        { length: Math.min(pageSize, total - (page - 1) * pageSize) },
        (_, i) => ({
          id: (page - 1) * pageSize + i + 1,
          title: `Demo Item ${(page - 1) * pageSize + i + 1}`,
          description: "This is a demo item description",
          createdAt: new Date().toISOString()
        })
      );

      return {
        success: true,
        message: "获取成功",
        code: 200,
        result: {
          items,
          total,
          page,
          pageSize
        }
      };
    }
  },

  // Demo - 获取详情
  {
    url: "/demo/detail/:id",
    method: "get",
    response: ({ query }: any) => {
      return {
        success: true,
        message: "获取成功",
        code: 200,
        result: {
          id: query.id || 1,
          title: `Demo Item ${query.id || 1}`,
          description: "This is a detailed description of the demo item.",
          content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      };
    }
  },

  // Demo - 提交数据
  {
    url: "/demo/submit",
    method: "post",
    response: ({ body }: any) => {
      return {
        success: true,
        message: "提交成功",
        code: 200,
        result: {
          id: Math.floor(Math.random() * 1000),
          ...body
        }
      };
    }
  }
];

export default apiMock;
