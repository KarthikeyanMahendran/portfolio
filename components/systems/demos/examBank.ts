import katex from 'katex';

/* DEMO question bank — illustrative only. `$…$` segments are rendered with KaTeX. */
export interface Q {
  text: string;
  marks: 2 | 12;
}

export const bank: Record<string, { title: string; questions: Q[] }> = {
  u1: {
    title: 'Unit I · Differential Calculus',
    questions: [
      { text: 'Find $\\frac{dy}{dx}$ if $y = x^{3}\\sin x$.', marks: 2 },
      { text: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$.', marks: 2 },
      { text: 'State Rolle’s theorem.', marks: 2 },
      { text: 'Find the radius of curvature of $y = e^{x}$ at $x = 0$.', marks: 2 },
      { text: 'Find the maxima and minima of $f(x) = 2x^{3} - 9x^{2} + 12x + 5$.', marks: 12 },
      { text: 'Expand $e^{x}\\cos x$ using Maclaurin’s series up to $x^{4}$.', marks: 12 },
      { text: 'Find the evolute of the parabola $y^{2} = 4ax$.', marks: 12 },
    ],
  },
  u2: {
    title: 'Unit II · Matrices',
    questions: [
      {
        text: 'Find the trace of $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$.',
        marks: 2,
      },
      {
        text: 'If $\\lambda$ is an eigenvalue of $A$, show that $\\lambda^{2}$ is an eigenvalue of $A^{2}$.',
        marks: 2,
      },
      { text: 'State the Cayley–Hamilton theorem.', marks: 2 },
      {
        text: 'Is $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ invertible? Justify.',
        marks: 2,
      },
      {
        text: 'Find the eigenvalues and eigenvectors of $\\begin{pmatrix} 2 & 0 & 1 \\\\ 0 & 2 & 0 \\\\ 1 & 0 & 2 \\end{pmatrix}$.',
        marks: 12,
      },
      {
        text: 'Verify Cayley–Hamilton for $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and find $A^{-1}$.',
        marks: 12,
      },
      { text: 'Reduce $Q = x^{2} + y^{2} + z^{2} - 2xy$ to canonical form.', marks: 12 },
    ],
  },
  u3: {
    title: 'Unit III · Probability',
    questions: [
      { text: 'If $P(A) = 0.4$ and $P(B) = 0.5$ are independent, find $P(A \\cap B)$.', marks: 2 },
      { text: 'Define a probability mass function.', marks: 2 },
      { text: 'Find $E[X]$ for $X \\sim \\text{Bin}(10, 0.3)$.', marks: 2 },
      { text: 'State Bayes’ theorem.', marks: 2 },
      {
        text: 'Derive the mean and variance of the Poisson distribution $P(X = k) = \\frac{e^{-\\lambda}\\lambda^{k}}{k!}$.',
        marks: 12,
      },
      {
        text: 'If $f(x) = k x^{2}$ on $[0, 3]$, find $k$, $E[X]$ and $\\operatorname{Var}(X)$.',
        marks: 12,
      },
      {
        text: 'Three machines produce 50%, 30%, 20% of output with defect rates 3%, 4%, 5%. Find $P(\\text{machine 1} \\mid \\text{defective})$.',
        marks: 12,
      },
    ],
  },
};

export function renderMath(text: string): string {
  return text
    .split(/(\$[^$]+\$)/g)
    .map((part) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        return katex.renderToString(part.slice(1, -1), {
          throwOnError: false,
          output: 'htmlAndMathml',
        });
      }
      return part.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    })
    .join('');
}

export function pick<T>(arr: readonly T[], n: number, rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy.slice(0, n);
}
