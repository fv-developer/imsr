"use client";

import React from "react";
import Link from "next/link";

interface MarkdownRendererProps {
  content: string;
}

/**
 * Clean, lightweight Markdown renderer tailored for Gemini/ChatGPT-style
 * academic counselling responses: headings, lists, blockquotes, inline bold/italic/code,
 * internal/external links, and responsive comparison tables.
 */
function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches: [label](href), **bold**, *italic*, `code`
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3];
      const isInternal = href.startsWith("/");
      if (isInternal) {
        nodes.push(
          <Link
            key={`link-${key++}`}
            href={href}
            className="text-[#00629f] dark:text-[#38bdf8] underline decoration-[#00629f]/40 dark:decoration-[#38bdf8]/40 underline-offset-2 hover:decoration-[#00629f] dark:hover:decoration-[#38bdf8] font-medium transition-colors"
          >
            {label}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={`ext-${key++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00629f] dark:text-[#38bdf8] underline decoration-[#00629f]/40 underline-offset-2 hover:decoration-[#00629f] font-medium transition-colors"
          >
            {label}
          </a>
        );
      }
    } else if (match[4]) {
      nodes.push(
        <strong
          key={`bold-${key++}`}
          className="font-normal text-zinc-900 dark:text-zinc-50"
        >
          {renderInline(match[4])}
        </strong>
      );
    } else if (match[5]) {
      nodes.push(
        <em key={`em-${key++}`} className="italic text-zinc-700 dark:text-zinc-300">
          {renderInline(match[5])}
        </em>
      );
    } else if (match[6]) {
      nodes.push(
        <code
          key={`code-${key++}`}
          className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-[0.875em] font-mono text-zinc-800 dark:text-zinc-200"
        >
          {match[6]}
        </code>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-4 border-zinc-200 dark:border-zinc-800"
        />
      );
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const cls =
        level === 1
          ? "text-xl font-normal text-zinc-900 dark:text-zinc-50 mt-5 mb-2.5 tracking-tight"
          : level === 2
          ? "text-lg font-normal text-zinc-900 dark:text-zinc-50 mt-5 mb-2 tracking-tight"
          : "text-[15.5px] font-normal text-zinc-900 dark:text-zinc-100 mt-4 mb-2";
      blocks.push(
        <div key={`h-${i}`} className={cls}>
          {renderInline(text)}
        </div>
      );
      i++;
      continue;
    }

    // Markdown Table
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(line);
      i += 2; // Skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`table-${i}`}
          className="my-4 w-full overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
        >
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800">
                {headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 font-normal text-zinc-800 dark:text-zinc-100 whitespace-nowrap"
                  >
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 text-zinc-700 dark:text-zinc-300 align-top leading-relaxed"
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`quote-${i}`}
          className="my-3.5 pl-4 py-2 pr-3 border-l-2 border-[#00629f] dark:border-[#38bdf8] bg-zinc-50 dark:bg-zinc-900/70 rounded-r-lg text-[14px] text-zinc-600 dark:text-zinc-300 leading-relaxed"
        >
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx}>{renderInline(ql)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-2.5 space-y-1.5 pl-5 list-disc marker:text-zinc-400 dark:marker:text-zinc-500 text-[15px] text-zinc-700 dark:text-zinc-200 leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={idx} className="pl-1">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-2.5 space-y-1.5 pl-5 list-decimal marker:text-zinc-500 dark:marker:text-zinc-400 text-[15px] text-zinc-700 dark:text-zinc-200 leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={idx} className="pl-1">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,4}\s+|[-*•]\s+|\d+\.\s+|>\s?|-{3,}|\*{3,})/.test(lines[i].trim()) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="my-2.5 text-[15px] text-zinc-700 dark:text-zinc-200 leading-[1.7] font-normal"
      >
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="ai-markdown space-y-1">{blocks}</div>;
}
