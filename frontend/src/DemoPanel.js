// DemoPanel.js
import { useStore } from "./store";
import { DraggableNode } from "./draggableNode";

export const DemoPanel = () => {
  const { addNode, getNodeID } = useStore();

  const demoNodeTypes = [
    { type: "demo1", label: "Demo Node 1", color: "#707173" },
    { type: "demo2", label: "Demo Node 2", color: "#707173" },
    { type: "demo3", label: "Demo Node 3", color: "#707173" },
    { type: "demo4", label: "Demo Node 4", color: "#707173" },
    { type: "demo5", label: "Demo Node 5", color: "#707173" },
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
    <div className="flex flex-cols gap-[10px] demo-panel"> {/* This is just a container */}
      {demoNodeTypes.map((node) => (
        <DraggableNode
          key={node.type}
          type={node.type}
          label={node.label}
          color={node.color}
        />
      ))}
    </div>
  );
};