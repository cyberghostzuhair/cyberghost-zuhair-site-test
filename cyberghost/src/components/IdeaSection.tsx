import React, { useEffect, useRef, useState } from 'react';

interface IdeaSectionProps {
  onSelectProject: (slug: string) => void;
}

// Compute CSS matrix3d mapping unit rect (0,0)-(w,h) to arbitrary quad
function solveHomography(
  w: number,
  h: number,
  quad: Array<[number, number]>
): string {
  const src: Array<[number, number]> = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [X, Y] = quad[i];
    A.push([x, y, 1, 0, 0, 0, -x * X, -y * X]);
    b.push(X);
    A.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]);
    b.push(Y);
  }
  // Gaussian elimination
  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(A[r][i]) > Math.abs(A[maxRow][i])) maxRow = r;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];
    const pivot = A[i][i];
    if (Math.abs(pivot) < 1e-12) return 'none';
    for (let c = i; c < n; c++) A[i][c] /= pivot;
    b[i] /= pivot;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const factor = A[r][i];
      for (let c = i; c < n; c++) A[r][c] -= factor * A[i][c];
      b[r] -= factor * b[i];
    }
  }
  const [h0, h1, h2, h3, h4, h5, h6, h7] = b;
  // Column-major 4x4 matrix3d
  return `matrix3d(${h0},${h3},0,${h6},${h1},${h4},0,${h7},0,0,1,0,${h2},${h5},0,1)`;
}

const QUAD: Array<[number, number]> = [
  [0.30303, 0.01761],
  [0.9133, 0.01854],
  [0.91145, 0.54565],
  [0.30552, 0.51351],
];

export const IdeaSection: React.FC<IdeaSectionProps> = ({ onSelectProject }) => {
  const deviceRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  // Project video plane onto the angled laptop lid using exact quad homography
  useEffect(() => {
    const updateProjection = () => {
      const device = deviceRef.current;
      const screen = screenRef.current;
      if (!device || !screen) return;
      const rect = device.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const sw = 900;
      const sh = sw / 1.547;
      const scaledQuad: Array<[number, number]> = QUAD.map(([qx, qy]) => [
        qx * rect.width,
        qy * rect.height,
      ]);
      screen.style.width = `${sw}px`;
      screen.style.height = `${sh}px`;
      screen.style.left = '0';
      screen.style.top = '0';
      screen.style.transformOrigin = '0 0';
      screen.style.transform = solveHomography(sw, sh, scaledQuad);
    };
    updateProjection();
    const ro = new ResizeObserver(updateProjection);
    if (deviceRef.current) ro.observe(deviceRef.current);
    window.addEventListener('resize', updateProjection);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateProjection);
    };
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setVideoPaused(false);
    } else {
      v.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      className="idea section"
      id="idea"
      aria-labelledby="idea-title"
      data-idea
      data-tone="dark"
    >
      <div className="idea__board">
        <p className="idea__brand" data-reveal="fade" style={{ '--d': '200ms' } as React.CSSProperties}>
          ZYBERLANE
          <br />
          Technology &amp; Innovation Company
        </p>

        <h2 className="idea__title" id="idea-title" data-idea-title>
          <span className="idea__line" style={{ '--l': 0 } as React.CSSProperties}>
            <span className="idea__m" style={{ '--h': 0 } as React.CSSProperties}>
              <span className="idea__mi">Creativity</span>
            </span>{' '}
            <span className="idea__m" style={{ '--h': 1 } as React.CSSProperties}>
              <span className="idea__mi">meets code.</span>
            </span>
          </span>{' '}
          <span className="idea__line" style={{ '--l': 1 } as React.CSSProperties}>
            <span className="idea__m" style={{ '--h': 2 } as React.CSSProperties}>
              <span className="idea__mi">New worlds</span>
            </span>{' '}
            <span className="idea__m" style={{ '--h': 3 } as React.CSSProperties}>
              <span className="idea__mi">take shape.</span>
            </span>
          </span>
        </h2>

        <div className="idea__diagram" data-idea-diagram>
          <svg
            className="idea__strings idea__strings--board"
            viewBox="0 0 1600 1999"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            style={{ '--ox': '281.95px', '--oy': '571.88px' } as React.CSSProperties}
          >
            <defs>
              <linearGradient
                id="idea-fade-board-b2"
                gradientUnits="userSpaceOnUse"
                x1="281.95"
                y1="571.88"
                x2="417.6"
                y2="478"
              >
                <stop offset="0" stopColor="#F4F4F2" stopOpacity="0.185" />
                <stop offset=".2" stopColor="#F4F4F2" stopOpacity="0.185" />
                <stop offset="1" stopColor="#F4F4F2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="idea__strs" fill="none" strokeWidth="1" strokeLinecap="round">
              <line className="idea__str" style={{ '--i': 0 } as React.CSSProperties} x1="281.95" y1="571.88" x2="427.5" y2="50.5" stroke="#F4F4F2" strokeOpacity="0.208" />
              <line className="idea__str" style={{ '--i': 1 } as React.CSSProperties} x1="281.95" y1="571.88" x2="461" y2="434.5" stroke="#F4F4F2" strokeOpacity="0.285" />
              <line className="idea__str" style={{ '--i': 2 } as React.CSSProperties} x1="281.95" y1="571.88" x2="417.6" y2="478" stroke="url(#idea-fade-board-b2)" />
              <line className="idea__str" style={{ '--i': 3 } as React.CSSProperties} x1="281.95" y1="571.88" x2="699.9" y2="601.4" stroke="#F4F4F2" strokeOpacity="0.265" />
              <line className="idea__str" style={{ '--i': 4 } as React.CSSProperties} x1="281.95" y1="571.88" x2="1196" y2="759.2" stroke="#F4F4F2" strokeOpacity="0.279" />
              <line className="idea__str" style={{ '--i': 5 } as React.CSSProperties} x1="281.95" y1="571.88" x2="898.7" y2="877" stroke="#F4F4F2" strokeOpacity="0.221" />
              <line className="idea__str" style={{ '--i': 6 } as React.CSSProperties} x1="281.95" y1="571.88" x2="187.2" y2="740.8" stroke="#F4F4F2" strokeOpacity="0.346" />
              <line className="idea__str" style={{ '--i': 7 } as React.CSSProperties} x1="281.95" y1="571.88" x2="298.7" y2="792.7" stroke="#F4F4F2" strokeOpacity="0.277" />
              <line className="idea__str" style={{ '--i': 8 } as React.CSSProperties} x1="281.95" y1="571.88" x2="281" y2="959.5" stroke="#F4F4F2" strokeOpacity="0.295" />
            </g>
            <g className="idea__dots">
              <circle className="idea__dot" style={{ '--i': 0 } as React.CSSProperties} cx="427.5" cy="50.5" r="2" fill="#F4F4F2" fillOpacity="0.42" />
              <circle className="idea__dot" style={{ '--i': 1 } as React.CSSProperties} cx="461" cy="434.5" r="2.5" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 3 } as React.CSSProperties} cx="699.9" cy="601.4" r="2.5" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 4 } as React.CSSProperties} cx="1196" cy="759.2" r="2.5" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 6 } as React.CSSProperties} cx="187.2" cy="740.8" r="2.5" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 7 } as React.CSSProperties} cx="298.7" cy="792.7" r="1.6" fill="#F4F4F2" fillOpacity="0.565" />
              <circle className="idea__dot" style={{ '--i': 8 } as React.CSSProperties} cx="281" cy="959.5" r="1.3" fill="#F4F4F2" fillOpacity="0.543" />
            </g>
          </svg>

          <svg
            className="idea__strings idea__strings--phone"
            viewBox="0 0 375 340"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            style={{ '--ox': '119.5px', '--oy': '96.8px' } as React.CSSProperties}
          >
            <defs>
              <linearGradient
                id="idea-fade-phone-b2"
                gradientUnits="userSpaceOnUse"
                x1="119.5"
                y1="96.8"
                x2="182"
                y2="52"
              >
                <stop offset="0" stopColor="#F4F4F2" stopOpacity="0.185" />
                <stop offset=".2" stopColor="#F4F4F2" stopOpacity="0.185" />
                <stop offset="1" stopColor="#F4F4F2" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="idea-fade-phone-e"
                gradientUnits="userSpaceOnUse"
                x1="119.5"
                y1="96.8"
                x2="375"
                y2="311"
              >
                <stop offset="0" stopColor="#F4F4F2" stopOpacity="0.218" />
                <stop offset=".55" stopColor="#F4F4F2" stopOpacity="0.218" />
                <stop offset="1" stopColor="#F4F4F2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="idea__strs" fill="none" strokeWidth="1" strokeLinecap="round">
              <line className="idea__str" style={{ '--i': 0 } as React.CSSProperties} x1="119.5" y1="96.8" x2="145" y2="5.3" stroke="#F4F4F2" strokeOpacity="0.204" />
              <line className="idea__str" style={{ '--i': 1 } as React.CSSProperties} x1="119.5" y1="96.8" x2="210.7" y2="26.8" stroke="#F4F4F2" strokeOpacity="0.28" />
              <line className="idea__str" style={{ '--i': 2 } as React.CSSProperties} x1="119.5" y1="96.8" x2="182" y2="52" stroke="url(#idea-fade-phone-b2)" />
              <line className="idea__str" style={{ '--i': 3 } as React.CSSProperties} x1="119.5" y1="96.8" x2="269.1" y2="107.3" stroke="#F4F4F2" strokeOpacity="0.265" />
              <line className="idea__str" style={{ '--i': 4 } as React.CSSProperties} x1="119.5" y1="96.8" x2="281.8" y2="162.4" stroke="#F4F4F2" strokeOpacity="0.279" />
              <line className="idea__str" style={{ '--i': 5 } as React.CSSProperties} x1="119.5" y1="96.8" x2="375" y2="311" stroke="url(#idea-fade-phone-e)" />
              <line className="idea__str" style={{ '--i': 6 } as React.CSSProperties} x1="119.5" y1="96.8" x2="73.4" y2="179.9" stroke="#F4F4F2" strokeOpacity="0.334" />
              <line className="idea__str" style={{ '--i': 7 } as React.CSSProperties} x1="119.5" y1="96.8" x2="130.7" y2="246.4" stroke="#F4F4F2" strokeOpacity="0.277" />
              <line className="idea__str" style={{ '--i': 8 } as React.CSSProperties} x1="119.5" y1="96.8" x2="119.5" y2="321.8" stroke="#F4F4F2" strokeOpacity="0.295" />
            </g>
            <g className="idea__dots">
              <circle className="idea__dot" style={{ '--i': 0 } as React.CSSProperties} cx="145" cy="5.3" r="1.5" fill="#F4F4F2" fillOpacity="0.42" />
              <circle className="idea__dot" style={{ '--i': 1 } as React.CSSProperties} cx="210.7" cy="26.8" r="2.1" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 3 } as React.CSSProperties} cx="269.1" cy="107.3" r="2.1" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 4 } as React.CSSProperties} cx="281.8" cy="162.4" r="2.1" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 6 } as React.CSSProperties} cx="73.4" cy="179.9" r="2.1" fill="#F4F4F2" />
              <circle className="idea__dot" style={{ '--i': 7 } as React.CSSProperties} cx="130.7" cy="246.4" r="1.3" fill="#F4F4F2" fillOpacity="0.565" />
              <circle className="idea__dot" style={{ '--i': 8 } as React.CSSProperties} cx="119.5" cy="321.8" r="1.1" fill="#F4F4F2" fillOpacity="0.543" />
            </g>
          </svg>

          <img
            className="idea__hand"
            src="/assets/idea/idea-hand-dk.webp"
            alt=""
            width={354}
            height={303}
            loading="lazy"
            decoding="async"
          />

          <ul className="idea__tags" role="list" aria-label="Disciplines we combine">
            <li
              className="idea__tag idea__tag--two idea__tag--b"
              style={{ '--x': 461, '--y': 434.5, '--mx': 210.7, '--my': 26.8, '--tx': '.43em', '--ty': '-.53em', '--i': 1 } as React.CSSProperties}
            >
              Strategy<br />and design
            </li>
            <li
              className="idea__tag idea__tag--one idea__tag--c"
              style={{ '--x': 699.9, '--y': 601.4, '--mx': 269.1, '--my': 107.3, '--tx': '.55em', '--ty': '-.42em', '--i': 3 } as React.CSSProperties}
            >
              UX design
            </li>
            <li
              className="idea__tag idea__tag--one idea__tag--d"
              style={{ '--x': 1196, '--y': 759.2, '--mx': 281.8, '--my': 162.4, '--tx': '.6em', '--ty': '-.42em', '--i': 4 } as React.CSSProperties}
            >
              UI design
            </li>
            <li
              className="idea__tag idea__tag--two idea__tag--g"
              style={{ '--x': 298.7, '--y': 792.7, '--mx': 130.7, '--my': 246.4, '--tx': '.35em', '--ty': '.4em', '--i': 7 } as React.CSSProperties}
            >
              Technology<br />and storytelling
            </li>
          </ul>
        </div>

        <div className="idea__copy" data-idea-copy>
          <p className="idea__p">
            <span className="idea__ln" style={{ '--d': '80ms' } as React.CSSProperties}>Ideas can become experiences.</span>{' '}
            <span className="idea__ln" style={{ '--d': '150ms' } as React.CSSProperties}>On a screen, in a virtual world,</span>{' '}
            <span className="idea__ln" style={{ '--d': '220ms' } as React.CSSProperties}>or through physical technology.</span>{' '}
            <span className="idea__ln" style={{ '--d': '290ms' } as React.CSSProperties}>We explore what imagination can make</span>{' '}
            <span className="idea__ln" style={{ '--d': '360ms' } as React.CSSProperties}>possible through creativity.</span>
          </p>
          <p className="idea__p">
            <span className="idea__ln" style={{ '--d': '490ms' } as React.CSSProperties}>We bring imagination, code,</span>{' '}
            <span className="idea__ln" style={{ '--d': '560ms' } as React.CSSProperties}>interaction and experimentation</span>{' '}
            <span className="idea__ln" style={{ '--d': '630ms' } as React.CSSProperties}>together to explore original software,</span>{' '}
            <span className="idea__ln" style={{ '--d': '700ms' } as React.CSSProperties}>immersive worlds and digital art,</span>{' '}
            <span className="idea__ln" style={{ '--d': '770ms' } as React.CSSProperties}>alongside client collaborations.</span>
          </p>
        </div>

        {/* 3D Perspective Laptop Showcase */}
        <div className="idea__laptop" data-reveal style={{ '--y': '80px', '--d': '120ms' } as React.CSSProperties}>
          <div className="idea__device" ref={deviceRef} data-idea-device>
            <img
              className="idea__lap-base"
              src="/assets/idea/idea-laptop-base-dk.webp"
              srcSet="/assets/idea/idea-laptop-base-dk-960.webp 960w, /assets/idea/idea-laptop-base-dk.webp 1435w"
              sizes="(min-width:1760px) 1579px, (min-width:800px) 90vw, 122vw"
              width={1435}
              height={1131}
              alt="Laptop resting on rough stone blocks"
              loading="lazy"
              decoding="async"
            />
            <div
              className="idea-screen"
              ref={screenRef}
              data-idea-screen
              role="group"
              aria-label="Project film"
              style={{ position: 'absolute', overflow: 'hidden' }}
            >
              <a
                aria-label="View project: Demonstration 23"
                className="idea-slide is-active"
                data-cursor="View Project"
                href="#project-vyrn"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject('vyrn');
                }}
              >
                <video
                  ref={videoRef}
                  className="media-video idea-slide__img idea-slide__video"
                  src="/assets/media/vyrn/51-laptop-1280.mp4"
                  poster="/assets/media/vyrn/53-laptop-1280.webp"
                  muted
                  playsInline
                  loop
                  autoPlay
                  preload="metadata"
                  disablePictureInPicture
                  aria-label="Demonstration 23 launch film on the laptop screen"
                  width={1920}
                  height={1080}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
                />
              </a>
            </div>
            <img
              className="idea__lap-bezel"
              src="/assets/idea/idea-laptop-bezel-dk.webp"
              srcSet="/assets/idea/idea-laptop-bezel-dk-960.webp 618w, /assets/idea/idea-laptop-bezel-dk.webp 924w"
              sizes="(min-width:1760px) 1017px, (min-width:800px) 58vw, 79vw"
              width={924}
              height={632}
              style={{ left: '28.71%', top: '0%', width: '64.39%' }}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <button
              className="idea__toggle"
              type="button"
              aria-pressed={videoPaused}
              onClick={toggleVideo}
              style={{ opacity: 1, pointerEvents: 'auto' }}
            >
              <span className="idea__toggle-ic" aria-hidden="true">
                {videoPaused ? (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                    <path d="M2 1.5l6.5 3.5L2 8.5V1.5z" />
                  </svg>
                ) : (
                  <>
                    <i />
                    <i />
                  </>
                )}
              </span>
              <span className="sr-only">
                {videoPaused ? 'Play the video' : 'Pause the video'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
