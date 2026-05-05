import { useEffect, useState } from "react";
import api from "../services/api";
import ToolCard from "./ToolCard";

export default function ToolList() {
  const [tools, setTools] = useState([]);

  useEffect(() => {
    api.get("/tools").then(res => setTools(res.data));
  }, []);

  return (
    <div>
      {tools.map((tool, i) => (
        <ToolCard key={i} tool={tool} />
      ))}
    </div>
  );
}