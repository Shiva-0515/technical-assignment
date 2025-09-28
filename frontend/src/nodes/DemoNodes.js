import React from "react";
import BaseNode from "./BaseNode";
import { Position } from "reactflow";

const handles = [
  { type: "target", position: Position.Left },
  { type: "source", position: Position.Right },
  { type: "source", position: Position.Top },
  { type: "target", position: Position.Bottom },
];


export const DemoNode1 = (props) => (
  <BaseNode {...props} label="Demo Node 1" color="#d4b572" handles={handles}>
    <div className="px-3">DemoNode1</div>
  </BaseNode>
);

export const DemoNode2 = (props) => (
  <BaseNode {...props} label="Demo Node 2" color="#76a7ad" handles={handles}>
    <div className="px-3">DemoNode2</div>
  </BaseNode>
);

export const DemoNode3 = (props) => (
  <BaseNode {...props} label="Demo Node 3" color="#cb7e6a" handles={handles}>
    <div className="px-3">DemoNode3</div>
  </BaseNode>
);

export const DemoNode4 = (props) => (
  <BaseNode {...props} label="Demo Node 4" color="#698CB0" handles={handles}>
    <div className="px-3">DemoNode4</div>
  </BaseNode>
);

export const DemoNode5 = (props) => (
  <BaseNode {...props} label="Demo Node 5" color="#FDA5A3" handles={handles}>
    <div className="px-3">DemoNode5</div>
  </BaseNode>
);
