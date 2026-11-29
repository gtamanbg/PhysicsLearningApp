import type { ComponentType } from 'preact';
import { BlackbodyCurves, ConcaveMirror, DoubleSlitGeometry, GammaPlot, LightClock, Telescope, ThinFilm } from './col6';
import { CapacitorEnergyPlot, DipoleField, ParticleInB, PotentialProfile, ResonanceCurves, RodOnRails } from './col5';
import { CarnotCycle, Microstates, WallCollision } from './col4';
import { GravityWell, InertiaShapes, RadianFig, ShmCircle, TorqueFig, TravellingWave } from './col3';
import { BankedCurveFig, Collision2DFig, DragCurves, EnergyDiagramFig, ImpulseFig, InclinePulleyFig } from './col2';
import { DotProjection, PowerLawPlot, RangeVsAngle, RelativeVelocityFig, Vector3D } from './col1';
import { AreaScale, PowersScale, PrefixLadder, RulerReading } from './measurement';
import { BalanceFig, FractionBars, GeometryShapes, NumberLine, ProportionGraphs, RiemannFig, RightTriangle, SecantTangent, SineAnnotated, SlopeTriangle, TwoLines, UnitCircle, VectorComponentsFig } from './math';
import { EnergyTransfer, FbdCrate, IvCurves, KinematicsStack, ProtectionDiagram, SpringWork, VtArea, XtWalk } from './physics';
import { CircuitLegend, SimpleCircuit, TwoResistors } from './circuits';
import { ClampMeter, MeterInternals } from './instruments';
import { ResistivityScale, WireGeometry } from './conductors';
import { FaultBoard } from './faults';
import { HeatingCurve, LoadProfileChart, Sankey } from './energy';
import { LatchingCircuit, RelayAnatomy, WireField } from './magnetism';
import { InductorSwitch, PowerSystemChain, TransformerDiagram } from './transformers';
import { PhasorDiagram, SinglePhaseSupply, ThreePhaseWaves } from './supply';
import { EarthingDiagram, MotorNameplate, RotatingFieldFig } from './machines';
import { CapacitorPlates, ComplexPlane, RightTriangle2, VIWaves } from './reactive';
import { PvCurves, RatingLabels } from './ratings';
import { ReflectionLaw, PlaneMirrorImage, FibreTir, LensRays, AtomModel, EnergyLevels, DecayCurve, EmSpectrum } from './hs5';
import { Oscillators, WaveAnatomy, LongitudinalWave, SoundLevels, FieldLines, BarMagnet, AcGenerator, HouseholdEnergyChart } from './hs4';
import { PressureFootprints, DepthPressure, HydraulicPress, BuoyancyFig, WaterHeatingCurve, HeatTransferModes, GasLawsPlot, HeatEngineFig } from './hs3';
import { FrictionGraph, BalanceBeam, InverseSquare, CircularMotionFig, EnergyTrack, CollisionCarts, SimpleMachines } from './hs2';
import { PrecisionAccuracy, DensityBlocks, VectorAdd, FreeFallStrobe, Trajectories } from './hs1';
import { EulerFig, ExpDecayFig, Parabola } from './math2';
import { ConductorColours, DiagramTypes, NodeCircuit, SymbolCard, SymbolSheet, TwoSourceCircuit } from './diagrams';

/**
 * Figure registry: content refers to figures by id. The validator reads the
 * quoted keys below to check that every referenced id exists.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const FIGURES: Record<string, ComponentType<any>> = {
  'prefix-ladder': PrefixLadder,
  'ruler-reading': RulerReading,
  'powers-scale': PowersScale,
  'area-scale': AreaScale,
  'number-line': NumberLine,
  'fraction-bars': FractionBars,
  'balance': BalanceFig,
  'slope-triangle': SlopeTriangle,
  'geometry-shapes': GeometryShapes,
  'right-triangle': RightTriangle,
  'unit-circle': UnitCircle,
  'vector-components': VectorComponentsFig,
  'sine-annotated': SineAnnotated,
  'secant-tangent': SecantTangent,
  'riemann': RiemannFig,
  'proportion-graphs': ProportionGraphs,
  'two-lines': TwoLines,
  'xt-walk': XtWalk,
  'vt-area': VtArea,
  'fbd-crate': FbdCrate,
  'energy-transfer': EnergyTransfer,
  'iv-curves': IvCurves,
  'kinematics-stack': KinematicsStack,
  'spring-work': SpringWork,
  'protection-diagram': ProtectionDiagram,
  'circuit-legend': CircuitLegend,
  'simple-circuit': SimpleCircuit,
  'two-resistors': TwoResistors,
  'symbol-sheet': SymbolSheet,
  'symbol-card': SymbolCard,
  'diagram-types': DiagramTypes,
  'conductor-colours': ConductorColours,
  'node-circuit': NodeCircuit,
  'two-source-circuit': TwoSourceCircuit,
  'resistivity-scale': ResistivityScale,
  'wire-geometry': WireGeometry,
  'fault-board': FaultBoard,
  'sankey': Sankey,
  'heating-curve': HeatingCurve,
  'load-profile': LoadProfileChart,
  'wire-field': WireField,
  'relay-anatomy': RelayAnatomy,
  'latching-circuit': LatchingCircuit,
  'inductor-switch': InductorSwitch,
  'transformer-diagram': TransformerDiagram,
  'power-system-chain': PowerSystemChain,
  'single-phase-supply': SinglePhaseSupply,
  'three-phase-waves': ThreePhaseWaves,
  'phasor-diagram': PhasorDiagram,
  'rotating-field': RotatingFieldFig,
  'motor-nameplate': MotorNameplate,
  'earthing-diagram': EarthingDiagram,
  'complex-plane': ComplexPlane,
  'capacitor-plates': CapacitorPlates,
  'rx-triangle': RightTriangle2,
  'vi-waves': VIWaves,
  'rating-labels': RatingLabels,
  'pv-curves': PvCurves,
  'precision-accuracy': PrecisionAccuracy,
  'density-blocks': DensityBlocks,
  'vector-add': VectorAdd,
  'free-fall-strobe': FreeFallStrobe,
  'trajectories': Trajectories,
  'friction-graph': FrictionGraph,
  'balance-beam': BalanceBeam,
  'inverse-square': InverseSquare,
  'circular-motion': CircularMotionFig,
  'energy-track': EnergyTrack,
  'collision-carts': CollisionCarts,
  'simple-machines': SimpleMachines,
  'pressure-footprints': PressureFootprints,
  'depth-pressure': DepthPressure,
  'hydraulic-press': HydraulicPress,
  'buoyancy-fig': BuoyancyFig,
  'water-heating-curve': WaterHeatingCurve,
  'heat-transfer-modes': HeatTransferModes,
  'gas-laws': GasLawsPlot,
  'heat-engine': HeatEngineFig,
  'oscillators': Oscillators,
  'wave-anatomy': WaveAnatomy,
  'longitudinal-wave': LongitudinalWave,
  'sound-levels': SoundLevels,
  'field-lines': FieldLines,
  'bar-magnet': BarMagnet,
  'ac-generator': AcGenerator,
  'household-energy': HouseholdEnergyChart,
  'reflection-law': ReflectionLaw,
  'plane-mirror': PlaneMirrorImage,
  'fibre-tir': FibreTir,
  'lens-rays': LensRays,
  'atom-model': AtomModel,
  'energy-levels': EnergyLevels,
  'decay-curve': DecayCurve,
  'em-spectrum': EmSpectrum,
  'parabola': Parabola,
  'exp-decay': ExpDecayFig,
  'euler-fig': EulerFig,
  'meter-internals': MeterInternals,
  'clamp-meter': ClampMeter,
  'power-law-plot': PowerLawPlot,
  'vector-3d': Vector3D,
  'dot-projection': DotProjection,
  'relative-velocity': RelativeVelocityFig,
  'range-vs-angle': RangeVsAngle,
  'incline-pulley': InclinePulleyFig,
  'drag-curves': DragCurves,
  'banked-curve': BankedCurveFig,
  'energy-diagram': EnergyDiagramFig,
  'impulse-graph': ImpulseFig,
  'collision-2d': Collision2DFig,
  'radian': RadianFig,
  'inertia-shapes': InertiaShapes,
  'torque': TorqueFig,
  'gravity-well': GravityWell,
  'shm-circle': ShmCircle,
  'travelling-wave': TravellingWave,
  'carnot-cycle': CarnotCycle,
  'wall-collision': WallCollision,
  'microstates': Microstates,
  'dipole-field': DipoleField,
  'potential-profile': PotentialProfile,
  'capacitor-energy-plot': CapacitorEnergyPlot,
  'particle-in-b': ParticleInB,
  'rod-on-rails': RodOnRails,
  'resonance-curves': ResonanceCurves,
  'concave-mirror': ConcaveMirror,
  'telescope': Telescope,
  'double-slit': DoubleSlitGeometry,
  'thin-film': ThinFilm,
  'light-clock': LightClock,
  'gamma-plot': GammaPlot,
  'blackbody-curves': BlackbodyCurves,
};
