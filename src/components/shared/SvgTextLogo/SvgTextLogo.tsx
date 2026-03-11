import React from 'react';

export interface SvgTextLogoProps {
  text?: string;
  className?: string;
  textClassName?: string;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  fill?: string;
  dominantBaseline?: 'auto' | 'inherit' | 'alphabetic' | 'hanging' | 'ideographic' | 'mathematical' | 'text-before-edge' | 'middle' | 'central' | 'text-after-edge' | 'use-script' | 'no-change' | 'reset-size';
}

const SvgTextLogo = React.forwardRef<SVGSVGElement, SvgTextLogoProps>(
  (
    {
      text = 'Webild',
      className = '',
      textClassName = '',
      fontSize = 24,
      fontWeight = 700,
      letterSpacing = 0,
      fill = 'currentColor',
      dominantBaseline = 'middle',
    },
    ref,
  ) => {
    return (
      <svg
        ref={ref}
        className={className}
        viewBox={`0 0 ${text.length * fontSize * 0.6} ${fontSize * 1.5}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline={dominantBaseline}
          className={textClassName}
          fontSize={fontSize}
          fontWeight={fontWeight}
          letterSpacing={letterSpacing}
          fill={fill}
        >
          {text}
        </text>
      </svg>
    );
  },
);

SvgTextLogo.displayName = 'SvgTextLogo';

export default SvgTextLogo;