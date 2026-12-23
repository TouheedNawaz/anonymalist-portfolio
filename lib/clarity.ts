/**
 * Illustrative GAN training model for the Epoch 00 hero controls.
 *
 * This is a teaching toy, not Touheed's real hyperparameters: four
 * normalised controls (0..1) combine into a Sample Clarity score.
 * Learning rate is deliberately non-monotonic — too low undertrains,
 * the sweet spot converges, too high destabilises training again.
 */

export interface TrainingControls {
  /** Gradient flow: low = vanishing gradients, samples stay noise. */
  gradientFlow: number;
  /** Learning rate: sweet spot ~0.65, higher destabilises. */
  learningRate: number;
  /** Latent dimension (z): larger latent vector, more detail. */
  latentDimension: number;
  /** Sampling temperature: low = clean/repetitive, high = diverse/noisy. */
  temperature: number;
}

export const DEFAULT_CONTROLS: TrainingControls = {
  gradientFlow: 0.55,
  learningRate: 0.35,
  latentDimension: 0.5,
  temperature: 0.5,
};

export type TrainingStatus = "UNDERTRAINED" | "CONVERGING" | "CONVERGED" | "UNSTABLE";

export interface ClarityResult {
  /** 0..100 */
  clarity: number;
  status: TrainingStatus;
}

const LR_SWEET_SPOT = 0.65;
const LR_SIGMA = 0.22;
const LR_UNSTABLE = 0.85;

export function computeClarity(c: TrainingControls): ClarityResult {
  // Gaussian around the sweet spot: pushing LR to max collapses the score.
  const lrScore = Math.exp(
    -((c.learningRate - LR_SWEET_SPOT) ** 2) / (2 * LR_SIGMA ** 2),
  );
  const latentScore = 0.35 + 0.65 * c.latentDimension;
  const temperatureScore = 1 - 0.55 * c.temperature;

  const clarity = Math.round(
    100 *
      (0.34 * c.gradientFlow +
        0.34 * lrScore +
        0.18 * latentScore +
        0.14 * temperatureScore),
  );

  const status: TrainingStatus =
    c.learningRate > LR_UNSTABLE
      ? "UNSTABLE"
      : clarity >= 85
        ? "CONVERGED"
        : clarity >= 65
          ? "CONVERGING"
          : "UNDERTRAINED";

  return { clarity, status };
}

/** Human readouts for the sliders (illustrative scales). */
export const READOUTS = {
  gradientFlow: (v: number) => `${Math.round(v * 100)}%`,
  learningRate: (v: number) => {
    const lr = 0.00005 * 10 ** (v * 1.7);
    return lr.toExponential(1).replace("e-", "e−");
  },
  latentDimension: (v: number) => `z = ${Math.round(8 + v * 120)}`,
  temperature: (v: number) => (0.2 + v * 1.6).toFixed(2),
} as const;
