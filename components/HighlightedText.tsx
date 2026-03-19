import React from 'react';

export default function HighlightedText({ text, highlight }: { text: string | number, highlight?: string }) {
  if (!highlight || !text) return <span>{text}</span>;

  const parts = text.toString().split(new RegExp(`(${highlight})`, 'gi'));
  
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() ? (
          <span key={i} className="bg-yellow-200/80 text-gray-900 font-medium rounded-sm px-0.5">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}
