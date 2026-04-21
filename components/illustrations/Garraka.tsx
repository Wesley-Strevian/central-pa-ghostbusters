import { cn } from '@/lib/utils';

// Garraka — transformative fan-homage of the ice demon from Frozen Empire.
// Original vector silhouette.
export function Garraka({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 520" className={cn('', className)} aria-hidden>
      <defs>
        <linearGradient id="gk-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72C4F0" />
          <stop offset="30%" stopColor="#2D68A8" />
          <stop offset="70%" stopColor="#10295A" />
          <stop offset="100%" stopColor="#02081A" />
        </linearGradient>
        <linearGradient id="gk-horn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCF3FF" />
          <stop offset="40%" stopColor="#7FB4E0" />
          <stop offset="100%" stopColor="#16365C" />
        </linearGradient>
        <radialGradient id="gk-eye" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#A3E8FF" />
          <stop offset="75%" stopColor="#1490E0" />
          <stop offset="100%" stopColor="#041F40" />
        </radialGradient>
        <radialGradient id="gk-aura" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#86D4FF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#86D4FF" stopOpacity="0" />
        </radialGradient>
        <filter id="gk-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Aura */}
      <ellipse cx="180" cy="260" rx="180" ry="250" fill="url(#gk-aura)" />

      {/* ---- BACK HORNS (behind head, curving up and out) ---- */}
      <g>
        {/* Far-left, tall spike */}
        <path
          d="M96 140 Q80 40 60 8 Q108 52 118 150 Z"
          fill="url(#gk-horn)"
        />
        {/* Left outer curl */}
        <path
          d="M112 126 Q86 72 70 38 Q120 74 140 140 Z"
          fill="url(#gk-horn)"
        />
        {/* Left inner spike */}
        <path
          d="M132 108 Q122 50 112 20 Q144 62 156 118 Z"
          fill="url(#gk-horn)"
        />
        {/* Center-left upright */}
        <path
          d="M158 96 Q154 28 160 6 Q172 32 178 108 Z"
          fill="url(#gk-horn)"
        />
        {/* Center-right upright */}
        <path
          d="M200 96 Q204 28 198 6 Q186 32 182 108 Z"
          fill="url(#gk-horn)"
        />
        {/* Right inner spike */}
        <path
          d="M228 108 Q238 50 248 20 Q216 62 204 118 Z"
          fill="url(#gk-horn)"
        />
        {/* Right outer curl */}
        <path
          d="M248 126 Q274 72 290 38 Q240 74 220 140 Z"
          fill="url(#gk-horn)"
        />
        {/* Far-right tall spike */}
        <path
          d="M264 140 Q280 40 300 8 Q252 52 242 150 Z"
          fill="url(#gk-horn)"
        />
        {/* Horn ridges */}
        <g stroke="#0A1C3A" strokeWidth="0.6" fill="none" opacity="0.55">
          <path d="M102 130 L110 110" />
          <path d="M130 112 L136 92" />
          <path d="M160 90 L162 72" />
          <path d="M198 90 L196 72" />
          <path d="M228 112 L222 92" />
          <path d="M256 130 L250 110" />
        </g>
      </g>

      {/* ---- HEAD / SKULL ---- */}
      <path
        d="M112 150 Q150 108 180 108 Q210 108 248 150 Q266 200 248 246 Q210 286 180 286 Q150 286 112 246 Q94 200 112 150 Z"
        fill="url(#gk-body)"
      />

      {/* Forehead plate */}
      <path
        d="M134 160 Q180 140 226 160 Q230 184 224 202 Q180 188 136 202 Q130 184 134 160 Z"
        fill="#0A1A38"
        opacity="0.55"
      />

      {/* Cracks of ice on face */}
      <g stroke="#C5E9FF" strokeWidth="1" opacity="0.6" fill="none">
        <path d="M120 192 L110 210 L118 224 L106 240" />
        <path d="M240 192 L250 208 L242 222 L254 238" />
        <path d="M142 258 L148 268 L140 276" />
        <path d="M220 258 L214 268 L222 276" />
      </g>

      {/* ---- FOUR EYES (glowing) ---- */}
      <g filter="url(#gk-glow)">
        <ellipse cx="144" cy="188" rx="14" ry="7" fill="#B8E8FF" />
        <ellipse cx="170" cy="186" rx="12" ry="6" fill="#B8E8FF" />
        <ellipse cx="194" cy="186" rx="12" ry="6" fill="#B8E8FF" />
        <ellipse cx="220" cy="188" rx="14" ry="7" fill="#B8E8FF" />
      </g>
      <g>
        <ellipse cx="144" cy="188" rx="10" ry="4" fill="url(#gk-eye)">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.1s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="170" cy="186" rx="8" ry="3.5" fill="url(#gk-eye)">
          <animate attributeName="opacity" values="0.85;1;0.85" dur="2.4s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="194" cy="186" rx="8" ry="3.5" fill="url(#gk-eye)">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.2s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="220" cy="188" rx="10" ry="4" fill="url(#gk-eye)">
          <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" />
        </ellipse>
        {/* Eye core sparkles */}
        <circle cx="146" cy="186" r="1.5" fill="#ffffff" />
        <circle cx="172" cy="184" r="1.2" fill="#ffffff" />
        <circle cx="196" cy="184" r="1.2" fill="#ffffff" />
        <circle cx="222" cy="186" r="1.5" fill="#ffffff" />
      </g>

      {/* ---- FANGED JAW ---- */}
      <path
        d="M128 248 Q180 296 232 248 L228 262 L214 274 L208 266 L198 276 L188 266 L180 276 L172 266 L162 276 L152 266 L146 274 L132 262 Z"
        fill="#050E22"
      />
      {/* Teeth edges */}
      <g stroke="#C5E9FF" strokeWidth="1.3" fill="none" opacity="0.85">
        <path d="M140 254 L146 272" />
        <path d="M156 258 L162 276" />
        <path d="M172 260 L178 278" />
        <path d="M188 260 L194 278" />
        <path d="M204 258 L210 276" />
        <path d="M220 254 L214 272" />
      </g>

      {/* ---- SHOULDER PAULDRONS (ornate icy) ---- */}
      <path
        d="M76 290 Q116 266 160 284 Q150 308 118 322 Q86 322 76 290 Z"
        fill="url(#gk-body)"
      />
      <path
        d="M284 290 Q244 266 200 284 Q210 308 242 322 Q274 322 284 290 Z"
        fill="url(#gk-body)"
      />
      {/* Shoulder spikes */}
      <path d="M86 290 L80 266 L96 286 Z" fill="url(#gk-horn)" />
      <path d="M112 276 L108 254 L122 276 Z" fill="url(#gk-horn)" />
      <path d="M274 290 L280 266 L264 286 Z" fill="url(#gk-horn)" />
      <path d="M248 276 L252 254 L238 276 Z" fill="url(#gk-horn)" />

      {/* ---- TORSO / ROBED BODY (lanky) ---- */}
      <path
        d="M118 314 Q92 440 80 500 L120 488 L130 506 L160 494 L180 510 L200 494 L230 506 L240 488 L280 500 Q268 440 242 314 Z"
        fill="url(#gk-body)"
      />

      {/* Chest sigil */}
      <g opacity="0.85">
        <circle cx="180" cy="370" r="24" fill="none" stroke="#9DD8FF" strokeWidth="1.5" />
        <circle cx="180" cy="370" r="14" fill="none" stroke="#9DD8FF" strokeWidth="1" />
        <line x1="180" y1="348" x2="180" y2="392" stroke="#9DD8FF" strokeWidth="1.2" />
        <line x1="158" y1="370" x2="202" y2="370" stroke="#9DD8FF" strokeWidth="1.2" />
        <line x1="164" y1="354" x2="196" y2="386" stroke="#9DD8FF" strokeWidth="1" />
        <line x1="196" y1="354" x2="164" y2="386" stroke="#9DD8FF" strokeWidth="1" />
        <circle cx="180" cy="370" r="3" fill="#DCF3FF" />
      </g>

      {/* Robe folds */}
      <path d="M130 370 Q130 420 110 480" stroke="#0A1D40" strokeWidth="1.5" fill="none" opacity="0.45" />
      <path d="M230 370 Q230 420 250 480" stroke="#0A1D40" strokeWidth="1.5" fill="none" opacity="0.45" />

      {/* ---- ICICLES at hem ---- */}
      <g fill="url(#gk-horn)" opacity="0.9">
        <polygon points="92,498 96,522 100,498" />
        <polygon points="124,500 128,528 132,500" />
        <polygon points="152,502 156,520 160,502" />
        <polygon points="188,502 192,526 196,502" />
        <polygon points="220,500 224,522 228,500" />
        <polygon points="248,502 252,520 256,502" />
      </g>

      {/* Frost particles */}
      <g fill="#C5E9FF">
        <circle cx="48" cy="320" r="2" opacity="0.7">
          <animate attributeName="opacity" values="0.2;0.9;0.2" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="316" cy="300" r="1.5" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="70" cy="400" r="1" opacity="0.6">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="290" cy="440" r="1.5" opacity="0.55">
          <animate attributeName="opacity" values="0.2;0.9;0.2" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}
