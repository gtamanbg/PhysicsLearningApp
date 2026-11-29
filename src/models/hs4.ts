/** High-school models: oscillations, waves, sound, electric charge and field. */

export const G = 9.81;
export const K_COULOMB = 8.99e9;
export const E_CHARGE = 1.602e-19;

export const springPeriod = (m: number, k: number) => 2 * Math.PI * Math.sqrt(m / k);
export const pendulumPeriod = (L: number, g = G) => 2 * Math.PI * Math.sqrt(L / g);
/** Displacement of a simple harmonic oscillator released from x = A at t = 0. */
export const shm = (A: number, T: number) => (t: number) => A * Math.cos((2 * Math.PI * t) / T);

export const waveSpeed = (f: number, lambda: number) => f * lambda;
/** Transverse wave y(x, t) = A sin(2π(x/λ − t/T)). */
export const wave = (A: number, lambda: number, T: number) => (x: number, t: number) => A * Math.sin(2 * Math.PI * (x / lambda - t / T));

/** Echo: the sound travels there and back. */
export const echoDistance = (v: number, t: number) => (v * t) / 2;
/** Speed of sound in air, approximately, at temperature θ (°C). */
export const soundSpeedAir = (theta: number) => 331.3 * Math.sqrt(1 + theta / 273.15);
/** Sound intensity level in dB relative to 10⁻¹² W/m². */
export const soundLevel = (I: number) => 10 * Math.log10(I / 1e-12);
/** Intensity at distance r from a point source of power P (spreading evenly). */
export const intensityAt = (P: number, r: number) => P / (4 * Math.PI * r * r);

export const coulombForce = (q1: number, q2: number, r: number) => (K_COULOMB * q1 * q2) / (r * r);
export const pointField = (q: number, r: number) => (K_COULOMB * q) / (r * r);
export const uniformField = (V: number, d: number) => V / d;
