"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";

const InfiniteMarquee = ({ partners }) => {
  const locale = useLocale();
  const isRTL = locale === "ar";

  const containerRef = useRef(null);
  const innerRef = useRef(null);
  const requestRef = useRef(null);
  const lastTimestampRef = useRef(null);

  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const inertiaVelocityRef = useRef(0);

  const defaultDirectionRef = useRef(-1);

  const [contentWidth, setContentWidth] = useState(0);
  const [position, setPosition] = useState(0);

  const SPEED = 60;

  useEffect(() => {
    if (innerRef.current) {
      const totalWidth = innerRef.current.scrollWidth;
      const width = totalWidth / 2;
      setContentWidth(width);

      requestAnimationFrame(() => {
        setPosition(isRTL ? -width : 0);
      });
    }
  }, [partners, isRTL]);

  useEffect(() => {
    defaultDirectionRef.current = isRTL ? 1 : -1;
  }, [isRTL]);

  const wrapPosition = (pos, width) => {
    if (!width) return pos;

    return isRTL
      ? ((pos % width) + width) % width
      : (((pos % width) + width) % width) - width;
  };

  const animate = useCallback(
    (timestamp) => {
      if (!lastTimestampRef.current) {
        lastTimestampRef.current = timestamp;
      }
      const deltaTime = (timestamp - lastTimestampRef.current) / 1000;
      lastTimestampRef.current = timestamp;

      if (!isDraggingRef.current && contentWidth) {
        setPosition((prevPos) => {
          const autoVelocity = defaultDirectionRef.current * SPEED;
          const velocity = autoVelocity + inertiaVelocityRef.current;
          let newPos = prevPos + velocity * deltaTime;

          inertiaVelocityRef.current *= 0.98;
          if (Math.abs(inertiaVelocityRef.current) < 0.05) {
            inertiaVelocityRef.current = 0;
          }
          return wrapPosition(newPos, contentWidth);
        });
      }

      requestRef.current = requestAnimationFrame(animate);
    },
    [contentWidth, SPEED]
  );

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [animate]);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = position;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - dragStartXRef.current;
    let newPos = dragStartPosRef.current + deltaX;

    const now = performance.now();
    const dt = (now - lastPointerTimeRef.current) / 1000;
    if (dt > 0) {
      const currentVelocity = (e.clientX - lastPointerXRef.current) / dt;

      inertiaVelocityRef.current =
        inertiaVelocityRef.current * 0.8 + currentVelocity * 0.2;

      if (Math.abs(currentVelocity) > 0.1) {
        defaultDirectionRef.current = Math.sign(currentVelocity);
      }
    }
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    newPos = wrapPosition(newPos, contentWidth);
    setPosition(newPos);
  };

  const handlePointerUp = (e) => {
    isDraggingRef.current = false;
    containerRef.current?.releasePointerCapture(e.pointerId);

    if (Math.abs(inertiaVelocityRef.current) < 5) {
      inertiaVelocityRef.current = 0;
    }
  };

  const duplicatedPartners = [...partners, ...partners];

  return (
    <div
      ref={containerRef}
      className="w-full h-18 3xl:h-24 overflow-hidden relative select-none touch-none marquee cursor-grab py-4 rounded-3xl 3xl:rounded-4xl bg-[#3F96CC]/20 border border-[#00496e]/40"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <span className="absolute top-0 left-0 h-full aspect-square bg-gradient-to-r from-[#c5e5f5] to-transparent z-10" />
      <span className="absolute top-0 right-0 h-full aspect-square bg-gradient-to-l from-[#c5e5f5] to-transparent z-10" />
      <div
        ref={innerRef}
        style={{
          transform: `translate3d(${position}px, 0, 0)`,
          willChange: "transform",
        }}
        className="flex whitespace-nowrap gap-4 md:gap-8"
      >
        {duplicatedPartners.map((partner, index) => (
          <div key={index} className="flex-shrink-0">
            <Image
              src={partner.logo}
              alt="Partner Logo"
              width={1000}
              height={1000}
              className="w-10 h-10 3xl:w-16 3xl:h-16 object-cover pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteMarquee;

// "use client";
// import { useRef, useEffect, useState, useCallback } from "react";
// import { useLocale } from "next-intl";

// const InfiniteMarquee = ({ partners }) => {
//   const locale = useLocale();
//   const isRTL = locale === "ar";

//   const containerRef = useRef(null);
//   const innerRef = useRef(null);
//   const requestRef = useRef(null);
//   const lastTimestampRef = useRef(null);

//   const isDraggingRef = useRef(false);
//   const dragStartXRef = useRef(0);
//   const dragStartPosRef = useRef(0);
//   const lastPointerXRef = useRef(0);
//   const lastPointerTimeRef = useRef(0);
//   const inertiaVelocityRef = useRef(0);

//   const defaultDirectionRef = useRef(-1);

//   const [contentWidth, setContentWidth] = useState(0);
//   const [position, setPosition] = useState(0);

//   const SPEED = 60;

// useEffect(() => {
//   if (innerRef.current) {
//     const totalWidth = innerRef.current.scrollWidth;
//     const width = totalWidth / 2;
//     setContentWidth(width);

//     requestAnimationFrame(() => {
//       setPosition(isRTL ? -width : 0);
//     });
//   }
// }, [partners, isRTL]);

// useEffect(() => {
//   defaultDirectionRef.current = isRTL ? 1 : -1;
// }, [isRTL]);

// const wrapPosition = (pos, width) => {
//   if (!width) return pos;

//   return isRTL
//     ? ((pos % width) + width) % width
//     : (((pos % width) + width) % width) - width;
// };

//   const animate = useCallback(
//     (timestamp) => {
//       if (!lastTimestampRef.current) {
//         lastTimestampRef.current = timestamp;
//       }
//       const deltaTime = (timestamp - lastTimestampRef.current) / 1000;
//       lastTimestampRef.current = timestamp;

//       if (!isDraggingRef.current && contentWidth) {
//         setPosition((prevPos) => {
//           const autoVelocity = defaultDirectionRef.current * SPEED;
//           const velocity = autoVelocity + inertiaVelocityRef.current;
//           let newPos = prevPos + velocity * deltaTime;

//           inertiaVelocityRef.current *= 0.98;
//           if (Math.abs(inertiaVelocityRef.current) < 0.05) {
//             inertiaVelocityRef.current = 0;
//           }
//           return wrapPosition(newPos, contentWidth);
//         });
//       }

//       requestRef.current = requestAnimationFrame(animate);
//     },
//     [contentWidth, SPEED]
//   );

//   useEffect(() => {
//     requestRef.current = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(requestRef.current);
//   }, [animate]);

//   const handlePointerDown = (e) => {
//     isDraggingRef.current = true;
//     dragStartXRef.current = e.clientX;
//     dragStartPosRef.current = position;

//     lastPointerXRef.current = e.clientX;
//     lastPointerTimeRef.current = performance.now();
//     containerRef.current?.setPointerCapture(e.pointerId);
//   };

//   const handlePointerMove = (e) => {
//     if (!isDraggingRef.current) return;

//     const deltaX = e.clientX - dragStartXRef.current;
//     let newPos = dragStartPosRef.current + deltaX;

//     const now = performance.now();
//     const dt = (now - lastPointerTimeRef.current) / 1000;
//     if (dt > 0) {
//       const currentVelocity = (e.clientX - lastPointerXRef.current) / dt;

//       inertiaVelocityRef.current =
//         inertiaVelocityRef.current * 0.8 + currentVelocity * 0.2;

//       if (Math.abs(currentVelocity) > 0.1) {
//         defaultDirectionRef.current = Math.sign(currentVelocity);
//       }
//     }
//     lastPointerXRef.current = e.clientX;
//     lastPointerTimeRef.current = now;

//     newPos = wrapPosition(newPos, contentWidth);
//     setPosition(newPos);
//   };

//   const handlePointerUp = (e) => {
//     isDraggingRef.current = false;
//     containerRef.current?.releasePointerCapture(e.pointerId);

//     if (Math.abs(inertiaVelocityRef.current) < 5) {
//       inertiaVelocityRef.current = 0;
//     }
//   };

//   const duplicatedPartners = [...partners, ...partners];

//   return (
//     <div
//       ref={containerRef}
//       className="w-full h-18 lg:h-24 overflow-hidden relative select-none touch-none marquee cursor-grab"
//       onPointerDown={handlePointerDown}
//       onPointerMove={handlePointerMove}
//       onPointerUp={handlePointerUp}
//     >
//       {" "}
//       <span className="h-full aspect-square absolute top-0 left-0 bg-gradient-to-r from-background to-transparent z-10"></span>
//       <span className="h-full aspect-square absolute top-0 right-0 bg-gradient-to-l from-background to-transparent z-10"></span>
//       <div
//         ref={innerRef}
//         style={{
//           transform: `translate3d(${position}px, 0, 0)`,
//           willChange: "transform",
//         }}
//         className="flex whitespace-nowrap gap-4 md:gap-8"
//       >
//         {duplicatedPartners.map((client, index) => (
//           <div key={index} className="flex-shrink-0">
//             <img
//               src={client.logoURL}
//               alt="Client Logo"
//               width={1000}
//               height={1000}
//               className="w-18 h-18 lg:w-24 lg:h-24 object-cover pointer-events-none grayscale"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default InfiniteMarquee;
