// components/FlowChart.tsx
"use client";
import React, { useState, useEffect } from "react";

export default function FlowChart({
  title,
  nodes,
  replayKey
}: {
  title?: string;
  nodes: string[];
  replayKey?: any;
}) {
  // Remount the chart whenever replayKey changes, so the animation replays
  const [renderKey, setRenderKey] = useState(0);
  useEffect(() => {
    setRenderKey((k) => k + 1);
  }, [replayKey]);

  return (
    <div className="flowchart" key={renderKey}>
      {title && <div className="flowchart-title">{title}</div>}
      <div className="flow-track">
        {nodes.map((n, i) => (
          <React.Fragment key={i}>
            <div className={`flow-node${i === nodes.length - 1 ? " last-node" : ""}`}>
              {n}
            </div>
            {i < nodes.length - 1 && <span className="flow-arrow" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
