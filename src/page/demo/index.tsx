import { useEffect, useState } from "react";
import { getDemoList } from "@/api/demo";
import "./index.css";

interface DemoItem {
  id: number;
  title: string;
  description: string;
  createdAt: string;
}

const DemoPage = () => {
  const [list, setList] = useState<DemoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await getDemoList({ page: 1, pageSize: 10 });
      if (res?.result?.items) {
        setList(res.result.items);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="demo-page">
      <div className="demo-header">
        <h1>Demo Page</h1>
        <p>This is a demo page for the project framework.</p>
      </div>

      <div className="demo-content">
        {loading ? (
          <div className="demo-loading">Loading...</div>
        ) : (
          <div className="demo-list">
            {list.map((item) => (
              <div key={item.id} className="demo-item">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="demo-date">{item.createdAt}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoPage;
