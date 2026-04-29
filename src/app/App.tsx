import { useState } from 'react';
import React from 'react';
import imgNoise from "../imports/HomePage/61c904db5756d8204d96bc5d66e91c734ec5a34a.png";
import imgPortrait from "../imports/trtrt.png";
import imgBackground from "../imports/ChatGPT_Image_28_avr._2026,_16_22_35.png";
import { Instagram, X } from 'lucide-react';

export default function App() {
  const [showProjects, setShowProjects] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isExploding, setIsExploding] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const getGridCellEffect = (col: number, row: number, totalCols: number, totalRows: number) => {
    const cellX = (col / totalCols) * window.innerWidth;
    const cellY = (row / totalRows) * window.innerHeight;
    const distance = Math.sqrt(
      Math.pow(cellX - mousePos.x, 2) + Math.pow(cellY - mousePos.y, 2)
    );
    const maxDistance = 250;
    const scale = distance < maxDistance ? 1 + (1 - distance / maxDistance) * 1.5 : 1;
    const opacity = distance < maxDistance ? 0.1 + (1 - distance / maxDistance) * 0.4 : 0.1;
    const glow = distance < maxDistance ? (1 - distance / maxDistance) * 10 : 0;
    return { scale, opacity, glow };
  };

  const handleButtonClick = (action: () => void) => {
    setIsExploding(true);
    setTimeout(() => {
      action();
      setIsExploding(false);
    }, 1000);
  };

  const ExplodingText = ({ text }: { text: string }) => {
    if (!isExploding) {
      return <>{text}</>;
    }

    return (
      <span className="relative inline-block">
        {text.split('').map((char, index) => {
          const angle = Math.random() * 360;
          const distance = 150 + Math.random() * 200;
          const x = Math.cos(angle * Math.PI / 180) * distance;
          const y = Math.sin(angle * Math.PI / 180) * distance;

          return (
            <span
              key={index}
              className="inline-block absolute"
              style={{
                animation: 'explode 1s ease-out forwards',
                '--tx': `${x}px`,
                '--ty': `${y}px`,
                left: `${index * (100 / text.length)}%`
              } as React.CSSProperties}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
        <span className="opacity-0">{text}</span>
      </span>
    );
  };

  return (
    <>
    <div className="relative size-full overflow-hidden" onMouseMove={handleMouseMove}>
      {/* Background Image */}
      <img
        alt=""
        className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-out"
        src={imgBackground}
        style={{
          animation: 'pan 30s ease-in-out infinite alternate',
          transform: `translate(${(mousePos.x / window.innerWidth - 0.5) * 20}px, ${(mousePos.y / window.innerHeight - 0.5) * 20}px) scale(1.1)`
        }}
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 size-full" fill="none" preserveAspectRatio="none">
          {/* Interactive Rectangles */}
          {Array.from({ length: 10 }).map((_, col) =>
            Array.from({ length: 9 }).map((_, row) => {
              const effect = getGridCellEffect(col + 0.5, row + 0.5, 10, 9);
              return (
                <rect
                  key={`rect-${col}-${row}`}
                  x={`${(col / 10) * 100}%`}
                  y={`${(row / 9) * 100}%`}
                  width={`${100 / 10}%`}
                  height={`${100 / 9}%`}
                  fill="white"
                  opacity={effect.opacity * 0.05}
                  className="transition-all duration-200 ease-out"
                  style={{
                    filter: effect.glow > 0 ? `drop-shadow(0 0 ${effect.glow}px rgba(255,255,255,0.8))` : 'none'
                  }}
                />
              );
            })
          )}

          {/* Vertical Lines */}
          {Array.from({ length: 11 }).map((_, i) => {
            const lineEffect = getGridCellEffect(i, 4.5, 10, 9);
            return (
              <line
                key={`v-line-${i}`}
                x1={`${(i / 10) * 100}%`}
                y1="0%"
                x2={`${(i / 10) * 100}%`}
                y2="100%"
                stroke="white"
                strokeWidth={1 + lineEffect.scale * 0.5}
                opacity={0.08 + lineEffect.opacity * 0.1}
                className="transition-all duration-200 ease-out"
              />
            );
          })}

          {/* Horizontal Lines */}
          {Array.from({ length: 10 }).map((_, i) => {
            const lineEffect = getGridCellEffect(5, i, 10, 9);
            return (
              <line
                key={`h-line-${i}`}
                x1="0%"
                y1={`${(i / 9) * 100}%`}
                x2="100%"
                y2={`${(i / 9) * 100}%`}
                stroke="white"
                strokeWidth={1 + lineEffect.scale * 0.5}
                opacity={0.08 + lineEffect.opacity * 0.1}
                className="transition-all duration-200 ease-out"
              />
            );
          })}

          {/* Interactive Dots at intersections */}
          {Array.from({ length: 11 }).map((_, col) =>
            Array.from({ length: 10 }).map((_, row) => {
              const effect = getGridCellEffect(col, row, 10, 9);
              return (
                <g key={`dot-group-${col}-${row}`}>
                  {effect.glow > 0 && (
                    <circle
                      cx={`${(col / 10) * 100}%`}
                      cy={`${(row / 9) * 100}%`}
                      r={8 * effect.scale}
                      fill="white"
                      opacity={effect.opacity * 0.1}
                      className="transition-all duration-200 ease-out"
                      style={{
                        filter: `blur(${effect.glow * 0.5}px)`
                      }}
                    />
                  )}
                  <circle
                    cx={`${(col / 10) * 100}%`}
                    cy={`${(row / 9) * 100}%`}
                    r={3 * effect.scale}
                    fill="white"
                    opacity={effect.opacity}
                    className="transition-all duration-200 ease-out"
                  />
                </g>
              );
            })
          )}
        </svg>
      </div>



      {/* Line below header - hidden on mobile */}
      <div className="hidden md:block absolute left-0 right-0 top-[80px] h-[2px] bg-white/30" />

      {/* Vertical line on right side - hidden on mobile/tablet */}
      <div className="hidden xl:block absolute left-1/2 -translate-x-1/2 top-[80px] bottom-0 w-[2px] bg-white/30" />

      {/* Logo placeholder - Top Left */}
      <div className="absolute left-1/2 -translate-x-1/2 top-2 md:top-[14px]">
        <div className="bg-black h-[28px] w-[96px] md:h-[38px] md:w-[128px]" />
      </div>

      {/* Main Content Container */}
      <div className="absolute inset-4 md:left-[86px] md:top-[10px] md:right-[86px] md:bottom-[50px] overflow-auto md:overflow-visible">

        {/* Hero Portrait */}
        <img
          alt="Portrait"
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 w-[400px] h-[500px] md:w-[600px] md:h-[750px] xl:w-[780px] xl:h-[976px] object-cover"
          src={imgPortrait}
        />

        {/* Name - Top Left */}
        <div className="absolute left-0 md:left-[51.5px] top-4 md:top-[50px] font-['Poppins',sans-serif] font-semibold text-[48px] md:text-[64px] xl:text-[84px] text-white leading-[1.2] animate-[fadeSlideIn_1s_ease-out]">
          <p className="mb-0"><ExplodingText text="Lahmane" /></p>
          <p><ExplodingText text="Med" /></p>
        </div>

        {/* Left Navigation Buttons */}
        <div className="absolute left-0 md:left-[51.5px] top-[180px] md:top-[280px] xl:top-[320px] flex flex-col gap-[7px] w-[180px] md:w-[200px] xl:w-[239px]">
          <button
            onClick={() => handleButtonClick(() => {})}
            className="bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors py-[8px] md:py-[10px] cursor-pointer"
          >
            <p className="font-['Poppins',sans-serif] text-[20px] md:text-[24px] xl:text-[28px] text-white text-center">Blog</p>
          </button>
          <button
            onClick={() => handleButtonClick(() => {
              window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
              });
            })}
            className="bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors py-[8px] md:py-[10px] cursor-pointer"
          >
            <p className="font-['Poppins',sans-serif] text-[20px] md:text-[24px] xl:text-[28px] text-white text-center">Contact me</p>
          </button>
        </div>

        {/* Separator line 1 */}
        <div className="hidden md:block absolute left-0 md:left-[51.5px] right-0 md:right-[51.5px] top-[400px] md:top-[480px] xl:top-[560px] h-[2px] bg-white/30" />

        {/* High fidelity label */}
        <p className="absolute left-0 md:left-[51.5px] top-[360px] md:top-[440px] xl:top-[555px] font-['Poppins',sans-serif] text-[28px] md:text-[36px] xl:text-[46px] text-white whitespace-nowrap animate-[fadeSlideIn_1.2s_ease-out]">
          <ExplodingText text="High fidelity" />
        </p>

        {/* UX DESIGNER */}
        <p className="absolute left-0 md:left-[51px] top-[390px] md:top-[470px] xl:top-[605px] font-['Poppins',sans-serif] font-semibold text-[42px] md:text-[60px] xl:text-[90px] text-white leading-[1.2] max-w-[90%] md:max-w-[600px] xl:w-[838px] animate-[fadeSlideIn_1.4s_ease-out] whitespace-nowrap">
          <ExplodingText text="UI UX DESIGNER" />
        </p>

        {/* Separator line 2 */}
        <div className="hidden md:block absolute left-0 md:lef-[51.5px] right-0 md:right-[51.5px] top-[520px] md:top-[600px] xl:top-[700px] h-[2px] bg-white/30" />

        {/* Download CV Button */}
        <button
          onClick={() => handleButtonClick(() => {})}
          className="absolute left-0 md:left-[51.5px] top-[530px] md:top-[610px] xl:top-[700px] w-full md:w-[400px] xl:w-[460px] h-[80px] md:h-[100px] xl:h-[140px] bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors px-[10px] py-[7px] flex items-center justify-center cursor-pointer"
        >
          <p className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[48px] xl:text-[60px] text-white whitespace-nowrap">Download CV</p>
        </button>

        {/* Vertical separator between Download CV and Description */}
        <div className="hidden xl:block absolute left-1/2 -translate-x-1/2 top-[700px] h-[140px] w-[2px] bg-white/30" />

        {/* Description Text */}
        <div className="hidden xl:flex absolute right-[51.5px] top-[700px] w-[320px] h-[140px] flex items-start pt-[12px] pr-[15px]">
          <p className="font-['Poppins',sans-serif] text-[17px] xl:text-[17px] text-white leading-[1.5] text-left">
            <ExplodingText text="Bridging Digital Art & UI UX." /><br />
            <ExplodingText text="I transform complex ideas into impactful visual identities and seamless digital interfaces." />
          </p>
        </div>

        {/* Separator line 3 */}
        <div className="hidden md:block absolute left-0 md:left-[51.5px] right-0 md:right-[51.5px] top-[770px] md:top-[870px] xl:top-[840px] h-[2px] bg-white/30" />

        {/* Vertical separator in footer frame */}
        <div className="hidden xl:block absolute left-1/2 -translate-x-1/2 top-[840px] h-[80px] w-[2px] bg-white/30" />

        {/* Project Counter - 003 */}
        <p className="hidden xl:block absolute right-[51.5px] top-[580px] font-['Poppins',sans-serif] font-semibold text-[90px] text-white whitespace-nowrap animate-[fadeIn_2s_ease-out]">
          <ExplodingText text="003" />
        </p>

        {/* Right Navigation Buttons */}
        <div className="absolute right-0 md:right-auto md:left-[51.5px] xl:left-[1046.5px] top-[280px] md:top-[780px] xl:top-[170px] flex flex-col gap-[7px] w-[180px] md:w-[200px] xl:w-[239px]">
          <button
            onClick={() => handleButtonClick(() => {})}
            className="bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors py-[8px] md:py-[10px] cursor-pointer"
          >
            <p className="font-['Poppins',sans-serif] text-[20px] md:text-[24px] xl:text-[28px] text-white text-center">About</p>
          </button>
          <button
            onClick={() => handleButtonClick(() => {})}
            className="bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors py-[8px] md:py-[10px] cursor-pointer"
          >
            <p className="font-['Poppins',sans-serif] text-[20px] md:text-[24px] xl:text-[28px] text-white text-center">Experience</p>
          </button>
          <button
            onClick={() => handleButtonClick(() => setShowProjects(true))}
            className="bg-[rgba(0,0,0,0.54)] hover:bg-[#B7553D] transition-colors py-[8px] md:py-[10px] cursor-pointer"
          >
            <p className="font-['Poppins',sans-serif] text-[20px] md:text-[24px] xl:text-[28px] text-white text-center">Project</p>
          </button>
        </div>

        {/* Social Media Section */}
        <div className="absolute left-0 md:left-[51.5px] top-[780px] md:top-[900px] xl:top-[870px] flex flex-col md:flex-row items-start gap-[20px] md:gap-[40px] xl:gap-[100px]">
          {/* Social Media 2 */}
          <a href="https://www.instagram.com/lahmane" target="_blank" rel="noopener noreferrer" className="flex items-center gap-[10px] hover:opacity-80 transition-opacity cursor-pointer">
            <Instagram className="w-[24px] h-[24px] md:w-[30px] md:h-[30px] text-white" />
            <p className="font-['Poppins',sans-serif] font-semibold text-[14px] md:text-[16px] xl:text-[18px] text-white whitespace-nowrap">Lahmane</p>
          </a>
        </div>

        {/* Contact Info */}
        <div className="absolute left-0 md:left-auto md:right-[51.5px] top-[880px] md:top-[900px] xl:top-[860px] flex flex-col md:flex-row gap-[20px] md:gap-[30px] xl:gap-[54px] font-['Poppins',sans-serif] font-semibold text-[14px] md:text-[16px] xl:text-[18px] text-white">
          {/* Email */}
          <a href="mailto:Lamanemed@gmail.com" className="flex flex-col gap-[4px] items-start hover:opacity-80 transition-opacity cursor-pointer">
            <p>Email</p>
            <p className="text-[12px] md:text-[14px] xl:text-[16px]">Lamanemed@gmail.com</p>
          </a>
          {/* Phone */}
          <a href="tel:+33074538607" className="flex flex-col gap-[4px] items-start hover:opacity-80 transition-opacity cursor-pointer">
            <p>Phone</p>
            <p className="text-[12px] md:text-[14px] xl:text-[16px]">+33 07 45 38 60 75</p>
          </a>
          {/* Location */}
          <div className="flex flex-col gap-[4px] items-start">
            <p>Based in</p>
            <p className="text-[12px] md:text-[14px] xl:text-[16px]">France</p>
          </div>
        </div>

      </div>
    </div>

    {/* Projects Page Overlay */}
    {showProjects && (
      <div className="fixed inset-0 z-50 bg-white overflow-auto">
        {/* Close Button */}
        <button
          onClick={() => setShowProjects(false)}
          className="absolute top-4 right-4 md:top-8 md:right-8 bg-black/10 hover:bg-[#B7553D] p-2 md:p-3 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 md:w-6 md:h-6 text-black" />
        </button>

        {/* Page Title */}
        <div className="absolute top-4 left-4 md:top-8 md:left-8">
          <h1 className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[40px] xl:text-[48px] text-black">
            Project Page
          </h1>
        </div>
      </div>
    )}
    </>
  );
}
