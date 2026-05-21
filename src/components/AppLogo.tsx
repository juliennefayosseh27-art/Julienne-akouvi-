import React from 'react';

interface AppLogoProps {
  className?: string;
  showText?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  textColor?: string;
  theme?: 'light' | 'dark';
}

export default function AppLogo({
  className = '',
  showText = true,
  size = 'md',
  textColor = 'text-green-900',
  theme = 'light'
}: AppLogoProps) {
  // Dimensions based on size preset
  const sizeClasses = {
    xs: { icon: 'h-8 w-8', wrap: 'gap-1.5' },
    sm: { icon: 'h-10 w-10', wrap: 'gap-2' },
    md: { icon: 'h-14 w-14', wrap: 'gap-3' },
    lg: { icon: 'h-20 w-20', wrap: 'gap-4' },
    xl: { icon: 'h-32 w-32', wrap: 'gap-5' }
  };

  const activeSize = sizeClasses[size];

  return (
    <div className={`flex items-center ${activeSize.wrap} ${className}`}>
      {/* High-Fidelity Vector Graphic SVG replicating the Jd'Ashop brand identity */}
      <svg
        className={`${activeSize.icon} shrink-0`}
        viewBox="0 0 350 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Gradients for Africa map silhouette & arrow */}
          <linearGradient id="africa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#41a75c" />     {/* Bright green */}
            <stop offset="50%" stopColor="#84cc16" />    {/* Lime green */}
            <stop offset="100%" stopColor="#eab308" />   {/* Golden yellow */}
          </linearGradient>

          <linearGradient id="arrow-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#15803d" />     {/* Dark green */}
            <stop offset="30%" stopColor="#eab308" />    {/* Gold */}
            <stop offset="100%" stopColor="#ea580c" />   {/* Orange */}
          </linearGradient>

          <linearGradient id="cart-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#166534" />     {/* Deep forest green */}
            <stop offset="100%" stopColor="#9a3412" />   {/* Rich clay orange */}
          </linearGradient>

          {/* Shadow effect to match the realistic paper card indent look */}
          <filter id="subtle-shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        <g filter="url(#subtle-shadow)">
          {/* 1. GREEN/ORANGE SHOPPING CART BASE */}
          {/* Main basket structure and bar framework */}
          <path
            d="M 70 80 
               L 125 90 
               C 135 150, 140 190, 150 205 
               C 155 212, 162 215, 175 215 
               L 265 215 
               C 280 215, 288 200, 295 178 
               L 310 110"
            stroke="url(#cart-grad)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cart handle - extending to the left with dynamic curve */}
          <path
            d="M 50 82 Q 72 82, 85 105"
            stroke="#15803d"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Front visual grid-bar of the basket */}
          <path
            d="M 160 180 Q 215 180, 260 180"
            stroke="#15803d"
            strokeWidth="11"
            strokeLinecap="round"
          />

          <path
            d="M 152 135 Q 210 135, 285 135"
            stroke="#166534"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Basket base support strut */}
          <path
            d="M 165 215 L 260 215"
            stroke="#9a3412"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Cart Wheels - styled with thick double contrast circles */}
          {/* Left Wheel */}
          <circle cx="165" cy="270" r="18" fill="#15803d" />
          <circle cx="165" cy="270" r="8" fill="#fefefe" />
          <circle cx="165" cy="270" r="3" fill="#15803d" />

          {/* Right Wheel */}
          <circle cx="245" cy="270" r="18" fill="#9a3412" />
          <circle cx="245" cy="270" r="8" fill="#fefefe" />
          <circle cx="245" cy="270" r="3" fill="#9a3412" />


          {/* 2. SILHOUETTE MAP OF AFRICA (inside the cart basket) */}
          <path
            d="M 195 90 
               C 180 85, 168 90, 165 98 
               C 162 106, 172 118, 175 125 
               C 178 132, 185 142, 192 148 
               C 199 154, 206 168, 208 178 
               C 210 188, 218 195, 222 195 
               C 226 195, 230 186, 234 175
               C 238 164, 244 152, 252 145
               C 260 138, 262 132, 260 125
               C 258 118, 250 115, 245 110
               C 240 105, 242 98, 240 92 
               C 238 86, 228 82, 220 85
               C 212 88, 205 92, 195 90 Z"
            fill="url(#africa-grad)"
            opacity="0.95"
          />

          {/* Small Madagascar silhouette matching the original logo */}
          <path
            d="M 256 168
               C 258 165, 260 167, 260 172
               C 260 177, 257 181, 255 180
               C 253 179, 254 171, 256 168 Z"
            fill="url(#africa-grad)"
          />


          {/* 3. DYNAMIC UPWARD ARROW */}
          {/* Arrow body curve crossing bottom-left over the cart to far top-right */}
          <path
            d="M 125 185
               Q 185 160, 225 125
               Q 265 90, 310 50"
            stroke="url(#arrow-grad)"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />

          {/* Dynamic rising arrowhead pointing to top right */}
          <path
            d="M 285 40 
               L 322 38 
               L 315 75 
               L 302 61 
               L 285 40 Z"
            fill="url(#arrow-grad)"
            stroke="url(#arrow-grad)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Brand Text styled elegantly with identical proportions, matching Jd'Ashop */}
      {showText && (
        <div className="flex flex-col select-none">
          <div className="flex items-center">
            <span className={`font-heading font-black tracking-tight text-2xl md:text-3xl ${textColor}`}>
              Jd’
            </span>
            {/* Crowned/Haloed ‘Å’ matching the customer logo */}
            <span className={`relative font-heading font-black tracking-tight text-2xl md:text-3xl ${textColor}`}>
              A
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-current bg-transparent" />
            </span>
            <span className={`font-heading font-black tracking-tight text-2xl md:text-3xl ${textColor}`}>
              shop
            </span>
          </div>
          <span className={`text-[9px] md:text-[10px] font-extrabold uppercase tracking-[0.22em] ${theme === 'light' ? 'text-green-800' : 'text-green-300'}`}>
            Business Jeunesses d’Afrique
          </span>
        </div>
      )}
    </div>
  );
}
