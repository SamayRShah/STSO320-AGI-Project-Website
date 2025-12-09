import Tooltip from "./Tooltip";

// parses jsx kind of like markdown
const parseTooltips = (str) => {

  // -just got this regex from google
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const result = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(str)) !== null) {
    const [full, text, tooltipText] = match;
    const start = match.index;

    // Add text before the match
    if (start > lastIndex) {
      result.push(str.slice(lastIndex, start));
    }

    // Add Tooltip
    result.push(
      <Tooltip key={lastIndex} content={tooltipText}>
        <span className="paragraph-accent cursor-pointer">{text}</span>
      </Tooltip>
    );

    lastIndex = start + full.length;
  }

  // Add remaining text after last match
  if (lastIndex < str.length) {
    result.push(str.slice(lastIndex));
  }

  return result;
}

export default function Timeline({ items }) {
  return (
    <div className="relative pl-14 py-10">
      {/* Timeline vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-[3px] bg-(--accent-text) rounded-full opacity-70" />

      {/* Animation keyframes */}
      <style>{`
        .slide-in-from-bottom {
          animation: slideInBottom 1s ease-out forwards;
        }

        @keyframes slideInBottom {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>

      <ul className="space-y-12">
        {items.map((item, index) => (
          <li
            key={index}
            className="relative slide-in-from-bottom"
            style={{ animationDelay: `${index * 140}ms` }}
          >
            {/* Dot */}
            <div
              className="
                absolute left-6 top-6 -translate-x-1/2
                w-4 h-4 rounded-full
                bg-(--accent-text)
                border-2 border-(--accent-text)
                shadow-[0_0_8px_var(--accent-text)]
                z-10
              "
            />

            {/* GLASS CARD */}
            <div
              className="
                ml-12 p-6 rounded-xl
                border border-white/10
                backdrop-blur-sm
                shadow-[0_4px_20px_rgba(0,0,0,0.35)]
                relative
                overflow-hidden
              "
            >
              <div className="relative">
                {/* DATE with optional tooltip */}
                <p className="text-sm font-semibold text-(--accent-text) mb-1">
                  {parseTooltips(item.date)}
                </p>

                {/* TEXT with optional tooltip */}
                <p className="text-(--paragraph-text) leading-relaxed">
                  {parseTooltips(item.text)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}