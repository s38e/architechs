import React from "react";

const BtnHoverAnimation = ({ text }) => {
  return (
    <span className="relative overflow-hidden h-[1.3em] block leading-[1.3] font-Arial_Regular">
      <span className="block relative group-hover:-translate-y-full transition-all duration-300 group-disabled:translate-y-0">
        {text}
      </span>
      <span className="block absolute top-full left-1/2 -translate-x-1/2 group-hover:-translate-y-full transition-all duration-300 group-disabled:hidden whitespace-nowrap">
        {text}
      </span>
    </span>
  );
};

export default BtnHoverAnimation;
