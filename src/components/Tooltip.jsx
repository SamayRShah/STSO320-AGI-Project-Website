import React, { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

const Tooltip = ({ children, content, position = "top" }) => {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [measured, setMeasured] = useState(false);
  const targetRef = useRef();
  const tooltipRef = useRef();

  const showTooltip = () => setVisible(true);
  const hideTooltip = () => {
    setVisible(false);
    setMeasured(false);
  };

  // Measure tooltip height once it is rendered
  useLayoutEffect(() => {
    if (visible && tooltipRef.current && targetRef.current && !measured) {
      const targetRect = targetRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();

      let top = 0;
      let left = targetRect.left + targetRect.width / 2;

      switch (position) {
        case "top":
          top = targetRect.top - tooltipRect.height - 8; // full height taken into account
          break;
        case "bottom":
          top = targetRect.bottom + 8;
          break;
        case "left":
          top = targetRect.top + targetRect.height / 2;
          left = targetRect.left - tooltipRect.width - 8;
          break;
        case "right":
          top = targetRect.top + targetRect.height / 2;
          left = targetRect.right + 8;
          break;
        default:
          top = targetRect.top - tooltipRect.height - 8;
      }

      setCoords({ top, left });
      setMeasured(true);
    }
  }, [visible, position, measured]);

  return (
    <>
      <span
        ref={targetRef}
        className="inline-block relative"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
      >
        {children}
      </span>

      {visible &&
        createPortal(
          <div
            ref={tooltipRef}
            className={`
              fixed z-50 p-4 rounded-lg text-sm
              text-(--title-text)
              shadow-lg backdrop-blur-lg
              min-w-xs max-w-sm
              pointer-events-none
              opacity-0 whitespace-pre-line
              border-(--accent-text) border-2
            `}
            style={{
              top: coords.top,
              left: coords.left,
              transform:
                position === "top" || position === "bottom"
                  ? "translateX(-50%)"
                  : "translateY(-50%)",
              opacity: measured ? 1 : 0,
              transition: "opacity 0.15s ease-out",
            }}
          >
            {content}
          </div>,
          document.body
        )}
    </>
  );
};

export default Tooltip;