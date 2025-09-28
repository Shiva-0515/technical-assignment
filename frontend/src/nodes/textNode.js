//TextNode.js
import { useState, useMemo, useEffect, useRef } from "react";
import {  Position, useUpdateNodeInternals } from "reactflow";
import BaseNode from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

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

  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  const handles = [
    ...variables.map((v, idx) => ({
      id: v,
      type: "target",
      position: Position.Left,
      top: `${50 + idx * 25}px`,
    })),
    {
      id: "output",
      type: "source",
      position: Position.Right,
      top: "50%",
    },
  ];

  return (
    <BaseNode id={id} data={data} label="Text" color="#C9DBDD" handles={handles}>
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
    </BaseNode>
  );
};