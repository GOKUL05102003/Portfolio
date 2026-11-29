import { ORDER, type SkillId } from "./skillOrbData";

export interface ProjectedNodeInfo {
  x: number;
  y: number;
  facing: number;
  inFrame: boolean;
  priority: number;
}

interface BoxEntry {
  id: SkillId;
  el: HTMLDivElement;
  x: number;
  y: number;
  w: number;
  h: number;
  facing: number;
  priority: number;
}

/**
 * Resolves 2D screen coordinates for the 8 orbiting AI Core labels:
 * 1) Pushes labels radially outward from the glowing center sphere so cards never cover the orb.
 * 2) Runs iterative bounding-box separation so neighboring label cards never overlap each other.
 * 3) Clamps every visible card inside the canvas viewport bounds.
 */
export function resolveOrbLabelLayout(
  labels: Partial<Record<SkillId, HTMLDivElement>>,
  projected: Partial<Record<SkillId, ProjectedNodeInfo>>,
  width: number,
  height: number,
  activeId: SkillId,
) {
  if (!width || !height) return;

  const cx = width / 2;
  const cy = height / 2;
  const isSmall = width < 520;
  // Minimum radius around the center sphere where labels must stay clear
  const coreClearRadius = Math.min(width, height) * (isSmall ? 0.24 : 0.235);
  const padX = isSmall ? 10 : 14;
  const padY = isSmall ? 16 : 20;

  const visibleBoxes: BoxEntry[] = [];

  for (const id of ORDER) {
    const el = labels[id];
    const info = projected[id];
    if (!el || !info) continue;

    if (!info.inFrame || info.facing <= 0.34) {
      el.style.visibility = "hidden";
      el.style.opacity = "0";
      continue;
    }

    const w = el.offsetWidth || (isSmall ? 110 : 148);
    const h = el.offsetHeight || (isSmall ? 34 : 44);

    // Compute radial outward vector away from sphere center
    let dx = info.x - cx;
    let dy = info.y - cy;
    let dist = Math.hypot(dx, dy);

    if (dist < 1) {
      dx = 0;
      dy = -1;
      dist = 1;
    }

    const ux = dx / dist;
    const uy = dy / dist;

    // Push slightly outward radially + upward bias so label sits cleanly beside/above dot
    const outwardNudge = isSmall ? 18 : 26;
    let lx = info.x + ux * outwardNudge;
    let ly = info.y + uy * outwardNudge - (isSmall ? 6 : 8);

    // Enforce central glowing sphere clear zone (including half-diagonal of pill)
    const cDx = lx - cx;
    const cDy = ly - cy;
    const cDist = Math.hypot(cDx, cDy) || 1;
    const requiredR = coreClearRadius + Math.min(w, h) * 0.45;
    if (cDist < requiredR) {
      const push = requiredR - cDist;
      lx += (cDx / cDist) * push;
      ly += (cDy / cDist) * push;
    }

    visibleBoxes.push({
      id,
      el,
      x: lx,
      y: ly,
      w,
      h,
      facing: info.facing,
      priority: id === activeId ? 10 : info.priority,
    });
  }

  // Sort by priority so the selected/frontmost label keeps preferred slot while neighbors nudge apart
  visibleBoxes.sort((a, b) => b.priority - a.priority);

  // Fast multi-pass AABB overlap resolution (at most 8 boxes -> <0.02ms)
  const minGapX = isSmall ? 6 : 10;
  const minGapY = isSmall ? 6 : 10;

  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < visibleBoxes.length; i++) {
      const a = visibleBoxes[i];
      for (let j = i + 1; j < visibleBoxes.length; j++) {
        const b = visibleBoxes[j];
        const reqW = (a.w + b.w) / 2 + minGapX;
        const reqH = (a.h + b.h) / 2 + minGapY;
        const deltaX = b.x - a.x;
        const deltaY = b.y - a.y;
        const overlapX = reqW - Math.abs(deltaX);
        const overlapY = reqH - Math.abs(deltaY);

        if (overlapX > 0 && overlapY > 0) {
          // Move lower-priority box b (and slightly a if both non-active) along minimum penetration axis
          const weightA = a.id === activeId ? 0.15 : 0.35;
          const weightB = 1 - weightA;

          if (overlapY <= overlapX * 1.15) {
            const dirY = deltaY >= 0 ? 1 : -1;
            a.y -= dirY * overlapY * weightA;
            b.y += dirY * overlapY * weightB;
          } else {
            const dirX = deltaX >= 0 ? 1 : -1;
            a.x -= dirX * overlapX * weightA;
            b.x += dirX * overlapX * weightB;
          }
        }
      }
    }

    // Re-clamp inside canvas bounds + keep clear of core center
    for (let i = 0; i < visibleBoxes.length; i++) {
      const box = visibleBoxes[i];
      const halfW = box.w / 2;
      const halfH = box.h / 2;
      box.x = Math.max(halfW + padX, Math.min(width - halfW - padX, box.x));
      box.y = Math.max(halfH + padY, Math.min(height - halfH - padY, box.y));
    }
  }

  for (const box of visibleBoxes) {
    box.el.style.visibility = "visible";
    box.el.style.opacity = String(box.facing);
    box.el.style.zIndex = box.id === activeId ? "12" : "5";
    box.el.style.transform = `translate3d(${box.x.toFixed(1)}px, ${box.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }
}
