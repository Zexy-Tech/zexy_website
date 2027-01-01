import type { Art } from "@/lib/content";

const Face = () => (
  <svg viewBox="0 0 66 66" aria-hidden="true">
    <path fill="#8fe9f7" d="M0 0h66v66H0z" />
    <path fill="#07173d" d="M17 32c-2-16 6-22 16-22s19 7 16 24l3 16H14z" />
    <path fill="#c98557" d="M28 40h10v10H28z" />
    <ellipse cx="33" cy="31" rx="11" ry="13.5" fill="#dd9b6c" />
    <path fill="#07173d" d="M21 30c2-9 8-12 13-12s10 4 11 11c-8 0-13-3-15-6-2 4-5 6-9 7z" />
    <path fill="#0b57f0" d="M8 66c1-14 11-18 25-18s24 4 25 18z" />
  </svg>
);

const TILES = [
  ["#0b57f0", "#5fe9fb", "M9 6l13 8-13 8z"],
  ["#0a2f9e", "#1a8cf0", "M8 13V9a6 6 0 0112 0v4h2v11H6V13zm3 0h6V9a3 3 0 00-6 0z"],
  ["#12b5e8", "#8ff1fd", "M6 11h3v6H6zM12 6h3v16h-3zM18 9h3v10h-3z"],
  ["#1a8cf0", "#0a45b8", "M8 13V9a6 6 0 0112 0v4h2v11H6V13zm3 0h6V9a3 3 0 00-6 0z"],
  ["#061a52", "#0b57f0", "M9 6l13 8-13 8z"],
  ["#0b6cf5", "#29b6f0", "M4 21l7-10 5 6 3-4 5 8z"],
];

const Tiles = () => (
  <div className="tiles">
    {TILES.map(([from, to, icon], i) => (
      <div key={i} className="tile" style={{ background: `linear-gradient(140deg, ${from}, ${to})` }}>
        <svg viewBox="0 0 28 28" fill="currentColor" fillRule="evenodd" aria-hidden="true">
          <path d={icon} />
        </svg>
      </div>
    ))}
  </div>
);

export const Phone = () => (
  <div className="phone" role="img" aria-label="A creator's profile on Zexy, with a membership plan and six posts">
    <div className="cover" style={{ background: "linear-gradient(120deg, #061a52, #0b57f0 55%, #5fe9fb)" }} />
    <div className="in">
      <div className="who">
        <div className="face">
          <Face />
        </div>
        <span className="pill live">Live now</span>
      </div>
      <strong className="display" style={{ fontSize: 20 }}>
        Meera Joshi
      </strong>
      <div className="soft">Singer. Songs, scales and too much chai.</div>
      <div className="fakebtn">Join Rehearsal room</div>
      <Tiles />
    </div>
  </div>
);

const Sing = () => (
  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path fill="#1449c4" d="M90 0h220l90 500H0z" opacity=".55" />
    <path fill="#5fe9fb" d="M170 0h60l70 500H100z" opacity=".22" />
    <path fill="#030b24" d="M125 230c-12-95 22-130 78-130s88 40 74 130l16 90H112z" />
    <path fill="#b87449" d="M178 262h46v60h-46z" />
    <ellipse cx="201" cy="206" rx="52" ry="66" fill="#dd9b6c" />
    <path fill="#030b24" d="M146 200c4-50 30-66 58-66s48 18 52 60c-40 0-64-14-74-32-8 20-20 32-36 38z" />
    <path fill="#0b57f0" d="M70 500c0-130 50-190 131-190s132 60 132 190z" />
    <path fill="#0a2f9e" d="M201 310c81 0 132 60 132 190h-60c0-90-20-160-72-190z" />
    <path stroke="#c9d6f5" strokeWidth="9" d="M262 262l70 238" />
    <circle cx="256" cy="246" r="23" fill="#91a5d6" />
  </svg>
);

const BARS = [22, 30, 26, 41, 48, 60, 100, 74];

const PANELS: Record<Art, React.ReactNode> = {
  profile: <Phone />,
  plans: (
    <div className="panel rows">
      <div>
        <span>
          <strong>Front row</strong>
          <small>30 days. Every new song a day early</small>
        </span>
        <span className="pill">Join</span>
      </div>
      <div>
        <span>
          <strong>Rehearsal room</strong>
          <small>90 days. Full takes and subscriber lives</small>
        </span>
        <span className="pill">Joined</span>
      </div>
      <div>
        <span>
          <strong>Class of June</strong>
          <small>28 days. Four lessons with feedback</small>
        </span>
        <span className="pill">Join</span>
      </div>
    </div>
  ),
  posts: (
    <div className="panel">
      <Tiles />
      <div className="rows" style={{ marginTop: 14 }}>
        <div>
          <span>Who can see it</span>
          <strong>Subscribers</strong>
        </div>
        <div>
          <span>Expires</span>
          <strong>In 7 days</strong>
        </div>
        <div>
          <span>Watermark</span>
          <strong>On</strong>
        </div>
      </div>
    </div>
  ),
  live: (
    <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
      <div className="stage">
        <Sing />
        <span className="pill live">Live, subscribers only</span>
        <p>
          <strong>Kabir</strong> Play the monsoon one!
        </p>
        <p>
          <strong>Pinned</strong> Next song: you choose
        </p>
      </div>
    </div>
  ),
  messages: (
    <div className="panel">
      <strong>Ananya</strong>
      <div className="bubble">I tried the breathing exercise from Tuesday. It finally clicked</div>
      <div className="bubble me">So happy to hear that. Send me a voice note of the second verse?</div>
      <div className="bubble">Voice message, 0:42</div>
      <div className="bubble me">Lovely. Hold the last note a little longer</div>
    </div>
  ),
  products: (
    <div className="panel rows">
      {[
        ["Tour poster, A2", "Art. 48 likes"],
        ["Practice tracks", "Digital. 31 likes"],
        ["Chai club T-shirt", "Fashion. 27 likes"],
      ].map(([name, about], i) => (
        <div key={name}>
          <span style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <span
              className="tile"
              style={{ width: 54, background: `linear-gradient(140deg, ${TILES[i][0]}, ${TILES[i][1]})` }}
            />
            <span>
              <strong>{name}</strong>
              <small>{about}</small>
            </span>
          </span>
          <span className="pill">Saved</span>
        </div>
      ))}
    </div>
  ),
  insights: (
    <div className="panel">
      <strong>When your fans are active</strong>
      <div className="bars">
        {BARS.map((height, i) => (
          <i key={i} className={height === 100 ? "top-bar" : ""} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="axis">
        <span>8 am</span>
        <span>2 pm</span>
        <span>8 pm</span>
        <span>11 pm</span>
      </div>
      <div className="rows" style={{ marginTop: 12 }}>
        <div>
          <span>Largest age group</span>
          <strong>18 to 24</strong>
        </div>
        <div>
          <span>Top city</span>
          <strong>Pune</strong>
        </div>
      </div>
    </div>
  ),
};

export const Screen = ({ art }: { art: Art }) => (
  <div className="scene">
    {PANELS[art]}
    <p className="sample">Illustration with sample content</p>
  </div>
);
