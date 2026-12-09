import "./HolidayDecorations.css";
import christmasTree from "../assets/images/chritsmasTree.png";
import santa from "../assets/images/santa.png";

const HolidayDecorations = () => (
  <div className="holiday-decorations" aria-hidden="true">
    <svg
      className="holiday-sleigh"
      viewBox="0 0 220 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        className="holiday-reindeer"
        stroke="#70452d"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 48c7-8 22-8 31 0l-4 12H27l-5-12Z" fill="#a96b40" />
        <path d="m28 58-3 13m17-13 3 13M24 39l-5-8m5 5-10-2m16 6-1-10m0 4 7-6" />
        <path d="M50 46c5-5 9-5 13-3" />
        <circle cx="19" cy="43" r="2" fill="#d93636" stroke="none" />
      </g>
      <g
        className="holiday-reindeer second-reindeer"
        stroke="#70452d"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M77 43c7-8 22-8 31 0l-4 12H82l-5-12Z" fill="#c08450" />
        <path d="m83 53-3 13m17-13 3 13M79 34l-5-8m5 5-10-2m16 6-1-10m0 4 7-6" />
        <path d="M105 41c5-5 9-5 13-3" />
        <circle cx="74" cy="38" r="2" fill="#f1c65a" stroke="none" />
      </g>
      <path
        d="M115 52h18l7-10h18l5 10h13l-6 15h-45l-10-15Z"
        fill="#b51f2b"
        stroke="#68151b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M125 68c5 9 19 10 26 2"
        stroke="#f1c65a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M145 42c-2-9 4-18 13-18 7 0 12 5 13 12l-6 4-20 2Z"
        fill="#f2c7a2"
      />
      <path
        d="M143 39c-1-12 8-20 18-18 7 1 11 6 11 11l-7-2-4 8-5-6-4 7-9 2Z"
        fill="#d93636"
      />
      <path
        d="M143 40c7-4 16-4 24 0"
        stroke="#fff8e9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="176" cy="29" r="4" fill="#f1c65a" />
      <path
        d="M163 49c5 1 8 4 9 8"
        stroke="#fff8e9"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M120 45C105 41 98 37 91 31"
        stroke="#d8b15d"
        strokeWidth="2"
        strokeDasharray="4 5"
      />
    </svg>

    <img className="holiday-tree" src={christmasTree} alt="" />
    <img className="holiday-santa" src={santa} alt="" />

    {/* <svg
      className="holiday-gifts"
      viewBox="0 0 100 72"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 35h43v32H8z"
        fill="#b51f2b"
        stroke="#75151d"
        strokeWidth="2"
      />
      <path d="M24 35h10v32H24z" fill="#f1c65a" />
      <path
        d="M4 27h51v11H4z"
        fill="#d93636"
        stroke="#75151d"
        strokeWidth="2"
      />
      <path d="M28 27h10v11H28z" fill="#f1c65a" />
      <path
        d="M58 43h32v24H58z"
        fill="#17613f"
        stroke="#0b3f2a"
        strokeWidth="2"
      />
      <path d="M70 43h8v24h-8z" fill="#f1c65a" />
      <path
        d="M54 36h40v10H54z"
        fill="#33845a"
        stroke="#0b3f2a"
        strokeWidth="2"
      />
      <path d="M70 36h8v10h-8z" fill="#f1c65a" />
      <path
        d="M27 27c-12-11 4-17 8-3 5-14 20-8 8 3m26 9c-9-9 3-13 6-2 4-11 15-7 6 2"
        fill="none"
        stroke="#f1c65a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg> */}

    {/* <svg
      className="holiday-holly"
      viewBox="0 0 110 75"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 60C38 47 61 33 94 13"
        fill="none"
        stroke="#805233"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M34 49C14 52 5 43 9 27c12 2 21 7 25 22Zm20-13C40 25 43 12 57 7c7 10 8 20-3 29Zm14-8c12-17 26-18 35-7-7 11-18 15-35 7Z"
        fill="#17613f"
        stroke="#0b3f2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="66" cy="48" r="7" fill="#d93636" />
      <circle cx="80" cy="41" r="7" fill="#b51f2b" />
      <circle cx="82" cy="56" r="7" fill="#e84b4b" />
      <path d="m66 48 14-7m-14 7 16 8" stroke="#805233" strokeWidth="2" />
    </svg> */}
  </div>
);

export default HolidayDecorations;
