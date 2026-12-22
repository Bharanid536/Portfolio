import React, { useId } from 'react';

const BRUSH_FRAME_SRC = '/assets/aistudio/capture_20261220211502442_91475be5.bmp';

interface HeroBrushPortraitProps {
  src: string;
  alt: string;
  monogram: string;
  hasError: boolean;
  onError: () => void;
}

export const HeroBrushPortrait: React.FC<HeroBrushPortraitProps> = ({
  src,
  alt,
  monogram,
  hasError,
  onError,
}) => {
  const rawId = useId();
  const id = rawId.replace(/:/g, '');
  const maskFilterId = `brush-mask-filter-${id}`;
  const brushMaskId = `brush-mask-${id}`;

  return (
    <div className="animate-hero-portrait flex justify-center lg:col-span-5 lg:justify-end">
      <div className="animate-float-gentle group relative h-[444px] w-[310px] sm:h-[529px] sm:w-[370px] lg:h-[538px] lg:w-[376px] xl:h-[644px] xl:w-[450px]">
        {/* Hero portrait clipped directly inside the exact textured brush-stroke shape with no border */}
        <svg
          viewBox="0 0 386 552"
          className="relative h-full w-full overflow-visible"
          role="img"
          aria-label={alt}
        >
          <defs>
            {/* Converts the painted brush shape into an exact luminance mask (white = visible, black = transparent) */}
            <filter
              id={maskFilterId}
              x="-2%"
              y="-2%"
              width="104%"
              height="104%"
              colorInterpolationFilters="sRGB"
            >
              <feColorMatrix
                type="matrix"
                values="0 -0.71 -0.71 0 1.33
                        0 -0.71 -0.71 0 1.33
                        0 -0.71 -0.71 0 1.33
                        0  0     0    0 1"
              />
            </filter>

            <mask id={brushMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="386" height="552">
              <image
                href={BRUSH_FRAME_SRC}
                x="0"
                y="0"
                width="386"
                height="552"
                preserveAspectRatio="none"
                filter={`url(#${maskFilterId})`}
              />
            </mask>
          </defs>

          <g mask={`url(#${brushMaskId})`}>
            {/* Seamless white fill matching the studio portrait background */}
            <rect x="0" y="0" width="386" height="552" fill="#FFFFFF" />

            {!hasError ? (
              <image
                href={src}
                x="-36"
                y="10"
                width="458"
                height="532"
                preserveAspectRatio="xMidYMid slice"
                onError={onError}
                className="transition-transform duration-500 ease-out origin-center [transform-box:fill-box] group-hover:scale-[1.04]"
              />
            ) : (
              <>
                <rect x="0" y="0" width="386" height="552" fill="#0A0A0F" />
                <text
                  x="193"
                  y="296"
                  textAnchor="middle"
                  fill="#00A3FE"
                  fontSize="84"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {monogram}
                </text>
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};
