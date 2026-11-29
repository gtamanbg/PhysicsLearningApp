import type { Lesson } from '../types';
import { colGeometricOptics, colWaveOptics, colRelativityIntro, colQuantumIntro } from './col-optics-modern';
import { colElectricField, colPotential, colCapacitance, colRcCircuits, colMagneticForce, colFaraday, colAcCircuits } from './col-em';
import { colFirstLaw, colKineticTheory, colSecondLaw } from './col-thermo';
import { colRotation, colTorque, colAngularMomentum, colGravitation, colShm, colWaves } from './col-rotation-waves';
import { colNewtonModels, colFrictionDrag, colCircularDynamics, colPotentialEnergy, colMomentumCollisions } from './col-dynamics';
import { colDimensionalAnalysis, colVectors, colProjectiles, colRelativeMotion } from './col-tools-kinematics';
import { hsMeasurement } from './hs-measurement';
import { hsSpeedGraphs, hsAcceleration } from './hs-motion';
import { hsForces, hsWorkEnergyPower } from './hs-mechanics';
import { hsElectricalQuantities, elOhmsLaw } from './electric-basics';
import { elSeriesParallel, elAcRms, elProtection } from './electric-trade';
import { colCalculusMotion, colVariableForceWork } from './college';
import { elCircuitDiagrams } from './el-diagrams';
import { elInstruments } from './el-instruments';
import { elKirchhoff } from './el-kirchhoff';
import { elConductorsInsulators, elConductorResistance } from './el-conductors';
import { elFaultFinding } from './el-fault-finding';
import { elPowerEfficiency } from './el-power';
import { elLoadEstimation } from './el-load-estimation';
import { elMagnetismInduction } from './el-magnetism';
import { elAutomationBasics } from './el-automation';
import { elInductance } from './el-inductance';
import { elTransformers } from './el-transformers';
import { elEnergySystem } from './el-energy-system';
import { elSinglePhase, elThreePhase } from './el-supply';
import { elGeneratorsMotors } from './el-machines';
import { elEarthingSystems } from './el-earthing';
import { elCapacitance } from './el-capacitance';
import { elImpedance, elPowerFactor, elPhasors } from './el-ac-circuits';
import { elNameplates, elEvStorageRes } from './el-ratings-ev';
import { hsLightReflection, hsRefraction, hsLenses, hsAtoms, hsNuclear, hsQuantumIntro } from './hs-light-atoms';
import { hsOscillations, hsWaves, hsSound, hsChargeField, hsSimpleCircuits, hsHouseholdEnergy, hsMagnetism, hsInduction } from './hs-waves-electricity';
import { hsPressure, hsFluidPressure, hsBuoyancy, hsTemperatureHeat, hsHeatTransfer, hsGases, hsThermodynamicsIntro } from './hs-fluids-thermal';
import { hsFriction, hsEquilibrium, hsGravitation, hsCircularMotion, hsEnergyConservation, hsMomentum, hsSimpleMachines } from './hs-forces-energy';
import { hsUncertainty, hsDensity, hsScalarsVectors, hsFreeFall, hsProjectiles } from './hs-quantities';

/** Delivered physics lessons, in curriculum order. */
export const LESSONS: Lesson[] = [
  hsMeasurement, hsUncertainty, hsDensity, hsScalarsVectors, hsSpeedGraphs, hsAcceleration, hsFreeFall, hsProjectiles, hsForces, hsFriction, hsEquilibrium, hsGravitation, hsCircularMotion, hsWorkEnergyPower, hsEnergyConservation, hsMomentum, hsSimpleMachines, hsPressure, hsFluidPressure, hsBuoyancy, hsTemperatureHeat, hsHeatTransfer, hsGases, hsThermodynamicsIntro, hsOscillations, hsWaves, hsSound, hsChargeField, hsElectricalQuantities, hsSimpleCircuits, hsHouseholdEnergy, hsMagnetism, hsInduction, hsLightReflection, hsRefraction, hsLenses, hsAtoms, hsNuclear, hsQuantumIntro,
  elOhmsLaw, elConductorsInsulators, elConductorResistance, elSeriesParallel, elPowerEfficiency, elLoadEstimation, elKirchhoff, elCircuitDiagrams, elInstruments, elMagnetismInduction, elInductance, elCapacitance, elAcRms, elImpedance, elPowerFactor, elPhasors, elTransformers, elEnergySystem, elSinglePhase, elThreePhase, elGeneratorsMotors, elProtection, elEarthingSystems, elFaultFinding, elNameplates, elAutomationBasics, elEvStorageRes,
  colCalculusMotion, colDimensionalAnalysis, colVectors, colProjectiles, colRelativeMotion, colNewtonModels, colFrictionDrag, colCircularDynamics, colVariableForceWork, colPotentialEnergy, colMomentumCollisions, colRotation, colTorque, colAngularMomentum, colGravitation, colShm, colWaves, colFirstLaw, colKineticTheory, colSecondLaw, colElectricField, colPotential, colCapacitance, colRcCircuits, colMagneticForce, colFaraday, colAcCircuits, colGeometricOptics, colWaveOptics, colRelativityIntro, colQuantumIntro,
];
