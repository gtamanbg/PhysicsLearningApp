/**
 * A simulated extra-low-voltage (12 V DC) training board for fault finding.
 *
 *   + P ─F─ A ─S─ B ─J─ B' ─L1─ C ═(L2 ∥ L3)═ D ─W─ N −
 *
 * F fuse, S switch (closed), J a screw-terminal joint, L1 a series lamp,
 * L2 ∥ L3 two parallel lamps, W the return conductor. Lamps are modelled as
 * fixed resistances (a simplification: real filaments change resistance with
 * temperature). Every node voltage is measured against N (battery −).
 * Exactly one fault is present at a time (or none).
 */

export const NODES = ['P', 'A', 'B', "B'", 'C', 'D', 'N'] as const;
export type NodeId = (typeof NODES)[number];

export type FaultId = 'none' | 'fuse-open' | 'switch-open' | 'joint-high' | 'l1-open' | 'l2-open' | 'return-open';

export const FAULTS: { id: FaultId; label: string; element: string }[] = [
  { id: 'fuse-open', label: 'Fuse F has blown (open)', element: 'F' },
  { id: 'switch-open', label: 'Switch S contact does not close (open)', element: 'S' },
  { id: 'joint-high', label: 'High-resistance joint J (loose or corroded terminal)', element: 'J' },
  { id: 'l1-open', label: 'Lamp L1 open (broken filament)', element: 'L1' },
  { id: 'l2-open', label: 'Lamp L2 open (broken filament)', element: 'L2' },
  { id: 'return-open', label: 'Return conductor W broken (open)', element: 'W' },
];

export const BOARD = { E: 12, L1: 4, L2: 8, L3: 8, Rjoint: 8 } as const;

export interface BoardState {
  I: number;
  V: Record<NodeId, number>;
  lamps: { L1: { V: number; I: number; P: number }; L2: { V: number; I: number; P: number }; L3: { V: number; I: number; P: number } };
  joint: { V: number; P: number };
}

export function solveBoard(fault: FaultId): BoardState {
  const { E, L1, L2, L3, Rjoint } = BOARD;
  const l2 = fault === 'l2-open' ? Infinity : L2;
  const pair = l2 === Infinity ? L3 : (l2 * L3) / (l2 + L3);
  // series elements from P to N, each between consecutive nodes
  const series: number[] = [
    fault === 'fuse-open' ? Infinity : 0, // F: P–A
    fault === 'switch-open' ? Infinity : 0, // S: A–B
    fault === 'joint-high' ? Rjoint : 0, // J: B–B'
    fault === 'l1-open' ? Infinity : L1, // L1: B'–C
    pair, // L2 ∥ L3: C–D
    fault === 'return-open' ? Infinity : 0, // W: D–N
  ];
  const openIdx = series.findIndex((r) => r === Infinity);
  const V = {} as Record<NodeId, number>;
  let I = 0;
  if (openIdx >= 0) {
    // no current: every node before the break sits at +E, every node after it at 0 V
    NODES.forEach((n, i) => { V[n] = i <= openIdx ? E : 0; });
  } else {
    I = E / series.reduce((a, b) => a + b, 0);
    let v = E;
    V.P = v;
    series.forEach((r, i) => { v -= I * r; V[NODES[i + 1]] = Math.abs(v) < 1e-12 ? 0 : v; });
  }
  const Vpair = V.C - V.D;
  const i2 = l2 === Infinity ? 0 : Vpair / l2, i3 = Vpair / L3;
  const VL1 = V["B'"] - V.C;
  return {
    I, V,
    lamps: { L1: { V: VL1, I, P: VL1 * I }, L2: { V: Vpair, I: i2, P: Vpair * i2 }, L3: { V: Vpair, I: i3, P: Vpair * i3 } },
    joint: { V: V.B - V["B'"], P: (V.B - V["B'"]) * I },
  };
}

/** Voltmeter reading with the red probe on `red` and the black probe on `black`. */
export const meterReading = (s: BoardState, red: NodeId, black: NodeId) => s.V[red] - s.V[black];

/** Lamp appearance from its power relative to the healthy-board value. */
export function lampLook(P: number, Pnormal: number): 'off' | 'dim' | 'normal' | 'bright' {
  if (P < 0.02 * Pnormal) return 'off';
  if (P < 0.7 * Pnormal) return 'dim';
  if (P > 1.3 * Pnormal) return 'bright';
  return 'normal';
}
