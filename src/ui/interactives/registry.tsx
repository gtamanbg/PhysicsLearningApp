import type { ComponentType } from 'preact';
import { BlackbodyLab, InterferenceLab, RelativityLab } from './ModernLabs';
import { CyclotronLab, FieldMapLab, MotionalEmfLab, RlcResonanceLab } from './EMLabs';
import { EntropyMixLab, MaxwellLab, PVProcessLab } from './ThermoLabs';
import { OrbitLab, RollingLab, ShmEnergyLab, SkaterLab, StandingWaveLab } from './RotationLabs';
import { BankedCurveLab, DragLab, EnergyDiagramLab, InclinePulleyLab } from './DynamicsLabs';
import { DotCrossLab } from './VectorLab3D';
import { ConversionExplorer } from './ConversionExplorer';
import { EnergyMeterLab, ForceLab, MotionLab, ProportionLab, VectorLab } from './MechanicsLabs';
import { CircuitLab, OhmLab, ProtectionLab, SineRmsLab } from './ElectricLabs';
import { AccumulationLab, TangentLab } from './CalculusLabs';
import { MeterLoadingLab } from './InstrumentLabs';
import { KirchhoffLab } from './KirchhoffLab';
import { ResistanceTemperatureLab, VoltageDropLab } from './ConductorLabs';
import { FaultFinderLab } from './FaultFinderLab';
import { EnergyChainLab, LoadProfileLab } from './EnergyLabs';
import { FieldInductionLab, LatchingLab } from './MagnetismLabs';
import { GridBalanceLab, RLLab, TransformerLab } from './PowerSystemLabs';
import { SocketTesterLab, ThreePhaseLab } from './SupplyLabs';
import { EarthingLab, MotorLab } from './MachineLabs';
import { ImpedanceLab, PowerFactorLab, RCLab } from './ReactiveLabs';
import { EvPvLab, RatingLab } from './RatingLabs';
import { ProjectileLab } from './ProjectileLab';
import { RefractionLab, LensLab, DecayLab, PhotoelectricLab } from './OpticsLabs';
import { OscillationLab, WaveLab, CoulombLab } from './WaveLabs';
import { PressureDepthLab, BuoyancyLab, CalorimetryLab, InsulationLab, GasLab, HeatEngineLab } from './ThermalLabs';
import { FrictionLab, MomentLab, CollisionLab, RampEnergyLab } from './MechanicsLabs2';
import { EulerLab } from './EulerLab';

/**
 * Interactive registry: content refers to interactives by id. The validator
 * reads the quoted keys below to check that every referenced id exists.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const INTERACTIVES: Record<string, ComponentType<any>> = {
  'conversion-explorer': ConversionExplorer,
  'motion-lab': MotionLab,
  'force-lab': ForceLab,
  'vector-lab': VectorLab,
  'proportion-lab': ProportionLab,
  'energy-meter': EnergyMeterLab,
  'ohm-lab': OhmLab,
  'circuit-lab': CircuitLab,
  'sine-rms-lab': SineRmsLab,
  'protection-lab': ProtectionLab,
  'tangent-lab': TangentLab,
  'accumulation-lab': AccumulationLab,
  'meter-loading-lab': MeterLoadingLab,
  'kirchhoff-lab': KirchhoffLab,
  'resistance-temperature-lab': ResistanceTemperatureLab,
  'voltage-drop-lab': VoltageDropLab,
  'fault-finder-lab': FaultFinderLab,
  'energy-chain-lab': EnergyChainLab,
  'load-profile-lab': LoadProfileLab,
  'field-induction-lab': FieldInductionLab,
  'latching-lab': LatchingLab,
  'rl-lab': RLLab,
  'transformer-lab': TransformerLab,
  'grid-balance-lab': GridBalanceLab,
  'socket-tester-lab': SocketTesterLab,
  'three-phase-lab': ThreePhaseLab,
  'motor-lab': MotorLab,
  'earthing-lab': EarthingLab,
  'rc-lab': RCLab,
  'impedance-lab': ImpedanceLab,
  'power-factor-lab': PowerFactorLab,
  'rating-lab': RatingLab,
  'projectile-lab': ProjectileLab,
  'friction-lab': FrictionLab,
  'moment-lab': MomentLab,
  'collision-lab': CollisionLab,
  'ramp-energy-lab': RampEnergyLab,
  'pressure-depth-lab': PressureDepthLab,
  'buoyancy-lab': BuoyancyLab,
  'calorimetry-lab': CalorimetryLab,
  'insulation-lab': InsulationLab,
  'gas-lab': GasLab,
  'heat-engine-lab': HeatEngineLab,
  'oscillation-lab': OscillationLab,
  'wave-lab': WaveLab,
  'coulomb-lab': CoulombLab,
  'refraction-lab': RefractionLab,
  'lens-lab': LensLab,
  'decay-lab': DecayLab,
  'photoelectric-lab': PhotoelectricLab,
  'ev-pv-lab': EvPvLab,
  'euler-lab': EulerLab,
  'dot-cross-lab': DotCrossLab,
  'incline-pulley-lab': InclinePulleyLab,
  'drag-lab': DragLab,
  'banked-curve-lab': BankedCurveLab,
  'energy-diagram-lab': EnergyDiagramLab,
  'rolling-lab': RollingLab,
  'skater-lab': SkaterLab,
  'orbit-lab': OrbitLab,
  'shm-energy-lab': ShmEnergyLab,
  'standing-wave-lab': StandingWaveLab,
  'pv-process-lab': PVProcessLab,
  'maxwell-lab': MaxwellLab,
  'entropy-mix-lab': EntropyMixLab,
  'field-map-lab': FieldMapLab,
  'cyclotron-lab': CyclotronLab,
  'motional-emf-lab': MotionalEmfLab,
  'rlc-resonance-lab': RlcResonanceLab,
  'interference-lab': InterferenceLab,
  'relativity-lab': RelativityLab,
  'blackbody-lab': BlackbodyLab,
};
