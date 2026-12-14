import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {useBundledFonts} from '@adal/fonts';
import {E, seg} from '@adal/motion';

/**
 * Design brief:
 * - Idea: In advanced therapeutic operations, busy teams lack spare capacity to enter
 *   the AI J-curve alone; OpEx brings a working demo to the floor to lower the activation
 *   barrier and spark operator-led workflow redesign.
 * - Ambition: Minimalist Swiss / Stripe-docs technical schematic motion graphic, silent-first
 *   for LinkedIn (4:5 portrait, 1080x1350, 30fps, 12s).
 * - Palette: Warm lab-paper #F7F8FA, drafting grid #E6EBF0, deep slate #0F172A,
 *   steel #475569, clinical teal #0D9488, signal amber #D97706, hairline #CBD5E1.
 * - Type: Montserrat (headings) + monospace system face (technical labels).
 * - Sections:
 *   1) 0.0-3.8s: The Bandwidth Trap (competing ops priorities ceiling + wall)
 *   2) 3.8-8.0s: The J-Curve Bypass (generic training stalls vs. OpEx working demo climbs)
 *   3) 8.0-12.0s: Demo-to-Workflow Closed Loop (4 staggered nodes + feedback bus, rests at 11.3s)
 */

export const compositionConfig = {
  id: 'DemoToWorkflowMotion',
  durationInFrames: 360,
  fps: 30,
  width: 1080,
  height: 1350,
  defaultProps: {},
};

const COLORS = {
  bg: '#F7F8FA',
  grid: '#E6EBF0',
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0D9488',
  tealSoft: 'rgba(13, 148, 136, 0.10)',
  amber: '#D97706',
  amberSoft: 'rgba(217, 119, 6, 0.12)',
  border: '#CBD5E1',
  card: '#FFFFFF',
};

const TIMING = {
  s1Start: 0.0,
  s1Exit: 3.4,
  s2Start: 3.7,
  s2Exit: 7.7,
  s3Start: 8.0,
  restAt: 11.2,
};

const FONT_SANS = 'Montserrat, -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const LabGrid: React.FC<{t: number}> = ({t}) => {
  const driftY = interpolate(t, [0, 12], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        inset: -32,
        backgroundColor: COLORS.bg,
        backgroundImage: `linear-gradient(to right, ${COLORS.grid} 1px, transparent 1px), linear-gradient(to bottom, ${COLORS.grid} 1px, transparent 1px)`,
        backgroundSize: '36px 36px',
        transform: `translateY(${driftY}px)`,
      }}
    />
  );
};

const TopBar: React.FC<{sectionIndex: string; t: number}> = ({sectionIndex}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 56,
        left: 72,
        right: 72,
        opacity: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_MONO,
          fontSize: 20,
          letterSpacing: '0.08em',
          color: COLORS.muted,
          fontWeight: 600,
          marginBottom: 18,
        }}
      >
        <span>OPEX · ADVANCED THERAPEUTIC OPS</span>
        <span style={{color: COLORS.teal}}>{sectionIndex}</span>
      </div>
      <div style={{height: 1.5, backgroundColor: COLORS.border, width: '100%'}} />
    </div>
  );
};

const BandwidthTrapSection: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const exit = 1 - seg(t, TIMING.s1Exit, TIMING.s1Exit + 0.35, E.in);
  const opacity = exit;
  if (opacity <= 0.001) return null;

  const seg1 = seg(t, 0.25, 0.85, E.out);
  const seg2 = seg(t, 0.80, 1.30, E.out);
  const seg3 = seg(t, 1.25, 1.70, E.out);
  const zeroBox = spring({
    frame: Math.max(0, Math.round((t - 1.95) * fps)),
    fps,
    config: {damping: 18, stiffness: 145},
  });

  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <div style={{position: 'absolute', top: 136, left: 72, right: 72}}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.ink,
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
          }}
        >
          The AI Bandwidth Trap
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 500,
            color: COLORS.muted,
            marginTop: 18,
            lineHeight: 1.35,
          }}
        >
          Teams don't resist AI. Daily capacity is already at 100%
        </div>
      </div>

      {/* 100% Daily Capacity Stacked Bar */}
      <div style={{position: 'absolute', top: 410, left: 72, right: 72}}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: '0.07em',
            marginBottom: 18,
          }}
        >
          FLOOR TEAM DAILY CAPACITY ALLOCATION
        </div>

        <div
          style={{
            width: '100%',
            height: 112,
            borderRadius: 12,
            overflow: 'hidden',
            display: 'flex',
            border: `2px solid ${COLORS.ink}`,
            backgroundColor: COLORS.card,
          }}
        >
          <div
            style={{
              width: `${55 * seg1}%`,
              backgroundColor: COLORS.ink,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingLeft: seg1 > 0.3 ? 22 : 0,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: '#FFFFFF', opacity: seg1}}>
              BATCHES &amp; EXECUTION
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: '#94A3B8', opacity: seg1}}>
              55%
            </span>
          </div>

          <div
            style={{
              width: `${25 * seg2}%`,
              backgroundColor: COLORS.muted,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingLeft: seg2 > 0.3 ? 18 : 0,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: '#FFFFFF', opacity: seg2}}>
              QUALITY
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#E2E8F0', opacity: seg2}}>
              25%
            </span>
          </div>

          <div
            style={{
              width: `${20 * seg3}%`,
              backgroundColor: COLORS.amber,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingLeft: seg3 > 0.3 ? 16 : 0,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: '#FFFFFF', opacity: seg3}}>
              DEVIATIONS
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#FEF3C7', opacity: seg3}}>
              20%
            </span>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            textAlign: 'center',
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 700,
            color: COLORS.ink,
            letterSpacing: '0.06em',
            opacity: seg3,
          }}
        >
          100% CONSUMED BY COMPETING PRIORITIES
        </div>

        {/* Dashed 0% AI Exploration Box */}
        <div
          style={{
            marginTop: 72,
            border: `2.5px dashed ${COLORS.teal}`,
            backgroundColor: COLORS.tealSoft,
            borderRadius: 14,
            padding: '32px 34px',
            opacity: zeroBox,
            transform: `translateY(${(1 - zeroBox) * 22}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 21,
                fontWeight: 700,
                color: COLORS.teal,
                letterSpacing: '0.06em',
              }}
            >
              SELF-SERVE AI EXPLORATION
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.amber,
                backgroundColor: COLORS.amberSoft,
                border: `1.5px solid ${COLORS.amber}`,
                borderRadius: 8,
                padding: '6px 16px',
              }}
            >
              0% LEFT
            </span>
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 600,
              color: COLORS.ink,
              lineHeight: 1.35,
            }}
          >
            No spare bandwidth to climb the AI learning J-curve alone
          </div>
        </div>
      </div>
    </div>
  );
};

const JCurveBypassSection: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const localT = t - TIMING.s2Start;
  const enter = seg(t, TIMING.s2Start, TIMING.s2Start + 0.4, E.out);
  const exit = 1 - seg(t, TIMING.s2Exit, TIMING.s2Exit + 0.35, E.in);
  const opacity = enter * exit;
  if (opacity <= 0.001) return null;

  const axisDraw = seg(localT, 0.1, 0.65, E.out);
  const stallDraw = seg(localT, 0.6, 1.55, E.out);
  const demoPop = spring({
    frame: Math.max(0, Math.round((localT - 1.5) * fps)),
    fps,
    config: {damping: 16, stiffness: 150},
  });
  const tealDraw = seg(localT, 1.75, 3.05, E.out);

  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <div style={{position: 'absolute', top: 136, left: 72, right: 72}}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 60,
            fontWeight: 800,
            color: COLORS.ink,
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
            transform: `translateY(${(1 - enter) * 18}px)`,
          }}
        >
          Bring the Demo to the Floor
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.muted,
            marginTop: 18,
            lineHeight: 1.35,
          }}
        >
          A working prototype lowers the J-curve activation barrier
        </div>
      </div>

      <svg
        width="936"
        height="740"
        viewBox="0 0 936 740"
        style={{position: 'absolute', top: 360, left: 72}}
      >
        {/* Axes */}
        <line
          x1="70"
          y1="620"
          x2="70"
          y2={620 - 540 * axisDraw}
          stroke={COLORS.ink}
          strokeWidth="2.5"
        />
        <line
          x1="70"
          y1="620"
          x2={70 + 830 * axisDraw}
          y2="620"
          stroke={COLORS.ink}
          strokeWidth="2.5"
        />
        <text
          x="52"
          y="72"
          fill={COLORS.muted}
          fontFamily={FONT_MONO}
          fontSize="18"
          fontWeight="600"
          opacity={axisDraw}
        >
          OPERATIONAL OUTPUT
        </text>
        <text
          x="896"
          y="658"
          textAnchor="end"
          fill={COLORS.muted}
          fontFamily={FONT_MONO}
          fontSize="18"
          fontWeight="600"
          opacity={axisDraw}
        >
          TIME
        </text>

        {/* Baseline */}
        <line
          x1="70"
          y1="380"
          x2={70 + 830 * axisDraw}
          y2="380"
          stroke={COLORS.border}
          strokeWidth="2"
          strokeDasharray="8 8"
        />
        <text
          x="84"
          y="366"
          fill={COLORS.muted}
          fontFamily={FONT_MONO}
          fontSize="16"
          fontWeight="600"
          opacity={axisDraw}
        >
          BASELINE
        </text>

        {/* Generic training curve stalling in dip */}
        <path
          d="M 70 380 C 180 380, 260 555, 380 555 L 720 555"
          fill="none"
          stroke={COLORS.muted}
          strokeWidth="4"
          strokeDasharray="10 10"
          strokeDashoffset={800 * (1 - stallDraw)}
          opacity={0.7}
        />
        <text
          x="720"
          y="592"
          textAnchor="end"
          fill={COLORS.muted}
          fontFamily={FONT_MONO}
          fontSize="18"
          fontWeight="600"
          opacity={stallDraw}
        >
          GENERIC TRAINING → STALLS IN DIP
        </text>

        {/* Teal demo-sparked J-curve */}
        <path
          d="M 140 380 C 215 380, 240 432, 310 432 C 420 432, 540 220, 875 135"
          fill="none"
          stroke={COLORS.teal}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="960"
          strokeDashoffset={960 * (1 - tealDraw)}
        />

        {/* Amber demo spark node */}
        <g opacity={demoPop} transform={`translate(140, 380) scale(${0.6 + 0.4 * demoPop})`}>
          <circle cx="0" cy="0" r="22" fill={COLORS.amberSoft} />
          <circle cx="0" cy="0" r="10" fill={COLORS.amber} />
        </g>
        <g opacity={demoPop}>
          <rect
            x="164"
            y="296"
            width="258"
            height="44"
            rx="8"
            fill={COLORS.amberSoft}
            stroke={COLORS.amber}
            strokeWidth="2"
          />
          <text
            x="293"
            y="325"
            textAnchor="middle"
            fill={COLORS.amber}
            fontFamily={FONT_MONO}
            fontSize="17"
            fontWeight="700"
          >
            OPEX WORKING DEMO
          </text>
        </g>

        {/* Endpoint label */}
        <g opacity={seg(localT, 2.75, 3.2, E.out)}>
          <circle cx="875" cy="135" r="9" fill={COLORS.teal} />
          <text
            x="875"
            y="108"
            textAnchor="end"
            fill={COLORS.teal}
            fontFamily={FONT_MONO}
            fontSize="20"
            fontWeight="700"
          >
            OPERATOR-LED WORKFLOW GAIN
          </text>
        </g>
      </svg>
    </div>
  );
};

const NODES = [
  {
    code: '01 · OBSERVE',
    title: 'Pinpoint one real floor bottleneck',
    accent: COLORS.ink,
    bg: COLORS.card,
  },
  {
    code: '02 · DEMO',
    title: 'Bring a working prototype to the team',
    accent: COLORS.amber,
    bg: COLORS.amberSoft,
  },
  {
    code: '03 · SPARK',
    title: 'Operators spot the real workflow redesign',
    accent: COLORS.teal,
    bg: COLORS.card,
  },
  {
    code: '04 · INTEGRATE',
    title: 'Embed into daily ops & measure cycle time',
    accent: COLORS.teal,
    bg: COLORS.tealSoft,
  },
];

const LoopSection: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const localT = t - TIMING.s3Start;
  const enter = seg(t, TIMING.s3Start, TIMING.s3Start + 0.4, E.out);
  if (enter <= 0.001) return null;

  const feedbackDraw = seg(localT, 1.5, 2.5, E.out);
  const bannerEnter = seg(localT, 2.2, 2.85, E.out);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: enter}}>
      <div style={{position: 'absolute', top: 136, left: 72, right: 72}}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 60,
            fontWeight: 800,
            color: COLORS.ink,
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
          }}
        >
          The Demo-to-Workflow Loop
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.muted,
            marginTop: 16,
          }}
        >
          Adoption follows proof, not mandates
        </div>
      </div>

      {/* 4 staggered schematic nodes */}
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 72,
          width: 790,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {NODES.map((node, i) => {
          const delay = 0.2 + i * 0.26;
          const p = spring({
            frame: Math.max(0, Math.round((localT - delay) * fps)),
            fps,
            config: {damping: 20, stiffness: 130},
          });
          return (
            <div
              key={node.code}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
                backgroundColor: node.bg,
                border: `2px solid ${node.accent}`,
                borderRadius: 12,
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  fontWeight: 700,
                  color: node.accent,
                  letterSpacing: '0.06em',
                }}
              >
                {node.code}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 30,
                  fontWeight: 700,
                  color: COLORS.ink,
                }}
              >
                {node.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback return bus on right */}
      <svg
        width="160"
        height="640"
        viewBox="0 0 160 640"
        style={{position: 'absolute', top: 340, right: 56}}
      >
        <path
          d="M 10 560 L 82 560 L 82 65 L 18 65"
          fill="none"
          stroke={COLORS.teal}
          strokeWidth="4"
          strokeDasharray="680"
          strokeDashoffset={680 * (1 - feedbackDraw)}
        />
        <polygon
          points="10,65 26,56 26,74"
          fill={COLORS.teal}
          opacity={feedbackDraw > 0.95 ? 1 : 0}
        />
        <text
          x="114"
          y="315"
          fill={COLORS.teal}
          fontFamily={FONT_MONO}
          fontSize="18"
          fontWeight="700"
          textAnchor="middle"
          transform="rotate(90 114 315)"
          opacity={feedbackDraw}
        >
          OPEX METRICS FEEDBACK
        </text>
      </svg>

      {/* Bottom dark-slate closing takeaway */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: 72,
          right: 72,
          backgroundColor: COLORS.ink,
          borderRadius: 14,
          padding: '30px 36px',
          opacity: bannerEnter,
          transform: `translateY(${(1 - bannerEnter) * 16}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.32,
          }}
        >
          Teams don't lack curiosity. They lack spare capacity. Bring the demo to the floor
        </div>
      </div>
    </div>
  );
};

export const DemoToWorkflowMotion: React.FC = () => {
  useBundledFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = Math.min(frame / fps, TIMING.restAt);

  const sectionIndex =
    t < TIMING.s2Start ? '01 / 03' : t < TIMING.s3Start ? '02 / 03' : '03 / 03';

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, overflow: 'hidden'}}>
      <LabGrid t={t} />
      <TopBar sectionIndex={sectionIndex} t={frame / fps} />
      <BandwidthTrapSection t={t} fps={fps} />
      <JCurveBypassSection t={t} fps={fps} />
      <LoopSection t={t} fps={fps} />
    </AbsoluteFill>
  );
};
