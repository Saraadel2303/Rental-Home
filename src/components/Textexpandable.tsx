"use client";
import { useState } from "react";

interface ExpandableTextProps {
  text: string;
  maxChars?: number;
}

export default function Textexpandable({ text, maxChars = 8 }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= maxChars) return <p>{text}</p>;

  return (
    <div className="text-gray-600">
      <p>
        {expanded ? text : text.substring(0, maxChars) + "..."}
      </p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-blue-600 hover:underline mt-1"
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
