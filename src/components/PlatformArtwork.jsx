import Image from "next/image";

function FleetArtwork() {
  return (
    <svg
      viewBox="0 0 320 280"
      className="h-full w-full max-w-[290px]"
      fill="none"
      role="img"
      aria-label="Fleet Management illustration"
    >
      {/* Subtle architectural base plane */}
      <path
        d="M160 226L46 164L160 102L274 164L160 226Z"
        fill="#ECE6DA"
        stroke="#DDD5C5"
        strokeWidth="1.2"
      />
      {/* Inner route grid lines */}
      <path
        d="M103 195L217 133M84 185L198 123M122 205L236 143"
        stroke="#DDD5C5"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />

      {/* GPS route curve in burnished gold */}
      <path
        d="M74 176C106 160 124 178 164 156C204 134 214 146 248 126"
        stroke="#A8761A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />

      {/* Origin waypoint */}
      <circle cx="74" cy="176" r="8" fill="#F6F3EC" stroke="#A8761A" strokeWidth="2" />
      <circle cx="74" cy="176" r="3" fill="#A8761A" />

      {/* Mid waypoint */}
      <circle cx="164" cy="156" r="6" fill="#E2B959" stroke="#12110F" strokeWidth="1.6" />

      {/* Destination pin */}
      <path
        d="M248 126C248 126 236 111 236 101C236 94.3726 241.373 89 248 89C254.627 89 260 94.3726 260 101C260 111 248 126 248 126Z"
        fill="#12110F"
      />
      <circle cx="248" cy="101" r="4.5" fill="#E2B959" />

      {/* Layered compliance document plates (back-left) */}
      <g>
        <rect
          x="36"
          y="42"
          width="82"
          height="62"
          rx="8"
          fill="#E5DFD3"
          stroke="#CFC6B4"
          strokeWidth="1.2"
        />
        <rect
          x="46"
          y="50"
          width="82"
          height="62"
          rx="8"
          fill="#FDFCFA"
          stroke="#D7CEBC"
          strokeWidth="1.3"
        />
        <rect x="56" y="62" width="38" height="4.5" rx="2.25" fill="#12110F" />
        <rect x="56" y="73" width="56" height="3.5" rx="1.75" fill="#CEC5B3" />
        <rect x="56" y="82" width="46" height="3.5" rx="1.75" fill="#CEC5B3" />
        <rect x="56" y="91" width="30" height="3.5" rx="1.75" fill="#E2B959" />
        {/* Verification seal */}
        <circle cx="111" cy="64" r="7" fill="#A8761A" />
        <path
          d="M107.8 64L110.1 66.3L114.5 61.9"
          stroke="#FDFCFA"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Minimalist isometric transport truck */}
      <g>
        {/* Soft flat ground shadow */}
        <path
          d="M108 166L176 128L218 151L150 189L108 166Z"
          fill="#12110F"
          fillOpacity="0.12"
        />

        {/* Trailer body */}
        <path
          d="M106 118L162 87L196 106L140 137L106 118Z"
          fill="#E5DFD3"
          stroke="#12110F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M106 118L140 137V170L106 151V118Z"
          fill="#2A2620"
          stroke="#12110F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M140 137L196 106V139L140 170V137Z"
          fill="#12110F"
          stroke="#12110F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Gold livery stripe on trailer */}
        <path
          d="M144 150L192 123V129L144 156V150Z"
          fill="#E2B959"
        />

        {/* Truck cab */}
        <path
          d="M174 139L198 126L216 136L192 149L174 139Z"
          fill="#E2B959"
          stroke="#12110F"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M174 139L192 149V169L174 159V139Z"
          fill="#A8761A"
          stroke="#12110F"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M192 149L216 136V156L192 169V149Z"
          fill="#12110F"
          stroke="#12110F"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Windshield */}
        <path
          d="M196 148L212 139V148L196 157V148Z"
          fill="#E5DFD3"
        />

        {/* Wheels */}
        <ellipse cx="122" cy="162" rx="7" ry="9" fill="#12110F" stroke="#E5DFD3" strokeWidth="1.5" />
        <ellipse cx="122" cy="162" rx="2.5" ry="3.2" fill="#E2B959" />
        <ellipse cx="154" cy="166" rx="7" ry="9" fill="#12110F" stroke="#E5DFD3" strokeWidth="1.5" />
        <ellipse cx="154" cy="166" rx="2.5" ry="3.2" fill="#E2B959" />
        <ellipse cx="204" cy="165" rx="7" ry="9" fill="#12110F" stroke="#E5DFD3" strokeWidth="1.5" />
        <ellipse cx="204" cy="165" rx="2.5" ry="3.2" fill="#E2B959" />
      </g>

      {/* Secondary small telemetry plate (bottom-right) */}
      <g>
        <rect
          x="198"
          y="188"
          width="88"
          height="50"
          rx="8"
          fill="#12110F"
        />
        <circle cx="215" cy="205" r="4" fill="#E2B959" />
        <rect x="226" y="202.5" width="46" height="4.5" rx="2.25" fill="#E5DFD3" fillOpacity="0.85" />
        <rect x="211" y="217" width="20" height="8" rx="3" fill="#2A2620" />
        <rect x="236" y="217" width="38" height="8" rx="3" fill="#A8761A" />
      </g>
    </svg>
  );
}

function ServiceDeskArtwork() {
  const waveBars = [
    18, 28, 42, 30, 56, 44, 64, 38, 52, 26, 40, 22, 32, 16,
  ];

  return (
    <svg
      viewBox="0 0 320 280"
      className="h-full w-full max-w-[290px]"
      fill="none"
      role="img"
      aria-label="Service Desk Call Intelligence illustration"
    >
      {/* Concentric acoustic ring geometry */}
      <circle cx="160" cy="108" r="80" stroke="#E5DFD3" strokeWidth="1.2" />
      <circle
        cx="160"
        cy="108"
        r="62"
        stroke="#D4C9B6"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      <circle cx="160" cy="108" r="44" fill="#12110F" />
      <circle cx="160" cy="108" r="38" stroke="#E2B959" strokeWidth="1.4" strokeOpacity="0.7" />

      {/* Minimalist headset / voice channel emblem inside center disc */}
      <path
        d="M144 108V105C144 96.1634 151.163 89 160 89C168.837 89 176 96.1634 176 105V108"
        stroke="#E2B959"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="139" y="106" width="9" height="16" rx="4.5" fill="#FDFCFA" />
      <rect x="172" y="106" width="9" height="16" rx="4.5" fill="#FDFCFA" />
      <path
        d="M176 118V122C176 125.866 172.866 129 169 129H162"
        stroke="#E2B959"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="160" cy="129" r="3.2" fill="#E2B959" />

      {/* Orbiting acoustic nodes */}
      <circle cx="98" cy="68" r="5" fill="#A8761A" />
      <circle cx="228" cy="78" r="4" fill="#E2B959" stroke="#12110F" strokeWidth="1.4" />
      <circle cx="88" cy="144" r="3.5" fill="#2A2620" />

      {/* Left waveform bars */}
      <g>
        {waveBars.slice(0, 7).map((h, i) => (
          <rect
            key={`l-${i}`}
            x={42 + i * 9}
            y={108 - h / 2}
            width="4.5"
            height={h}
            rx="2.25"
            fill={i % 2 === 0 ? "#A8761A" : "#2A2620"}
            fillOpacity={i === 6 ? 0.95 : 0.72}
          />
        ))}
      </g>

      {/* Right waveform bars */}
      <g>
        {waveBars.slice(7).map((h, i) => (
          <rect
            key={`r-${i}`}
            x={219 + i * 9}
            y={108 - h / 2}
            width="4.5"
            height={h}
            rx="2.25"
            fill={i % 2 === 0 ? "#E2B959" : "#2A2620"}
            fillOpacity={i === 0 ? 0.95 : 0.72}
          />
        ))}
      </g>

      {/* Structured transcript panel (bottom) */}
      <g>
        <rect
          x="38"
          y="176"
          width="244"
          height="78"
          rx="12"
          fill="#FDFCFA"
          stroke="#DDD5C5"
          strokeWidth="1.3"
        />

        {/* Row 1 */}
        <circle cx="58" cy="198" r="5" fill="#12110F" />
        <rect x="72" y="195" width="128" height="6" rx="3" fill="#2A2620" />
        <rect x="210" y="195" width="52" height="6" rx="3" fill="#E2B959" />

        {/* Row 2 */}
        <circle cx="58" cy="216" r="5" fill="#A8761A" />
        <rect x="72" y="213" width="160" height="6" rx="3" fill="#D5CCBC" />
        <rect x="240" y="213" width="22" height="6" rx="3" fill="#E5DFD3" />

        {/* Row 3 */}
        <circle cx="58" cy="234" r="5" fill="#2A2620" />
        <rect x="72" y="231" width="96" height="6" rx="3" fill="#D5CCBC" />
        <rect x="176" y="231" width="86" height="6" rx="3" fill="#A8761A" fillOpacity="0.28" />
      </g>
    </svg>
  );
}

function HimsArtwork() {
  return (
    <svg
      viewBox="0 0 320 280"
      className="h-full w-full max-w-[290px]"
      fill="none"
      role="img"
      aria-label="Hospital Information Management System illustration"
    >
      {/* Layered clinical record plates */}
      <rect
        x="72"
        y="34"
        width="196"
        height="148"
        rx="14"
        fill="#E5DFD3"
        stroke="#D4CBB9"
        strokeWidth="1.2"
      />
      <rect
        x="56"
        y="50"
        width="196"
        height="148"
        rx="14"
        fill="#FDFCFA"
        stroke="#D7CEBC"
        strokeWidth="1.3"
      />

      {/* Clinical record header bar */}
      <rect x="74" y="68" width="66" height="6" rx="3" fill="#12110F" />
      <rect x="74" y="80" width="94" height="4" rx="2" fill="#D5CCBC" />

      {/* Subtle architectural department bars */}
      <rect x="74" y="102" width="122" height="5" rx="2.5" fill="#E5DFD3" />
      <rect x="74" y="114" width="98" height="5" rx="2.5" fill="#E5DFD3" />
      <rect x="74" y="126" width="142" height="5" rx="2.5" fill="#E5DFD3" />

      {/* Corner department chips (pure shapes, no fake numbers) */}
      <rect x="74" y="148" width="44" height="22" rx="6" fill="#F6F3EC" stroke="#E5DFD3" />
      <rect x="84" y="157" width="24" height="4" rx="2" fill="#A8761A" />
      <rect x="126" y="148" width="44" height="22" rx="6" fill="#F6F3EC" stroke="#E5DFD3" />
      <rect x="136" y="157" width="24" height="4" rx="2" fill="#2A2620" />

      {/* Architectural medical cross emblem badge (front-right) */}
      <g>
        <rect
          x="198"
          y="74"
          width="82"
          height="82"
          rx="18"
          fill="#12110F"
        />
        <rect
          x="206"
          y="82"
          width="66"
          height="66"
          rx="13"
          stroke="#E2B959"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        {/* Crisp medical cross */}
        <path
          d="M231 97H247V107H257V123H247V133H231V123H221V107H231V97Z"
          fill="#E2B959"
        />
      </g>

      {/* Bottom ECG pulse panel */}
      <g>
        <rect
          x="42"
          y="188"
          width="236"
          height="64"
          rx="12"
          fill="#12110F"
        />
        {/* Baseline hairlines */}
        <line
          x1="58"
          y1="220"
          x2="262"
          y2="220"
          stroke="#2A2620"
          strokeWidth="1.2"
        />
        <line
          x1="58"
          y1="205"
          x2="262"
          y2="205"
          stroke="#2A2620"
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />
        <line
          x1="58"
          y1="235"
          x2="262"
          y2="235"
          stroke="#2A2620"
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />

        {/* ECG pulse line in burnished gold */}
        <path
          d="M58 220H98L109 208L118 224L129 196L141 242L152 204L162 220H188L199 211L208 224L218 201L229 236L239 220H262"
          stroke="#E2B959"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="262" cy="220" r="3.5" fill="#E2B959" />
      </g>
    </svg>
  );
}

export default function PlatformArtwork({ platform }) {
  if (platform.visual?.type === "image" && platform.visual.src) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-stone flex items-center justify-center p-4">
        <Image
          src={platform.visual.src}
          alt={platform.name}
          width={platform.visual.width || 1200}
          height={platform.visual.height || 900}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  let artwork = <FleetArtwork />;
  if (platform.slug === "service-desk") {
    artwork = <ServiceDeskArtwork />;
  } else if (platform.slug === "hims") {
    artwork = <HimsArtwork />;
  }

  return (
    <div className="h-full w-full flex items-center justify-center rounded-[12px] bg-stone p-4 sm:p-6">
      {artwork}
    </div>
  );
}
