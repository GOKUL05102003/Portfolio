import { useEffect, useRef, type RefObject } from "react";
import type { MotionValue } from "framer-motion";
import { ORDER, type SkillId } from "./skillOrbData";
import { resolveOrbLabelLayout, type ProjectedNodeInfo } from "./orbLabelLayout";

const SHELL = 2.38;
const LINKS: [SkillId, SkillId][] = [
  ["web", "api"],
  ["voice", "api"],
  ["api", "orch"],
  ["api", "ret"],
  ["orch", "ml"],
  ["ret", "data"],
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const POS: Record<SkillId, Vec3> = Object.fromEntries(
  ORDER.map((id, i) => {
    const theta = i * ((Math.PI * 2) / ORDER.length) + 0.35;
    const band = (i % 2 === 0 ? 1 : -1) * (i % 4 < 2 ? 0.54 : 0.28);
    const y = band * SHELL * 0.72;
    const r = Math.sqrt(Math.max(0.25, SHELL * SHELL - y * y));
    return [id, { x: Math.sin(theta) * r, y, z: Math.cos(theta) * r }];
  }),
) as Record<SkillId, Vec3>;

// Generate icosahedron wireframe edges once
const ICO_PHI = (1 + Math.sqrt(5)) / 2;
const RAW_ICO_VERTS: Vec3[] = [
  { x: -1, y: ICO_PHI, z: 0 },
  { x: 1, y: ICO_PHI, z: 0 },
  { x: -1, y: -ICO_PHI, z: 0 },
  { x: 1, y: -ICO_PHI, z: 0 },
  { x: 0, y: -1, z: ICO_PHI },
  { x: 0, y: 1, z: ICO_PHI },
  { x: 0, y: -1, z: -ICO_PHI },
  { x: 0, y: 1, z: -ICO_PHI },
  { x: ICO_PHI, y: 0, z: -1 },
  { x: ICO_PHI, y: 0, z: 1 },
  { x: -ICO_PHI, y: 0, z: -1 },
  { x: -ICO_PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  const r = 1.62;
  return { x: (v.x / len) * r, y: (v.y / len) * r, z: (v.z / len) * r };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < RAW_ICO_VERTS.length; i++) {
  for (let j = i + 1; j < RAW_ICO_VERTS.length; j++) {
    const a = RAW_ICO_VERTS[i];
    const b = RAW_ICO_VERTS[j];
    const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    if (dist < 1.95) ICO_EDGES.push([i, j]);
  }
}

const normalizeAngle = (a: number) =>
  ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;

/**
 * Full Interactive 3D-Projected Canvas AI Core Engine.
 * Renders the Fibonacci particle shell, icosahedron wireframe lattice,
 * dual orbital rings, flowing synapse pulses, glowing core sphere, drag-to-orbit physics,
 * and drives the exact 8 DOM skill labels whenever WebGL isn't available or is blocked.
 */
export function SkillOrb2DFallback({
  sel,
  active,
  pick,
  hover,
  mx,
  my,
  isMobile,
  reducedMotion,
  labels,
  running,
  onReady,
}: {
  sel: SkillId;
  active: SkillId;
  pick: (id: SkillId) => void;
  hover: (id: SkillId | null) => void;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  isMobile: boolean;
  reducedMotion: boolean;
  labels: RefObject<Partial<Record<SkillId, HTMLDivElement>>>;
  running: boolean;
  onReady: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotYRef = useRef(0);
  const rotXRef = useRef(0);
  const targetRotYRef = useRef(0);
  const targetRotXRef = useRef(0);
  const velYRef = useRef(0);
  const velXRef = useRef(0);
  const pointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const activeRef = useRef(active);
  const runningRef = useRef(running);
  const readyFiredRef = useRef(false);
  const bumpRef = useRef(0);

  activeRef.current = active;
  runningRef.current = running;

  useEffect(() => {
    bumpRef.current = 1;
    const p = POS[sel];
    if (!p) return;
    const nodeAngle = Math.atan2(p.x, p.z);
    const currentWorldAngle = normalizeAngle(nodeAngle + rotYRef.current);
    const turn = normalizeAngle(-currentWorldAngle);
    targetRotYRef.current = rotYRef.current + turn;
    targetRotXRef.current = 0;
    velYRef.current = 0;
    velXRef.current = 0;
  }, [sel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const p0 = POS[sel];
    if (p0) {
      const a0 = -Math.atan2(p0.x, p0.z);
      rotYRef.current = a0;
      targetRotYRef.current = a0;
    }

    const particleCount = isMobile ? 750 : 1150;
    const shellPts: Vec3[] = [];
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const th = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const r = 2.0 + Math.sin(i * 0.43) * 0.04;
      shellPts.push({
        x: r * Math.cos(th) * Math.sin(phi),
        y: r * Math.sin(th) * Math.sin(phi),
        z: r * Math.cos(phi),
      });
    }

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onDown = (e: PointerEvent) => {
      pointerDownRef.current = true;
      isDraggingRef.current = false;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      velYRef.current = 0;
      velXRef.current = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!pointerDownRef.current) return;
      const dx = e.clientX - lastPtrRef.current.x;
      const dy = e.clientY - lastPtrRef.current.y;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      if (Math.hypot(dx, dy) > 3) isDraggingRef.current = true;
      const spd = isMobile ? 0.007 : 0.0055;
      rotYRef.current += dx * spd;
      rotXRef.current = Math.max(-0.7, Math.min(0.7, rotXRef.current + dy * spd * 0.75));
      targetRotYRef.current = rotYRef.current;
      targetRotXRef.current = rotXRef.current;
      velYRef.current = dx * spd;
      velXRef.current = dy * spd * 0.75;
    };

    const onUp = () => {
      pointerDownRef.current = false;
      window.setTimeout(() => {
        isDraggingRef.current = false;
      }, 100);
    };

    const getUnitPx = () => {
      const labelHalf = isMobile ? 64 : 92;
      const byW = (width / 2 - labelHalf - 28) / (SHELL * 1.15);
      const byH = (height / 2 - 40) / (SHELL * 1.18);
      return Math.max(20, Math.min(byW, byH));
    };

    const onClick = (e: MouseEvent) => {
      if (isDraggingRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const scalePx = getUnitPx();
      const sy = rotYRef.current;
      const sx = rotXRef.current;
      let bestId: SkillId | null = null;
      let bestDist = 32;
      ORDER.forEach((id) => {
        const p = POS[id];
        const x1 = p.x * Math.cos(sy) + p.z * Math.sin(sy);
        const z1 = -p.x * Math.sin(sy) + p.z * Math.cos(sy);
        const y2 = p.y * Math.cos(sx) - z1 * Math.sin(sx);
        const z2 = p.y * Math.sin(sx) + z1 * Math.cos(sx);
        const persp = 9.0 / (9.0 - z2);
        const px = width / 2 + x1 * scalePx * persp;
        const py = height / 2 - y2 * scalePx * persp;
        const d = Math.hypot(px - cx, py - cy);
        if (d < bestDist) {
          bestDist = d;
          bestId = id;
        }
      });
      if (bestId) pick(bestId);
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    canvas.addEventListener("click", onClick);

    const project = (v: Vec3, yaw: number, pitch: number, cx: number, cy: number, unitPx: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);
      const x1 = v.x * cosY + v.z * sinY;
      const z1 = -v.x * sinY + v.z * cosY;
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;
      const persp = 9.0 / (9.0 - z2);
      return {
        x: cx + x1 * unitPx * persp,
        y: cy - y2 * unitPx * persp,
        z: z2,
        scale: persp,
      };
    };

    let rafId = 0;
    let lastNow = performance.now();
    const startTime = lastNow;
    let coreSpin = 0;
    let smoothMx = 0.5;
    let smoothMy = 0.5;

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = (now - startTime) * 0.001;

      if (!width || !height || (!runningRef.current && readyFiredRef.current)) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const rawMx = typeof mx?.get === "function" ? mx.get() : 0.5;
      const rawMy = typeof my?.get === "function" ? my.get() : 0.5;
      const damp = 1 - Math.exp(-dt * 4.5);
      smoothMx += (rawMx - smoothMx) * damp;
      smoothMy += (rawMy - smoothMy) * damp;

      if (!pointerDownRef.current) {
        if (Math.abs(velYRef.current) > 0.0001 || Math.abs(velXRef.current) > 0.0001) {
          velYRef.current *= 0.93;
          velXRef.current *= 0.93;
          rotYRef.current += velYRef.current;
          rotXRef.current = Math.max(-0.7, Math.min(0.7, rotXRef.current + velXRef.current));
          targetRotYRef.current = rotYRef.current;
          targetRotXRef.current = rotXRef.current;
        } else {
          const easeDamp = 1 - Math.exp(-dt * 4);
          rotYRef.current += (targetRotYRef.current - rotYRef.current) * easeDamp;
          rotXRef.current += (targetRotXRef.current - rotXRef.current) * easeDamp;
        }
      }

      if (!reducedMotion) {
        coreSpin += dt * 0.14;
      }
      bumpRef.current *= 0.94;

      const unitPx = getUnitPx();

      const cx = width / 2;
      const cy = height / 2 - (smoothMy - 0.5) * unitPx * 0.14;

      ctx.clearRect(0, 0, width, height);

      // Soft outer glow
      const outerGlow = ctx.createRadialGradient(cx, cy, unitPx * 0.25, cx, cy, unitPx * 2.15);
      outerGlow.addColorStop(0, `rgba(0, 229, 212, ${0.24 + bumpRef.current * 0.12})`);
      outerGlow.addColorStop(0.45, "rgba(0, 200, 255, 0.07)");
      outerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, unitPx * 2.15, 0, Math.PI * 2);
      ctx.fill();

      const shellYaw = rotYRef.current + (smoothMx - 0.5) * 0.25;
      const shellPitch = rotXRef.current + (smoothMy - 0.5) * 0.22;

      // Wireframe icosahedron lattice behind/around core
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let i = 0; i < ICO_EDGES.length; i++) {
        const [ia, ib] = ICO_EDGES[i];
        const pa = project(RAW_ICO_VERTS[ia], coreSpin, shellPitch * 0.5, cx, cy, unitPx);
        const pb = project(RAW_ICO_VERTS[ib], coreSpin, shellPitch * 0.5, cx, cy, unitPx);
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
      }
      ctx.stroke();

      // Core plasma sphere (compact 0.98 so surrounding nodes stand clear)
      const floatOff = reducedMotion ? 0 : Math.sin(elapsed * 1.8) * (unitPx * 0.04);
      const coreR = unitPx * 0.98;
      const coreGrad = ctx.createRadialGradient(
        cx + coreR * 0.28,
        cy + floatOff - coreR * 0.28,
        coreR * 0.08,
        cx,
        cy + floatOff,
        coreR,
      );
      coreGrad.addColorStop(0, "#8EFDF0");
      coreGrad.addColorStop(0.32, "#00E5D4");
      coreGrad.addColorStop(0.7, "#009CA3");
      coreGrad.addColorStop(1, "#033B3A");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy + floatOff, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Orbit shell rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.13)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, SHELL * unitPx, SHELL * unitPx * 0.26, 0.02, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(0.55 + (smoothMx - 0.5) * 0.15);
      ctx.strokeStyle = "rgba(0, 229, 212, 0.24)";
      ctx.beginPath();
      ctx.ellipse(0, 0, SHELL * unitPx, SHELL * unitPx * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Fibonacci dense particle sphere
      for (let i = 0; i < shellPts.length; i++) {
        const pt = project(shellPts[i], coreSpin, shellPitch * 0.5, cx, cy, unitPx);
        const alpha = Math.max(0.18, Math.min(0.9, (pt.z + 2.4) / 4.2));
        ctx.fillStyle = `rgba(0, 200, 255, ${alpha})`;
        const r = Math.max(0.85, 1.35 * pt.scale);
        ctx.fillRect(pt.x - r * 0.5, pt.y - r * 0.5, r, r);
      }

      // Skill Nodes + Synapse Wires + Traveling Data Pulses + DOM Tag Sync
      const curActive = activeRef.current;
      const center2D = project({ x: 0, y: 0, z: 0 }, shellYaw, shellPitch, cx, cy, unitPx);
      const projMap: Partial<Record<SkillId, ProjectedNodeInfo>> = {};

      ORDER.forEach((id, idx) => {
        const pos = POS[id];
        const isSel = id === curActive;
        const isRel =
          curActive === "infra" ||
          LINKS.some(([a, b]) => (a === curActive && b === id) || (b === curActive && a === id));

        const p2 = project(pos, shellYaw, shellPitch, cx, cy, unitPx);
        const wireInner = project(
          { x: pos.x * 0.14, y: pos.y * 0.14, z: pos.z * 0.14 },
          shellYaw,
          shellPitch,
          cx,
          cy,
          unitPx,
        );

        // Connecting wire
        ctx.strokeStyle = isSel ? "rgba(0, 229, 212, 0.9)" : "rgba(107, 102, 92, 0.42)";
        ctx.lineWidth = isSel ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(wireInner.x, wireInner.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Data pulse flowing from node into core
        const pulseFrac = reducedMotion ? 0.35 : (elapsed * 0.35 + idx * 0.13) % 1;
        const sFactor = 1 - pulseFrac * 0.86;
        const pulse2D = project(
          { x: pos.x * sFactor, y: pos.y * sFactor, z: pos.z * sFactor },
          shellYaw,
          shellPitch,
          cx,
          cy,
          unitPx,
        );
        ctx.fillStyle = isSel ? "#00E5D4" : "#38BDF8";
        ctx.beginPath();
        ctx.arc(pulse2D.x, pulse2D.y, isSel ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();

        // Selection halo
        if (isSel) {
          const haloPulse = reducedMotion ? 1 : 1 + Math.sin(elapsed * 3) * 0.12;
          ctx.fillStyle = "rgba(0, 229, 212, 0.25)";
          ctx.beginPath();
          ctx.arc(p2.x, p2.y, 13 * haloPulse, 0, Math.PI * 2);
          ctx.fill();
        }

        // Node sphere dot
        const dotR = (isSel ? 7.5 : isRel ? 5.5 : 4.5) * p2.scale;
        ctx.fillStyle = isSel ? "#00E5D4" : "#E0F2FE";
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, dotR, 0, Math.PI * 2);
        ctx.fill();

        const facing = Math.max(0, Math.min(1, (p2.z + 1.2) / 2.2));
        const inFrame =
          Math.abs(p2.x - center2D.x) <= width * 0.52 &&
          Math.abs(p2.y - center2D.y) <= height * 0.52;

        projMap[id] = {
          x: p2.x,
          y: p2.y,
          facing,
          inFrame,
          priority: isSel ? 10 : facing,
        };
      });

      if (labels.current) {
        resolveOrbLabelLayout(labels.current, projMap, width, height, curActive);
      }

      if (!readyFiredRef.current) {
        readyFiredRef.current = true;
        onReady();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("click", onClick);
    };
  }, [isMobile, labels, mx, my, onReady, pick, reducedMotion, sel]);

  // Trigger pointer hover when dragging? Ignore hover clears for simplicity
  void hover;

  return <canvas ref={canvasRef} className="block w-full h-full" />;
}
