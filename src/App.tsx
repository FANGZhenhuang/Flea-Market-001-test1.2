/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  const textContent = "Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。";

  // Responsive units based on 1440px width
  const vw = (px: number) => `${(px / 1440) * 100}vw`;

  const images = [
    "https://picsum.photos/seed/flea1/576/324",
    "https://picsum.photos/seed/flea2/576/324",
    "https://picsum.photos/seed/flea3/576/324",
    "https://picsum.photos/seed/flea4/576/324",
    "https://picsum.photos/seed/flea5/576/324",
  ];

  // Duplicate images for seamless infinite scroll
  const scrollImages = [...images, ...images, ...images];

  return (
    <div className="relative w-full min-h-screen bg-[#f0f0f0] text-black selection:bg-black selection:text-white overflow-hidden">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Top Navigation / Info Section */}
      <div className="relative z-10 w-full" style={{ height: vw(810) }}>
        
        {/* Top Navigation Group: Menu + Paragraphs */}
        <div 
          className="absolute flex items-start"
          style={{ 
            top: vw(16), 
            left: vw(647),
            right: vw(16),
            gap: vw(16)
          }}
        >
          {/* MENU Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#e0e0e0] flex items-center justify-center cursor-pointer shadow-sm font-helvetica-bold flex-shrink-0"
            style={{ 
              width: vw(65), 
              height: vw(49),
            }}
          >
            <span className="text-[0.8vw] tracking-widest -rotate-[33deg]">MENU</span>
          </motion.button>

          {/* First Paragraph */}
          <div 
            className="font-noto text-justify overflow-hidden flex-shrink-0"
            style={{ 
              width: vw(340), 
              height: vw(65), 
              fontSize: vw(10.5),
              lineHeight: 1.4
            }}
          >
            {textContent}
          </div>

          {/* Second Paragraph */}
          <div 
            className="font-noto text-justify overflow-hidden flex-shrink-0"
            style={{ 
              width: vw(340), 
              height: vw(65), 
              fontSize: vw(10.5),
              lineHeight: 1.4
            }}
          >
            {textContent}
          </div>
        </div>

        {/* Bottom Group: Title and Images */}
        <div className="absolute bottom-0 left-0 w-full">
          {/* Large Title Section */}
          <div 
            className="overflow-visible flex items-end"
            style={{ 
              marginLeft: vw(25), 
              marginRight: vw(-1.5),
              marginBottom: vw(5),
              height: vw(180)
            }}
          >
            <motion.h1 
              className="font-condensed-black leading-[0.75] whitespace-nowrap w-full flex justify-center"
              style={{ 
                fontSize: vw(210),
                transform: "scaleY(0.90)",
                transformOrigin: "left bottom",
                paddingBottom: vw(10),
                // 使用 gap 控制间距，支持小数。如果需要负间距，请在下方的 motion.span 中使用 marginRight
                gap: vw(0) 
              }}
            >
              {"Flea-Market-001".split("").map((char, i) => (
                <motion.span 
                  key={i}
                  initial={{ y: "20%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    duration: 1, 
                    delay: i * 0.02, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  style={{ 
                    display: "inline-block",
                    // 针对第二个 "0" (索引 13) 进行字间距微调，让后面的 "1" 靠得更近
                    marginRight: i === 13 ? vw(-8) : 0
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* Infinite Image Carousel */}
          <div className="relative w-full overflow-hidden" style={{ paddingBottom: vw(16) }}>
            <motion.div 
              className="flex" 
              style={{ gap: vw(16) }}
              animate={{ x: [0, `calc(-${vw(288 * images.length)} - ${vw(16 * images.length)})`] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {scrollImages.map((src, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 bg-[#00a0e9] group relative"
                  style={{ 
                    width: vw(288), 
                    height: vw(162),
                    borderTopLeftRadius: vw(8),
                    borderBottomRightRadius: vw(8),
                    overflow: "hidden"
                  }}
                >
                  <img 
                    src={src} 
                    alt={`Project ${i + 1}`} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#00a0e9]/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative elements to match the "dirty" look of the scan */}
      <div className="fixed top-[10vw] left-[20vw] w-[0.1vw] h-[0.1vw] bg-black rounded-full opacity-20" />
      <div className="fixed bottom-[20vw] right-[30vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-30" />
      <div className="fixed top-[30vw] left-[10vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-10" />
    </div>
  );
}
