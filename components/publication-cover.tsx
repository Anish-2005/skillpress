import type { CSSProperties } from "react";
import "./publication-cover.css";

const editions = {
  inkframe: { ink: "#f5e7ce", paper: "#171616", spot: "#e6452c", caption: "Motion comic / Direction & render" },
  pulsecut: { ink: "#f0ede2", paper: "#1533cd", spot: "#b3c8ff", caption: "Music / Narrative / Timing" },
  shipbrief: { ink: "#f5e9cf", paper: "#174569", spot: "#82c5df", caption: "Product architecture / Handoff" },
  rewind: { ink: "#f0e9f8", paper: "#251e37", spot: "#b899eb", caption: "Agent execution / Replay" },
  writeguard: { ink: "#e9edd5", paper: "#1d3b2f", spot: "#cecc92", caption: "Approval / Execution / Recovery" },
  nightpress: { ink: "#ebebf3", paper: "#141c37", spot: "#a3bded", caption: "Technical publishing / Layout" },
  framebind: { ink: "#2e2419", paper: "#e2cc9e", spot: "#885e36", caption: "Photographs by Anish Seth" },
  launchrail: { ink: "#211d19", paper: "#e98b4d", spot: "#e0dacc", caption: "Application engineering / Release" },
  stillform: { ink: "#211f1a", paper: "#ede9e0", spot: "#d54831", caption: "Interface design / Implementation" },
} as const;

const fallback = { ink: "#262520", paper: "#e5e3d9", spot: "#a8452e", caption: "Skillpress / Workflow collection" };

const waveform = Array.from({ length: 90 }, (_, i) => {
  const spike = Math.abs(Math.sin(i * 1.64) + Math.cos(i * 2.33) * .49);
  const phrase = .3 + Math.pow(Math.abs(Math.sin(i * .15)), 3) * .7;
  return 8 + Math.round(spike * phrase * 118);
});

const ticks = Array.from({ length: 21 }, (_, i) => i);
const columns = Array.from({ length: 18 }, (_, i) => i);
const rails = Array.from({ length: 21 }, (_, i) => i);
const photographicFrames = [
  { x: 39, y: 197, width: 263, height: 285, file: "framebind-boat.webp" },
  { x: 316, y: 197, width: 125, height: 138, file: "framebind-dusk.webp" },
  { x: 316, y: 344, width: 125, height: 138, file: "framebind-shore.webp" },
];

function Plate({ slug }: { slug: string }) {
  switch (slug) {
    case "inkframe":
      return <>
        <path d="M28 165h424v361H28z" fill="none" stroke="#eddbb9" strokeWidth="4" />
        <path d="M14 160v30m0 319v22m452-371v30m0 319v22M25 155h20m386 0h24M25 536h20m386 0h24" fill="none" stroke="#eddbb9" strokeOpacity=".6" />
        <path d="M31 517h55v6H31z" fill="#e6452c" />
      </>;
    case "pulsecut":
      return <>
        <path fill="#121654" d="M0 167h480v279H0z" />
        <path d="M30 193h420M30 239h420M30 285h420M30 331h420M30 377h420M30 423h420" stroke="#6279ea" strokeOpacity=".65" />
        {ticks.map((i) => <path key={i} d={`M${30 + i * 21} 186v246`} stroke="#677be3" strokeOpacity={i % 5 ? ".21" : ".63"} />)}
        {waveform.map((height, i) => <path key={i}
          d={`M${32 + i * 4.69} ${307 - height * .89}v${height * 1.6}`}
          stroke={i < 45 ? "#e1e6ff" : "#91aaff"} strokeWidth="2.4" opacity={i % 4 === 0 ? ".62" : ".94"} />)}
        <path d="M31 337q36-13 71 8t70-7 69 1 70-12 71 6 68-11" fill="none" stroke="#fcf8e7" strokeOpacity=".85" />
        <path d="M252 172v264" stroke="#f1eee2" strokeWidth="2" /><path d="m249 181 3 6 3-6z" fill="#f1eee2" />
        <g className="publication-plate-type" fill="#d9e1ff">
          <text x="31" y="156">AUDIO CUES</text><text x="450" y="156" textAnchor="end">0:00 — 0:30</text>
          <text x="31" y="441">0</text><text x="442" y="441">30</text>
        </g>
      </>;
    case "shipbrief":
      return <>
        {columns.map((i) => <path key={i} d={`M${26 + i * 25} 168v363M26 ${172 + i * 21}h426`} stroke="#96cbe0" strokeOpacity={i % 4 ? ".15" : ".38"} />)}
        <g fill="none" stroke="#b2d4df" strokeOpacity=".64" strokeDasharray="4 5">
          <path d="M69 255v192m128-244v193m207-120v192m-128-138v192M43 437l196-148 202 173" />
        </g>
        <g stroke="#deeadb" strokeWidth="1.4" strokeLinejoin="round">
          <path fill="#133650" d="m69 444 128-56 207 79-128 57zM69 444v12l207 79v-11m0 11 128-56v-12" />
          <path fill="#557d92" d="m69 349 128-56 207 79-128 57zM69 349v11l207 79v-10m0 10 128-56v-11" />
          <path fill="#224e66" d="m69 254 128-56 207 79-128 57zM69 254v11l207 79v-10m0 10 128-57v-10" />
          <path fill="#d7e5d2" d="m99 250 69-31 51 19-69 31zm67 25 73-31 107 41-72 32z" />
          <path d="m179 352 51-22 78 30-51 23zm-67 80 85-37 172 66-85 38z" fill="none" />
          <path d="m232 218 38-29h106M343 346l31-22h71m-70 123 20-10h53M50 506h174" fill="none" />
        </g>
        <g className="publication-plate-type" fill="#e9edda">
          <text x="378" y="192">01</text><text x="430" y="318">02</text><text x="434" y="432">03</text>
          <text x="48" y="520">EXPLODED SECTION</text>
        </g>
      </>;
    case "rewind":
      return <>
        <path fill="#191426" d="M31 145h418v275H31z" />
        {ticks.map((i) => <path key={i} d={`M${32 + i * 20.8} 146v275`} stroke="#9b83bf" strokeOpacity={i % 5 ? ".15" : ".45"} />)}
        <g fill="none" strokeLinecap="round">
          <path d="M34 281H446M34 316h157c65 0 53-95 123-95h132M34 244h125c87 0 89 96 158 96h129"
            stroke="#795bb0" strokeWidth="7" />
          <path d="M34 281h214c67 0 72-72 136-72h62M34 281h214c67 0 72 104 136 104h62"
            stroke="#b899eb" strokeWidth="8" />
          <path d="M34 281H446" stroke="#d7c3f6" strokeWidth="10" />
          <path d="M34 281h412M241 147v271" stroke="#f1e7ff" strokeOpacity=".9" strokeDasharray="3 6" />
        </g>
        <circle cx="241" cy="281" r="26" fill="#392652" stroke="#e1c9f9" strokeWidth="2" />
        <circle cx="241" cy="281" r="15" fill="#b899eb" /><circle cx="241" cy="281" r="6" fill="#2b1d37" />
        <path d="m132 270-12 11 12 11m54-22-12 11 12 11" fill="none" stroke="#341e51" strokeWidth="3" />
        <g className="publication-plate-type" fill="#dbc9f2">
          <text x="36" y="135">T+00</text><text x="241" y="135" textAnchor="middle">CHECKPOINT</text>
          <text x="444" y="135" textAnchor="end">T+20</text>
        </g>
      </>;
    case "writeguard":
      return <>
        <path fill="#d7dbb1" d="M29 175h422v337H29z" />
        <path d="M49 190h382v306H49zM240 187v312M45 344h391" stroke="#355345" strokeOpacity=".4" fill="none" />
        <g fill="none" stroke="#355345" strokeWidth="2">
          <path d="M62 264h59v-31h55m128 0h55v31h59M62 424h59v31h55m128 0h55v-31h59" />
          <path d="M66 277h49v31h39m172 0h39v-31h49m-348 134h49v-31h39m172 0h39v31h49" strokeDasharray="2 4" />
        </g>
        <path d="M122 312h236v64H122z" fill="#2a4a38" stroke="#142c20" strokeWidth="3" />
        <path d="M132 325h216v37H132z" fill="none" stroke="#bdc994" strokeWidth="2" />
        <circle cx="240" cy="344" r="104" fill="#354d3d" stroke="#182f24" strokeWidth="3" />
        <circle cx="240" cy="344" r="89" fill="#c4ca9d" stroke="#e6e6c4" strokeWidth="2" />
        <circle cx="240" cy="344" r="72" fill="#233e30" stroke="#254332" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M238 250h4v20h-4z"
          fill="#254332" transform={`rotate(${i * 30} 240 344)`} />)}
        <path d="M206 307h68v74h-68z" fill="#e6e6c4" stroke="#223b2c" strokeWidth="2" />
        <path d="m222 344 14 14 26-32" fill="none" stroke="#304b37" strokeWidth="7" />
        <g className="publication-plate-type" fill="#273f31">
          <text x="61" y="213">INPUT</text><text x="418" y="213" textAnchor="end">RECEIPT</text>
          <text x="61" y="483">A-01</text><text x="418" y="483" textAnchor="end">AUTHORISED</text>
        </g>
      </>;
    case "nightpress":
      return <>
        <path d="M52 176v364m376-364v364M36 191h407M36 524h407" stroke="#b0c0e5" strokeOpacity=".45" />
        <g transform="rotate(-10 170 357)">
          <path d="M67 216h221v302H67z" fill="#777da2" stroke="#cfd8f3" />
          <path d="M80 229h195v276H80z" fill="none" stroke="#e7ecfb" strokeOpacity=".6" />
          <path d="M91 250h167v9H91zM91 269h145v9H91zM91 333h167v1H91zM91 465h167v1H91z" fill="#e5eafa" />
        </g>
        <g transform="rotate(8 292 342)">
          <path d="M174 190h231v327H174z" fill="#dee7fb" />
          <path d="M187 205h205v293H187z" fill="none" stroke="#293b64" />
          <path d="M199 222h133v16H199zm0 21h169v16H199z" fill="#20294a" />
          <path d="M199 280h179v72H199z" fill="#20294a" />
          <path d="M211 330l22-28 31 18 42-24 54 37" fill="none" stroke="#bbd0fb" strokeWidth="4" />
          <g stroke="#293b64">
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M200 ${368 + i * 10}h72m12 0h${i % 4 === 3 ? 52 : 82}`} />)}
          </g>
        </g>
        <path d="M54 487h91v19H54z" fill="#9fb7ed" />
        <text className="publication-plate-type" x="62" y="500" fill="#141c37">IMPOSITION</text>
      </>;
    case "framebind":
      return <>
        <path d="M24 170h432v340H24z" fill="#221b17" />
        <path d="M34 191h412v297H34z" fill="none" stroke="#b69b70" />
        {photographicFrames.map(({ x, y, width, height, file }) => <image key={file}
          href={`/covers/${file}`} x={x} y={y} width={width} height={height}
          preserveAspectRatio="xMidYMid slice" className="publication-photo" />)}
        <path d="M70 230h32m-32 0v32m203-32h-32m32 0v32m-203 184h32m-32 0v-32m203 32h-32m32 0v-32"
          fill="none" stroke="#efdcae" strokeWidth="1.5" />
        {columns.map((i) => <path key={i} d={`M${40 + i * 23} 176h10v7h-10zM${40 + i * 23} 497h10v7h-10z`} fill="#c79b65" />)}
        <g className="publication-plate-type" fill="#594530">
          <text x="25" y="527">CONTACT SHEET</text><text x="456" y="527" textAnchor="end">01—03</text>
        </g>
      </>;
    case "launchrail":
      return <>
        <path d="M0 173h480v350H0z" fill="#332b25" />
        <path d="M0 199h480v297H0z" fill="#504944" />
        <g transform="rotate(-31 240 348)">
          {rails.map((i) => <path key={i} d={`M${-124 + i * 36} 230h18v240h-18z`}
            fill={i % 3 === 0 ? "#a89c85" : "#786f64"} stroke="#2a2623" strokeWidth="3" />)}
          <path d="M-80 265h638v48H-80zM-80 389h638v48H-80z" fill="#d8cebb" stroke="#201e1b" strokeWidth="4" />
          <path d="M-80 284h638v10H-80zM-80 408h638v10H-80z" fill="#6a6256" />
          <path d="M163 246h138v211H163z" fill="#24221e" stroke="#151411" strokeWidth="3" />
          <path d="M173 258h118v38H173zM173 405h118v38H173z" fill="#b2a99a" />
          <path d="M183 306h98v90h-98z" fill="#ec9450" stroke="#151411" strokeWidth="2" />
          <path d="m207 353 30-21v11h26v19h-26v12z" fill="#423326" />
          <circle cx="188" cy="277" r="5" fill="#3d342b" /><circle cx="275" cy="277" r="5" fill="#3d342b" />
          <circle cx="188" cy="424" r="5" fill="#3d342b" /><circle cx="275" cy="424" r="5" fill="#3d342b" />
        </g>
        <path fill="#e98b4d" d="M0 0h480v171H0zm0 525h480v75H0z" />
        <path d="M23 174h434m-434 347h434" stroke="#e2cfb8" strokeWidth="1.5" />
        <path d="M25 187h72v22H25zM382 487h73v22h-73z" fill="#292523" />
        <g className="publication-plate-type" fill="#e8d6bd">
          <text x="33" y="202">LOCAL</text><text x="447" y="502" textAnchor="end">RELEASE</text>
        </g>
      </>;
    case "stillform":
      return <>
        <path d="M28 147h424v270H28zM28 222h424M28 352h424M168 147v270M311 147v270" fill="none" stroke="#302b23" strokeOpacity=".28" />
        <path d="M28 148h140v73H28z" fill="#d54831" />
        <path d="M168 222h143v129H168z" fill="#24221d" />
        <path d="M311 352h141v65H311z" fill="#bdb6a6" />
        <path d="M174 228h130v117H174z" fill="none" stroke="#eee7d9" strokeOpacity=".5" />
        <path d="M194 255h88v14h-88zm0 24h55v4h-55zm0 11h70v4h-70zm0 23h38v13h-38z" fill="#ede9e0" />
        <path d="M23 147h10m-5-5v10m419-5h10m-5-5v10M23 417h10m-5-5v10m419-5h10m-5-5v10" stroke="#24221d" />
        <text className="publication-plate-type" x="38" y="204" fill="#2c1d17">FIG. 01</text>
      </>;
    default:
      return <>
        <path fill="#cfcabd" d="M29 225h422v283H29z" />
        {ticks.map((i) => <path key={i} d={`M${30 + i * 21} 225v283M29 ${226 + i * 14}h422`} stroke="#625d50" strokeOpacity=".22" />)}
        <path d="M71 269h144v190H71zM249 305h161v154H249z" fill="none" stroke="#403d36" strokeWidth="2" />
        <path d="M94 294h98v22H94zM94 334h98v7H94zm0 17h74v7H94zm0 18h86v7H94zm155-64h161v27H249z" fill="#403d36" />
        <path d="M274 357h111v79H274z" fill="#9d4635" />
      </>;
  }
}

export function PublicationCover({ slug, name, category, version, index, className, eager = false, imageSizes }: {
  slug: string;
  name: string;
  category: string;
  version: string;
  index: number;
  className?: string;
  eager?: boolean;
  imageSizes?: string;
}) {
  const known = Object.hasOwn(editions, slug);
  const edition = known ? editions[slug as keyof typeof editions] : fallback;
  const issue = String(index).padStart(2, "0");
  const titleSize = name.length > 12 ? Math.max(5, 115 / name.length) : 12.5;
  const style = {
    "--cover-ink": edition.ink,
    "--cover-paper": edition.paper,
    "--cover-spot": edition.spot,
    "--cover-title": `${titleSize}cqw`,
  } as CSSProperties;
  return (
    <div
      aria-hidden="true"
      className={`publication-cover publication-cover--${known ? slug : "default"}${className ? ` ${className}` : ""}`}
      style={style}
    >
      {slug === "inkframe" && (
        // Native srcset uses the pre-encoded local cover variants without an image optimizer request.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="publication-cover__image" src="/covers/inkframe-480.webp"
          srcSet="/covers/inkframe-320.webp 320w, /covers/inkframe-480.webp 480w, /covers/inkframe.webp 720w"
          sizes={imageSizes ?? "(max-width: 640px) 38vw, 250px"} alt=""
          width={480} height={600} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
      )}
      <svg className="publication-cover__plate" viewBox="0 0 480 600" fill="none" focusable="false">
        <Plate slug={slug} />
      </svg>
      <div className="publication-cover__register">
        <span>SKILLPRESS <span> / </span> {category}</span>
        <span>{issue}</span>
      </div>
      <div className="publication-cover__name">{name}</div>
      <div className="publication-cover__imprint">
        <span>{edition.caption}</span>
        <span>V{version}</span>
      </div>
    </div>
  );
}
