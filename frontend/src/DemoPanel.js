
import { useStore } from "./store";

export const DemoPanel = () => {
  const { addNode, getNodeID } = useStore();

  const demoNodeTypes = [
    { type: "demo1", label: "Demo Node 1" },
    { type: "demo2", label: "Demo Node 2" },
    { type: "demo3", label: "Demo Node 3" },
    { type: "demo4", label: "Demo Node 4" },
    { type: "demo5", label: "Demo Node 5" },
  ];

  const createNode = (type) => {
    const id = getNodeID(type);
    const newNode = {
      id,
      type,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: type },
    };
    addNode(newNode);
  };

  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
      {demoNodeTypes.map((node) => (
        <button
          key={node.type}
          onClick={() => createNode(node.type)}
          style={{
            padding: "6px 12px",
            borderRadius: "3px",
            backgroundColor: "#707173",
            color: "#fff",
            border: "1px solid #333",
            cursor: "pointer",
          }}
        className="hover:shadow-xl transition-shadow duration-300"
        >
          {node.label}
        </button>
      ))}
    </div>
  );
};

