import { useId } from 'react';

/**
 * Reusable artistic white, ice-blue, and royal-blue decorative elements
 * faithfully recreating the reference hero's silk ribbons, botanical leaves,
 * dot grids, glowing concentric portrait rings, and layered flowing waves.
 */

interface BotanicalSprigProps {
  className?: string;
  flip?: boolean;
  variant?: 'tall' | 'soft';
}

export function BotanicalSprig({
  className = '',
  flip = false,
  variant = 'tall',
}: BotanicalSprigProps) {
  const uid = useId().replace(/:/g, '');
  const leafGradId = `leaf-grad-${uid}`;
  const transform = flip ? 'scale(-1, 1)' : undefined;

  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform }}
    >
      <defs>
        <linearGradient id={leafGradId} x1="0" y1="0" x2="220" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F96FF" stopOpacity="0.58" />
          <stop offset="0.55" stopColor="#8EBEFF" stopOpacity="0.45" />
          <stop offset="1" stopColor="#DCEAFF" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {variant === 'soft' ? (
        <>
          <path
            d="M28 248C50 184 96 112 178 24"
            stroke="#0866F5"
            strokeOpacity="0.38"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M52 198C26 178 14 150 22 122C46 138 60 166 52 198Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M74 162C104 156 132 164 150 182C122 188 94 180 74 162Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <path
            d="M92 132C66 112 56 84 62 58C88 74 100 102 92 132Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.26"
            strokeWidth="1"
          />
          <path
            d="M118 98C148 92 174 96 194 112C168 120 140 116 118 98Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <path
            d="M140 68C124 44 120 22 128 8C144 22 150 44 140 68Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.26"
            strokeWidth="1"
          />
        </>
      ) : (
        <>
          <path
            d="M22 252C48 184 96 108 188 20"
            stroke="#0866F5"
            strokeOpacity="0.45"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M52 198C26 184 10 156 14 128C38 140 54 166 52 198Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <path
            d="M72 164C102 158 134 168 154 190C124 194 94 184 72 164Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.3"
            strokeWidth="1.1"
          />
          <path
            d="M92 132C64 114 52 86 58 58C84 74 98 102 92 132Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.3"
            strokeWidth="1.1"
          />
          <path
            d="M118 98C150 92 178 98 198 116C170 124 140 118 118 98Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          <path
            d="M138 72C120 48 114 26 122 10C140 24 148 48 138 72Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <path
            d="M158 48C178 40 198 40 212 52C194 64 174 64 158 48Z"
            fill={`url(#${leafGradId})`}
            stroke="#0866F5"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path d="M52 198L28 152" stroke="#0866F5" strokeOpacity="0.26" strokeWidth="0.9" />
          <path d="M72 164L126 178" stroke="#0866F5" strokeOpacity="0.26" strokeWidth="0.9" />
          <path d="M92 132L70 84" stroke="#0866F5" strokeOpacity="0.26" strokeWidth="0.9" />
          <path d="M118 98L170 108" stroke="#0866F5" strokeOpacity="0.26" strokeWidth="0.9" />
        </>
      )}
    </svg>
  );
}

interface DottedPatternProps {
  className?: string;
  cols?: number;
  rows?: number;
  gap?: number;
  radius?: number;
  color?: string;
  opacity?: number;
}

export function DottedPattern({
  className = '',
  cols = 4,
  rows = 4,
  gap = 18,
  radius = 3,
  color = '#0866F5',
  opacity = 0.72,
}: DottedPatternProps) {
  const width = (cols - 1) * gap + radius * 2;
  const height = (rows - 1) * gap + radius * 2;
  const dots: { cx: number; cy: number; key: string }[] = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      dots.push({
        cx: radius + c * gap,
        cy: radius + r * gap,
        key: `${r}-${c}`,
      });
    }
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {dots.map((d) => (
        <circle key={d.key} cx={d.cx} cy={d.cy} r={radius} fill={color} fillOpacity={opacity} />
      ))}
    </svg>
  );
}

/**
 * Full-page ambient white, ice-blue, and soft blue background.
 */
export function WhiteBluePageBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[linear-gradient(155deg,#EEF5FF_0%,#FFFFFF_36%,#FFFFFF_66%,#EEF5FF_86%,#DCEAFF_100%)]"
    >
      <div className="absolute -top-36 -left-32 w-[56vw] h-[56vw] max-w-[780px] max-h-[780px] rounded-full bg-[radial-gradient(circle,rgba(184,212,255,0.42)_0%,rgba(220,234,255,0.18)_48%,rgba(255,255,255,0)_74%)]" />
      <div className="absolute top-[18%] -right-40 w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] rounded-full bg-[radial-gradient(circle,rgba(8,102,245,0.1)_0%,rgba(184,212,255,0.22)_44%,rgba(255,255,255,0)_74%)]" />
    </div>
  );
}

/**
 * Silky sweeping royal-blue & ice-blue abstract ribbons anchored to the upper-left corner,
 * closely matching the reference composition.
 */
export function UpperLeftRibbons({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const backId = `rib-back-${uid}`;
  const midId = `rib-mid-${uid}`;
  const frontId = `rib-front-${uid}`;
  const crestId = `rib-crest-${uid}`;

  return (
    <svg
      viewBox="0 0 720 340"
      fill="none"
      preserveAspectRatio="xMinYMin slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={backId} x1="0" y1="0" x2="540" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B8D4FF" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#DCEAFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={midId} x1="80" y1="0" x2="490" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0866F5" stopOpacity="0.88" />
          <stop offset="0.52" stopColor="#3B8BFF" stopOpacity="0.72" />
          <stop offset="1" stopColor="#B8D4FF" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={frontId} x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#EEF5FF" stopOpacity="0.86" />
          <stop offset="1" stopColor="#DCEAFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={crestId} x1="60" y1="10" x2="420" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor="#054FD1" />
          <stop offset="0.5" stopColor="#0866F5" />
          <stop offset="1" stopColor="#5AA1FF" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Broad soft translucent silk sweep */}
      <path
        d="M-20 -10H560C450 56 320 112 200 184C108 240 44 282 -20 318V-10Z"
        fill={`url(#${backId})`}
      />
      {/* Rich royal-blue curved upper ribbon */}
      <path
        d="M120 -10H410C348 48 258 92 142 132C176 74 166 28 120 -10Z"
        fill={`url(#${midId})`}
      />
      {/* Deep royal accent fold */}
      <path
        d="M142 132C228 98 318 62 390 -6C332 76 238 118 142 132Z"
        fill={`url(#${crestId})`}
      />
      {/* White silky inner ribbon edge */}
      <path
        d="M-20 -10H208C194 46 136 108 58 146C22 164 -2 178 -20 192V-10Z"
        fill={`url(#${frontId})`}
      />
      {/* Crisp silky white rim highlight */}
      <path
        d="M140 132C232 94 316 54 388 -6"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Secondary upper-left light blue ribbon */}
      <path
        d="M-10 172C68 124 164 114 252 128C164 152 84 186 -10 242V172Z"
        fill="#DCEAFF"
        fillOpacity="0.72"
      />
    </svg>
  );
}

/**
 * Luminous layered royal-blue, ice-blue, and silky white waves spanning the full bottom width,
 * closely matching the glowing wave crests from the reference image.
 */
export function LayeredBottomWaves({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const royalLeftId = `wave-rl-${uid}`;
  const iceMidId = `wave-im-${uid}`;
  const royalFrontId = `wave-rf-${uid}`;
  const glowLineId = `wave-gl-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className={`w-[104%] -ml-[2%] ${compact ? 'h-20 sm:h-28 md:h-36' : 'h-24 sm:h-32 md:h-44 lg:h-48'} block`}
      >
        <defs>
          <linearGradient id={royalLeftId} x1="0" y1="80" x2="620" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0866F5" />
            <stop offset="0.58" stopColor="#2B84FF" stopOpacity="0.88" />
            <stop offset="1" stopColor="#DCEAFF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={iceMidId} x1="0" y1="60" x2="1440" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EEF5FF" stopOpacity="0.85" />
            <stop offset="0.48" stopColor="#B8D4FF" stopOpacity="0.72" />
            <stop offset="1" stopColor="#4A97FF" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id={royalFrontId} x1="0" y1="120" x2="1440" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B8CFF" />
            <stop offset="0.34" stopColor="#77B1FF" />
            <stop offset="0.68" stopColor="#0866F5" />
            <stop offset="1" stopColor="#0551CC" />
          </linearGradient>
          <linearGradient id={glowLineId} x1="0" y1="150" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="0.32" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="0.68" stopColor="#DCEAFF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Left sweeping royal-blue accent wave */}
        <path
          className="animate-wave-slow origin-center"
          d="M0 98C124 88 262 128 418 168C516 192 612 204 716 208V240H0V98Z"
          fill={`url(#${royalLeftId})`}
        />
        {/* Broad silky ice-blue mid wave rising softly on the right */}
        <path
          className="animate-wave-reverse origin-center"
          d="M0 144C210 108 420 206 720 176C980 150 1190 92 1440 72V240H0V144Z"
          fill={`url(#${iceMidId})`}
        />
        {/* Crisp white silk ribbon separation */}
        <path
          d="M0 162C220 120 460 218 760 174C1040 132 1240 166 1440 126V240H0V162Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
        {/* Rich foreground royal-blue glowing wave */}
        <path
          d="M0 182C260 148 520 232 820 188C1080 150 1268 182 1440 144V240H0V182Z"
          fill={`url(#${royalFrontId})`}
        />
        {/* Luminous white-blue silk edge highlight */}
        <path
          d="M0 162C220 120 460 218 760 174C1040 132 1240 166 1440 126"
          stroke={`url(#${glowLineId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
