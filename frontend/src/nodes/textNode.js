
// TextNode.js
import { useState, useMemo,useEffect,useRef } from "react";
import {Position } from "reactflow";
import BaseNode from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  // Auto-resize textarea on text change
   useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset height
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px"; // grow with content
    }
  }, [currText]);

  // Extract variables in {{variable}} format
  const variables = useMemo(() => {
    const regex = /{{\s*([\w]+)\s*}}/g;
    const found = new Set();
    let match;
    while ((match = regex.exec(currText))) {
      found.add(match[1]);
    }
    return Array.from(found);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const Handles = [
    ...variables.map((v, idx) => ({
      id: v,
      type: "target",
      position: Position.Left,
      top: `${20 + idx * 20}px`,
      color: "#000",
    })),
    {
      id: "output",
      type: "source",
      position: Position.Right,
      top: "50%",
      color: "#000",
    },
  ];
  return (
    <BaseNode id={id} data={data} label="Text" color="#C9DBDD" handles={Handles}>
      {/* Text input */}
      <label className="block text-sm mb-3 w-full">
        <span className="text-gray-600 font-semibold">Text:</span>
        </label>
        <textarea
          ref={textareaRef}
          type="text"
          value={currText}
          onChange={handleTextChange}
          className="w-full border rounded-xl text-sm resize-none overflow-hidden"
          row = {1}
          wrap = "soft"
        />

      {/* Variable handles */}
      {/* <div className="space-y-1">
        {variables.map((variable, idx) => (
          <Handle
            key={variable}
            type="target"
            position={Position.Left}
            id={`${id}-${variable}`}
            style={{ top: 40 + idx * 20 }} // space handles vertically
          />
        ))}
      </div> */}

      {/* Output handle */}
      {/* <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: "50%" }}
      /> */}
    </BaseNode>
  );
};
