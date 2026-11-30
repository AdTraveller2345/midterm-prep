import { MidtermSlotBlueprint } from '../types/content';

export const MIDTERM_BLUEPRINT: MidtermSlotBlueprint[] = [
  {
    slotNumber: 1,
    id: 'slot-q1',
    title: String.raw`Supremum & Infimum of Subsets of $\R$`,
    chapters: [4],
    theme: 'sup-inf',
    frequency: '6 / 6 past & practice midterms (+ 8 past final Q1s)',
    overview: String.raw`Every single Analysis 1 midterm opens (or leads) with a set $A \subset \R$ and asks you to find $\sup A$ or $\inf A$ and prove your answer rigorously. Sometimes Part (a) asks you to show $A$ is non-empty and bounded first, or to write down a definition before proving the $\sup/\inf$.`,
    occurrences: [
      {
        examLabel: 'Midterm 2023 — Ex. 1',
        summary: String.raw`$\inf A = 0$ for $A := \bigcup_{n=1}^\infty \left(\frac{1}{4n+2}, \frac{1}{4n}\right)$`,
        exerciseId: 'midterm-2023-q1',
      },
      {
        examLabel: 'Midterm 2022 — Ex. 1',
        summary: String.raw`$\sup A = 1$ for $A := \left\{\frac{q}{2^k} \mid k \in \N,\, q \in \Z,\, q < 2^k\right\}$`,
        exerciseId: 'midterm-2022-q1',
      },
      {
        examLabel: 'Midterm 2021 — Ex. 1b',
        summary: String.raw`$\sup B = 1$ for $B := \{(-1)^n a_n \mid n \in \N\}$ where $a_n \in (0, 1]$ and $a_n \to 1$`,
        exerciseId: 'midterm-2021-q1',
      },
      {
        examLabel: 'Midterm 2020 — Ex. 2',
        summary: String.raw`$\inf A = 2$ for $A := (2, 4) \cap \Q$`,
        exerciseId: 'midterm-2020-q2',
      },
      {
        examLabel: 'Practice Midterm 1 — Ex. 1',
        summary: String.raw`$\inf \{|q - x| \mid q \in \Q\} = 0$ for any $x \in \R$`,
        exerciseId: 'practice-midterm-1-q1',
      },
      {
        examLabel: 'Practice Midterm 2 — Ex. 1',
        summary: String.raw`$\sup B = \sqrt{2}$ for $B := \{x + y \mid x^2 + y^2 < 1\}$`,
        exerciseId: 'practice-midterm-2-q1',
      },
      {
        examLabel: 'Final 2022 — Ex. 1',
        summary: String.raw`$\inf \{\sqrt{2}\,x + \frac{1}{2}x^2 \mid x \in \Q\} = -1$ (completing the square + density of $\Q$)`,
        exerciseId: 'final-2022-q1',
      },
      {
        examLabel: 'Retake 2021 — Ex. 1',
        summary: String.raw`$\inf \{\|(x_1, x_2)\|_2 \mid x_1 + x_2 < -2\} = \sqrt{2}$`,
        exerciseId: 'retake-2021-q1',
      },
    ],
    likelyVariants: [
      {
        id: 'q1-var-indexed',
        title: '1. Countable Union or Indexed / Dyadic Rational Set',
        recognitionCue: String.raw`Set defined using an index $n \in \N$ or $k \in \N$, e.g. $\bigcup_{n=1}^\infty I_n$ or $\{q/2^k \mid q < 2^k\}$.`,
        coreStrategy: String.raw`Test $n = 1, 2, 10$ to guess the boundary value $M$ or $m$. For the upper/lower bound, unpack "Let $a \in A$, obtain such an $n$." For the $\eps$-witness, choose $n$ large enough via the **Archimedean property** (Proposition 4.5.1) or $\lceil 1/\eps \rceil + 1$ so the element falls inside $(M - \eps, M]$ (or $[m, m + \eps)$).`,
        exampleIds: ['midterm-2023-q1', 'midterm-2022-q1'],
      },
      {
        id: 'q1-var-density',
        title: '2. Rational / Irrational Restriction ($A \cap \Q$ or $f(q)$ for $q \in \Q$)',
        recognitionCue: String.raw`Domain restricted to $q \in \Q$ (or $t \in \R \setminus \Q$) inside an open interval or quadratic/trig expression.`,
        coreStrategy: String.raw`First find the unconstrained optimum on $\R$ (e.g., complete the square for quadratics like $\frac{1}{2}(x+\sqrt{2})^2 - 1$). Prove the bound on all of $\R$. Then use **Density of $\Q$ in $\R$** (Corollary 4.5.6) to obtain $q \in \Q$ inside a tiny interval $(x_0 - \delta, x_0 + \delta)$ around the optimal real point $x_0$.`,
        exampleIds: ['midterm-2020-q2', 'practice-midterm-1-q1', 'final-2022-q1', 'retake-2022-q1'],
      },
      {
        id: 'q1-var-sequence',
        title: '3. Sequence-Generated Set ($B = \{f(a_n) \mid n \in \N\}$)',
        recognitionCue: String.raw`You are given a convergent sequence $a_n \to L$ and a set built from $a_n$ (such as $\{(-1)^n a_n\}$).`,
        coreStrategy: String.raw`Prove the bound using the given range of $a_n$. For the $\eps$-witness, **instantiate the convergence definition of $a_n \to L$ at $\eps$** to obtain $N \in \N$, then pick a specific index $n \ge N$ (often an **even** index $2N$ if $(-1)^n$ appears!) so the element is within $\eps$ of $M$.`,
        exampleIds: ['midterm-2021-q1'],
      },
      {
        id: 'q1-var-geometry',
        title: '4. Two-Variable Constrained Set in $\\R^2$ ($x^2 + y^2 < 1$ or $x_1 + x_2 < -2$)',
        recognitionCue: String.raw`Set of values $x + y$ or $\|(x_1, x_2)\|_2$ over a strict inequality region in $\R^2$.`,
        coreStrategy: String.raw`Use **Cauchy–Schwarz** or $(a - b)^2 \ge 0$ (i.e. $2ab \le a^2 + b^2$) to prove the tight bound. For the $\eps$-witness, set $x = y$ (along the diagonal where Cauchy–Schwarz is an equality!) and shift slightly inside the open region (e.g. $x = y = \frac{1}{\sqrt{2}} - \delta$).`,
        exampleIds: ['practice-midterm-2-q1', 'retake-2021-q1', 'practice-final-2-q1'],
      },
    ],
    boilerplates: [
      {
        id: 'q1-bp-sup',
        title: 'Boilerplate A: Proving $\\sup A = M$ (Alternative Characterization)',
        whenToUse: String.raw`Whenever you need to prove $\sup A = M$ (especially when $M \notin A$, or $A$ is infinite).`,
        theoremRefs: ['Proposition 4.3.1 (Alt. Characterization of Supremum)', 'Proposition 4.5.1 (Archimedean Property)'],
        template: String.raw`**Claim:** $\sup A = M$.

By Proposition 4.3.1 (alternative characterization of the supremum), it suffices to show:
(i) $M$ is an upper bound for $A$, i.e., $\foralltext a \in A,\ a \leq M$;
(ii) $\foralltext \eps > 0,\ \existstext a \in A,\ a > M - \eps$.

**Part (i): Upper bound.**
Let $a \in A$.
  *(Unpack definition of $A$: e.g., Obtain $n \in \N$ / $(x,y)$ such that $a = \dots$)*
  *(Algebraic / inequality chain showing $a \leq M$.)*
We conclude that $a \leq M$, so $M$ is an upper bound for $A$.

**Part (ii): $\eps$-witness.**
Let $\eps > 0$.
  *(If needed: By the Archimedean property / density of $\Q$, obtain $k \in \N$ or $q \in \Q$ satisfying the bound needed from scratchwork.)*
Choose $a := \text{[explicit formula in terms of } \eps \text{ or } k \text{]}$.
  Indeed, $a \in A$, because *(explicitly verify ALL defining conditions of $A$!)*.
We now show that $a > M - \eps$.
  *(Algebraic chain showing $a > M - \eps$.)*
We conclude that $a > M - \eps$.

By Proposition 4.3.1, it follows that $\sup A = M$.`,
      },
      {
        id: 'q1-bp-inf',
        title: 'Boilerplate B: Proving $\\inf A = m$ (Alternative Characterization)',
        whenToUse: String.raw`Whenever you need to prove $\inf A = m$.`,
        theoremRefs: ['Proposition 4.3.2 (Alt. Characterization of Infimum)', 'Corollary 4.5.6 (Density of $\\Q$)'],
        template: String.raw`**Claim:** $\inf A = m$.

By Proposition 4.3.2 (alternative characterization of the infimum), it suffices to show:
(i) $m$ is a lower bound for $A$, i.e., $\foralltext a \in A,\ a \geq m$;
(ii) $\foralltext \eps > 0,\ \existstext a \in A,\ a < m + \eps$.

**Part (i): Lower bound.**
Let $a \in A$.
  *(Unpack definition of $A$ and derive $a \geq m$.)*
We conclude that $m$ is a lower bound for $A$.

**Part (ii): $\eps$-witness.**
Let $\eps > 0$.
  *(Optional helper: e.g., If $A$ requires $q \in \Q$, apply Corollary 4.5.6 to an open interval $(x_0, x_0 + \delta)$ where $\delta = \min(\dots)$.)*
Choose $a := \text{[explicit witness]}$.
  Indeed, $a \in A$ *(explicitly verify domain/constraints!)*.
Moreover, *(chain showing $a < m + \eps$)*.
We conclude that $\inf A = m$.`,
      },
    ],
    graderChecklist: [
      'Always state both conditions (i) and (ii) of Proposition 4.3.1 / 4.3.2 clearly.',
      'In Part (ii), NEVER skip proving $a \\in A$ (e.g., if $A$ has a strict inequality like $x^2 + y^2 < 1$ or $q < 2^k$, verify the strict inequality holds for your chosen witness!).',
      'Watch out for $0 \\in \\N$ vs $n \\ge 1$ when dividing by $n$, and cap $\\delta$ with $\\min(\\eps, 1)$ when squaring small errors (like $(x - x_0)^2 < \\eps$).',
      'Note: Strict $a > M - \\eps$ (or $a < m + \\eps$) is required by Proposition 4.3.1 / 4.3.2.',
    ],
  },
  {
    slotNumber: 2,
    id: 'slot-q2',
    title: 'Metrics, Distance Axioms & Norms',
    chapters: [3],
    theme: 'metrics-norms',
    frequency: '6 / 6 past & practice midterms (+ Practice Final 2 Q2)',
    overview: String.raw`Every single midterm tests Chapter 3 metric spaces (Definition 3.4.1) and/or normed vector spaces (Definition 3.5.1). You are either asked to **prove** a newly constructed function $d$ is a distance (or satisfies the triangle inequality), **disprove** a candidate $d$ by giving a concrete counterexample, or do **both** in Parts (a) and (b).`,
    occurrences: [
      {
        examLabel: 'Midterm 2023 — Ex. 2',
        summary: String.raw`(a) Prove graph distance $\delta((x_1, y_1), (x_2, y_2)) = |x_1 - x_2|$ is a distance; (b) Disprove $|y_1 - y_2|$ for constant $f$`,
        exerciseId: 'midterm-2023-q2',
      },
      {
        examLabel: 'Midterm 2022 — Ex. 4',
        summary: String.raw`(a) Use $\|\cdot\|_2$ triangle ineq. on $\R^2$ to prove $\sqrt{(\alpha+\gamma)^2+(\beta+\delta)^2} \le \sqrt{\alpha^2+\beta^2}+\sqrt{\gamma^2+\delta^2}$; (b) Deduce $\sqrt{d_1^2 + d_2^2}$ triangle ineq.`,
        exerciseId: 'midterm-2022-q4',
      },
      {
        examLabel: 'Midterm 2021 — Ex. 4',
        summary: String.raw`Prove $d(x, y) = (x - y)^2$ is NOT a distance on $\R$`,
        exerciseId: 'midterm-2021-q4',
      },
      {
        examLabel: 'Midterm 2020 — Ex. 1',
        summary: String.raw`Prove piecewise $d(x, y) = |x-y|$ ($|x-y|<1$) else $2$ is NOT a distance on $\R$`,
        exerciseId: 'midterm-2020-q1',
      },
      {
        examLabel: 'Practice Midterm 1 — Ex. 2',
        summary: String.raw`Prove $d(x, y) := \min(\dist(x, y), 1)$ satisfies the triangle inequality`,
        exerciseId: 'practice-midterm-1-q2',
      },
      {
        examLabel: 'Practice Midterm 2 — Ex. 2',
        summary: String.raw`Disprove a $5 \times 5$ distance matrix $d : \{1,\dots,5\}^2 \to \R$`,
        exerciseId: 'practice-midterm-2-q2',
      },
      {
        examLabel: 'Practice Final 2 — Ex. 2',
        summary: String.raw`Prove $d(x, y) := \max(\dist_1(x, y), \dist_2(x, y))$ is a distance (all 5 axioms)`,
        exerciseId: 'practice-final-2-q2',
      },
    ],
    likelyVariants: [
      {
        id: 'q2-var-combined',
        title: '1. Combined / Truncated / Pullback Distances (Prove)',
        recognitionCue: String.raw`Given one or two existing metrics $\dist_1, \dist_2$, define $d = \sqrt{d_1^2 + d_2^2}$, $\max(d_1, d_2)$, $\min(\dist, 1)$, $\dist(f(x), f(y))$, or a subspace restriction.`,
        coreStrategy: String.raw`Check all **5 axioms** of Definition 3.4.1 (unless only the triangle inequality is requested). For $\min(\dist, 1)$, split into cases on whether $\dist(x,z) \ge 1$ or $\dist(z,y) \ge 1$ vs both $< 1$. For $\sqrt{d_1^2 + d_2^2}$, first prove $d_i(x,y) \le d_i(x,z)+d_i(z,y)$ and combine with monotonicity + the $\|\cdot\|_2$ triangle inequality on $\R^2$.`,
        exampleIds: ['midterm-2022-q4', 'practice-midterm-1-q2', 'practice-final-2-q2', 'ch3-ex-3-7-1', 'ch3-ex-3-7-6'],
      },
      {
        id: 'q2-var-disprove',
        title: '2. Disprove a Candidate Distance (Find the Broken Axiom)',
        recognitionCue: String.raw`Function like $(x-y)^2$, $|y_1 - y_2|$, piecewise jump function, or a finite $n\times n$ table.`,
        coreStrategy: String.raw`Test the 5 axioms in the fastest order: (1) **Reflexivity** ($d(x,x)=0$?), (2) **Positivity** ($d(x,y)<0$?), (3) **Symmetry** ($d(x,y)\neq d(y,x)$?), (4) **Non-degeneracy** ($d(x,y)=0$ for some $x\neq y$?), (5) **Triangle inequality** (try $x=0, z=1/2, y=1$ for convex/step functions, or scan the matrix for $d(i,j) > d(i,k)+d(k,j)$). Then write a short **proof by contradiction** using concrete numbers!`,
        exampleIds: ['midterm-2023-q2', 'midterm-2021-q4', 'midterm-2020-q1', 'practice-midterm-2-q2'],
      },
      {
        id: 'q2-var-norm',
        title: '3. Norm Axioms / Reverse Triangle Inequality / Open Ball Geometry',
        recognitionCue: String.raw`Prove $\|\cdot\|$ is a norm (Definition 3.5.1), verify the induced distance (Prop. 3.5.6), or prove an inequality using Reverse Triangle Inequality (Lemma 3.6.1).`,
        coreStrategy: String.raw`Verify all 4 norm axioms (positivity, non-degeneracy, **absolute homogeneity** $\|\lambda x\| = |\lambda|\|x\|$, triangle inequality). Remember that if $d$ is induced by a norm, $d(x,y) := \|x-y\|$.`,
        exampleIds: ['ch3-ex-3-7-5', 'midterm-2022-q4'],
      },
    ],
    boilerplates: [
      {
        id: 'q2-bp-prove-dist',
        title: 'Boilerplate A: Proving $d : X \\times X \\to \\R$ Is a Distance (All 5 Axioms)',
        whenToUse: String.raw`Whenever asked "Prove that $d$ is a distance on $X$" (Definition 3.4.1).`,
        theoremRefs: ['Definition 3.4.1 (Metric Space — 5 Distance Axioms)', 'Triangle Inequality in $\\R$ / $(\\R^2, \\|\\cdot\\|_2)$'],
        template: String.raw`To prove that $d : X \times X \to \R$ is a distance on $X$, we verify all five axioms of Definition 3.4.1:

1. **Positivity:** Let $x, y \in X$. Then $d(x, y) = \dots \geq 0$.
2. **Non-degeneracy:** Let $x, y \in X$ and assume $d(x, y) = 0$.
   *(Deduce $x = y$ using non-degeneracy of $|\cdot|$, $\dist_i$, or injectivity of $f$.)*
   We conclude that $x = y$.
3. **Symmetry:** Let $x, y \in X$. Then
   $$d(x, y) = \dots = d(y, x).$$
4. **Triangle inequality:** Let $x, y, z \in X$. Then
   $$d(x, y) = \dots \leq d(x, z) + d(z, y).$$
5. **Reflexivity:** Let $x \in X$. Then $d(x, x) = \dots = 0$.

Since all five properties hold, $d$ is a distance on $X$ (and $(X, d)$ is a metric space).`,
      },
      {
        id: 'q2-bp-disprove',
        title: 'Boilerplate B: Disproving $d$ Is a Distance (Concrete Counterexample)',
        whenToUse: String.raw`Whenever asked "Prove $d$ is not a distance" or "Is $d$ a distance?" when it fails.`,
        theoremRefs: ['Definition 3.4.1 (Negation of a Distance Axiom)'],
        template: String.raw`We claim that $d$ is **not** a distance on $X$, because it violates **[name the axiom, e.g., the triangle inequality / non-degeneracy]**.

We argue by contradiction. Suppose that $d$ is a distance on $X$.
Then $d$ must satisfy [the triangle inequality / non-degeneracy].

*(If triangle inequality fails)*:
Choose $x := \text{[num]}$, $z := \text{[num]}$, $y := \text{[num]} \in X$.
By the triangle inequality, it must hold that
$$d(x, y) \leq d(x, z) + d(z, y).$$
However, direct computation gives
$$d(x, y) = \text{[larger]} > \text{[smaller]} = d(x, z) + d(z, y),$$
which is a contradiction.

*(If non-degeneracy fails)*:
Choose $x := \text{[elem 1]}$ and $y := \text{[elem 2]}$ in $X$. Note that $x \neq y$, yet
$$d(x, y) = 0.$$
By assumed non-degeneracy, $x = y$, which is a contradiction.

Hence $d$ is not a distance on $X$.`,
      },
    ],
    graderChecklist: [
      'Jim Portegies explicitly defines **5** distance axioms (including **Reflexivity**: $d(x, x) = 0$!). Always include Reflexivity explicitly even though it looks trivial.',
      'To disprove a distance, a single concrete counterexample with actual numbers (not vague variables!) is mandatory.',
      'For $\\sqrt{d_1^2 + d_2^2}$, remember you need $0 \\le d_1(x,y) \\le d_1(x,z) + d_1(z,y)$ BEFORE squaring/taking square roots, because $t \\mapsto t^2$ is only monotone on $[0, \\infty)$.',
    ],
  },
  {
    slotNumber: 3,
    id: 'slot-q3',
    title: 'Real-Valued Sequence Limits & Standard Sequences',
    chapters: [5, 6],
    theme: 'real-sequences-limits',
    frequency: '6 / 6 past & practice midterms (+ 3 past final limit Qs)',
    overview: String.raw`Every midterm includes 1 or 2 real-valued sequence limits (often one algebraic/exponential fraction and one involving an unknown sequence $b_n$ or trigonometric oscillation). **L'Hôpital's rule and unproven continuity of $x \mapsto a^x$ are strictly forbidden** — you must prove convergence using Chapter 5–6 limit laws, Squeeze Theorem, Index Shift, and the 4 standard sequences.`,
    occurrences: [
      {
        examLabel: 'Midterm 2023 — Ex. 3b',
        summary: String.raw`$\lim_{n \to \infty} \frac{2^n + \cos n}{3^n + n^3} = 0$ (Squeeze + geometric limit)`,
        exerciseId: 'midterm-2023-q3',
      },
      {
        examLabel: 'Midterm 2022 — Ex. 2a & 2b',
        summary: String.raw`(a) $\lim_{n \to \infty} \frac{4n+7}{n^6+3n} = 0$; (b) $\lim_{n \to \infty} \sqrt[n]{n + b_n} = 1$ for $b_n \to 5$`,
        exerciseId: 'midterm-2022-q2',
      },
      {
        examLabel: 'Midterm 2021 — Ex. 2a & 2b',
        summary: String.raw`(a) $\lim \left(1 + \frac{1}{n}\right)^n \left(1 + \frac{\sin n}{n}\right)^2 = e$; (b) $\lim \frac{2n^{2+1/n}+3}{3n^2+6} = \frac{2}{3}$`,
        exerciseId: 'midterm-2021-q2',
      },
      {
        examLabel: 'Midterm 2020 — Ex. 3a & 3b',
        summary: String.raw`(a) $\lim \frac{2^n + n^{300}}{3^n + n^2} = 0$; (b) $\lim \left(1 + \frac{1}{\sqrt{n}}\right)^{a_n} = 1$ for $1 \le a_n \le 2$`,
        exerciseId: 'midterm-2020-q3',
      },
      {
        examLabel: 'Practice Midterm 1 — Ex. 3',
        summary: String.raw`$\lim_{n \to \infty} \sqrt[n]{c_n n} = 1$ for $c_n \to 3$`,
        exerciseId: 'practice-midterm-1-q3',
      },
      {
        examLabel: 'Practice Midterm 2 — Ex. 4',
        summary: String.raw`$\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^n = e$ (Index Shift + limit laws)`,
        exerciseId: 'practice-midterm-2-q4',
      },
      {
        examLabel: 'Final 2022 — Ex. 2b',
        summary: String.raw`$\lim_{n \to \infty} \frac{n^{b_n}}{(b_n)^n} = 0$ for $2 \le b_n \le 7$`,
        exerciseId: 'final-2022-q2b',
      },
    ],
    likelyVariants: [
      {
        id: 'q3-var-dominant',
        title: '1. Fractions with Powers, Roots & Exponentials (Divide by Dominant Term)',
        recognitionCue: String.raw`Quotient containing $n^p$, $n^{1/n}$, $2^n$, $3^n$, or $n^{300}$ (like $\frac{2n^{2+1/n}+3}{3n^2+6}$ or $\frac{2^n + n^{300}}{3^n + n^2}$).`,
        coreStrategy: String.raw`Factor out or divide numerator and denominator by the fastest-growing term ($n^k$ or $3^n$). Use **Prop. 6.7.7** ($n^p / a^n \to 0$ for $a > 1$), **Prop. 6.7.2** ($\sqrt[n]{n} \to 1$), **Prop. 6.7.1** ($q^n \to 0$), and **Example 5.4.2** ($1/n \to 0$). Check the denominator limit is $\ne 0$ before invoking **Theorem 6.3.1(4)**!`,
        exampleIds: ['midterm-2022-q2', 'midterm-2021-q2', 'midterm-2020-q3'],
      },
      {
        id: 'q3-var-squeeze',
        title: '2. Squeeze Theorem with Unknown $b_n$ or Trig ($\sin n$, $\cos n$, $\sqrt[n]{\cdot}$)',
        recognitionCue: String.raw`Contains $\sin n$, $\cos n$, an arbitrary sequence $b_n \to L$, or a bounded sequence $a_n \in [1, 2]$ inside a root or exponent.`,
        coreStrategy: String.raw`Bracket the messy piece between two simple convergent sequences! Examples: $-1 \le \cos n \le 1$; for $b_n \to 5$, eventually $1 \le b_n \le 6$ so $1 \le \sqrt[n]{n+b_n} \le \sqrt[n]{2n} = \sqrt[n]{2}\sqrt[n]{n}$; for $a_n \in [1, 2]$, $1 \le (1 + 1/\sqrt{n})^{a_n} \le (1 + 1/\sqrt{n})^2$. Then invoke **Theorem 6.4.1** (Squeeze Theorem).`,
        exampleIds: ['midterm-2023-q3', 'midterm-2022-q2', 'midterm-2020-q3', 'practice-midterm-1-q3', 'final-2022-q2b'],
      },
      {
        id: 'q3-var-euler',
        title: '3. Shifted or Modified Euler ($e$) Expressions',
        recognitionCue: String.raw`Looks like $\left(1 + \frac{1}{n + k}\right)^n$ or $\left(1 + \frac{1}{n}\right)^n (\dots)$.`,
        coreStrategy: String.raw`Never pass to the limit inside the base and exponent separately! Rewrite $\left(1 + \frac{1}{n+k}\right)^n = \left(1 + \frac{1}{n+k}\right)^{n+k} \cdot \left(1 + \frac{1}{n+k}\right)^{-k}$. Use **Index Shift** (**Proposition 5.8.1**) on **Definition 6.7.6** ($\lim (1+1/n)^n = e$) and finish with **Theorem 6.3.1**.`,
        exampleIds: ['midterm-2021-q2', 'practice-midterm-2-q4'],
      },
    ],
    boilerplates: [
      {
        id: 'q3-bp-squeeze',
        title: 'Boilerplate A: Squeeze Theorem Limit Proof (Theorem 6.4.1)',
        whenToUse: String.raw`Whenever $a_n$ contains $\sin n$, $\cos n$, an unknown sequence $b_n$, or $\sqrt[n]{\dots}$ where direct limit laws do not apply.`,
        theoremRefs: ['Theorem 6.4.1 (Squeeze Theorem)', 'Theorem 6.3.1 (Limit Laws)', 'Prop. 6.7.2 ($\\sqrt[n]{n} \\to 1$)', 'Cor. 6.7.3 ($\\sqrt[n]{c} \\to 1$)'],
        template: String.raw`**Claim:** $\lim_{n \to \infty} a_n = L$.

*(If using $b_n \to B$, first obtain a tail bound:)*
Since $\lim_{n \to \infty} b_n = B$, taking $\eps := 1$ in Definition 5.3.1 gives $N \in \N$ such that for all $n \geq N$, $|b_n - B| < 1$, hence $B - 1 < b_n < B + 1$.

For all $n \geq N$ (or $n \geq n_0$), we establish the two-sided bound:
$$l_n \leq a_n \leq u_n.$$

We compute the limits of the lower and upper sequences:
- By [standard limit + Theorem 6.3.1], $\lim_{n \to \infty} l_n = L$.
- By [standard limit + Theorem 6.3.1], $\lim_{n \to \infty} u_n = L$.

*(Note: Index shift / tail equivalence applies if the inequality holds for $n \ge N$.)*
By the Squeeze Theorem (Theorem 6.4.1), we conclude that $\lim_{n \to \infty} a_n = L$.`,
      },
      {
        id: 'q3-bp-limit-laws',
        title: 'Boilerplate B: Dominant-Term Division + Theorem 6.3.1 Quotient Proof',
        whenToUse: String.raw`For quotients $\frac{N_n}{D_n}$ of polynomials, fractional powers, or exponentials.`,
        theoremRefs: ['Theorem 6.3.1(1)–(5) (Limit Laws)', 'Prop. 5.4.1', 'Ex. 5.4.2', 'Prop. 6.7.1, 6.7.2, 6.7.7'],
        template: String.raw`**Claim:** $\lim_{n \to \infty} \frac{N_n}{D_n} = L$.

For all $n \geq 1$, divide numerator and denominator by the dominant term [e.g. $n^k$ or $a^n$]:
$$\frac{N_n}{D_n} = \frac{\tilde{N}_n}{\tilde{D}_n}.$$

Using the standard limits [cite exact ones: e.g. Example 5.4.2 ($\frac{1}{n} \to 0$), Proposition 5.4.1 (constants), Proposition 6.7.7 ($n^p/a^n \to 0$)] and the sum/product limit laws (Theorem 6.3.1(1)–(3)), we verify both pieces converge:
1. **Numerator:** $\lim_{n \to \infty} \tilde{N}_n = \dots$
2. **Denominator:** $\lim_{n \to \infty} \tilde{D}_n = \dots \neq 0$.

Since the denominator limit is non-zero, the quotient limit law (Theorem 6.3.1(4)) applies and yields
$$\lim_{n \to \infty} \frac{N_n}{D_n} = \frac{\lim_{n \to \infty} \tilde{N}_n}{\lim_{n \to \infty} \tilde{D}_n} = L.$$`,
      },
    ],
    graderChecklist: [
      'NEVER write $\\lim \\frac{A_n}{B_n} = \\frac{\\lim A_n}{\\lim B_n}$ before proving BOTH $\\lim A_n$ and $\\lim B_n$ exist AND $\\lim B_n \\neq 0$.',
      'Cite the exact standard-limit results (not "Theorem 6.3.1" for $1/n$, $q^n$, $\\sqrt[n]{n}$, $e$, or $n^p/a^n$ — those are Ex. 5.4.2, Prop. 6.7.1, Prop. 6.7.2, Def. 6.7.6, and Prop. 6.7.7!).',
      'Do NOT use L\'Hôpital\'s rule or treat $n$ as a continuous variable.',
      'For $\\sqrt[n]{n+b_n}$ with unknown $b_n \\to 5$, remember $b_n$ might be negative for the first finitely many $n$, so obtain a tail index $N$ where $b_n > 0$ first!',
    ],
  },
  {
    slotNumber: 4,
    id: 'slot-q4',
    title: String.raw`Formal Definitions, Monotone/Recursive, Contradiction & $\R^2$ Sequences`,
    chapters: [2, 5, 6],
    theme: 'divergence-quantifiers',
    frequency: '4 / 4 recent Ch. 1–6 midterms (2020 & Practice 1 had Ch. 7 series here)',
    overview: String.raw`The 4th slot checks whether you actually understand **quantifiers, formal definitions, and sequence proof mechanics** from Chapters 2, 5, and 6. It typically combines writing a verbatim definition with either a block-by-block quantifier proof, a Monotone Convergence proof for a recursive sequence, a contradiction proof of non-convergence, or an $\eps$-$N$ convergence proof in $(\R^2, \|\cdot\|_2)$.`,
    occurrences: [
      {
        examLabel: 'Midterm 2023 — Ex. 3a',
        summary: String.raw`Prove $(−1)^n a_n \ge 1$ for all $n \in \N$ implies $a_n$ does not converge (contradiction)`,
        exerciseId: 'midterm-2023-q3',
      },
      {
        examLabel: 'Midterm 2023 — Ex. 4',
        summary: String.raw`Metric space quantifier proofs: (a) $\forall N, \exists n \ge N, \exists \eps > 0, \dist(a_n,p)<\eps$; (b) bounded $\implies \exists M > 0, \forall N, \exists n \ge N, \dist(a_n, p) < M$`,
        exerciseId: 'midterm-2023-q4',
      },
      {
        examLabel: 'Midterm 2022 — Ex. 3',
        summary: String.raw`(a) Write formal def. of $a_n \to -\infty$; (b) Prove any sequence $a_n \to -\infty$ attains a maximum`,
        exerciseId: 'midterm-2022-q3',
      },
      {
        examLabel: 'Midterm 2021 — Ex. 1a & Ex. 3',
        summary: String.raw`(1a) Write formal def. of $a_n \to 1$; (3) Prove recursive $a_0 = 5,\, a_{n+1} = (\cos n)^2 a_n$ converges (Monotone Convergence)`,
        exerciseId: 'midterm-2021-q3',
      },
      {
        examLabel: 'Practice Midterm 2 — Ex. 3',
        summary: String.raw`Prove $a_n = \left(\frac{1}{n}, (1+\frac{1}{n})^n\right)$ converges in $(\R^2, \|\cdot\|_2)$`,
        exerciseId: 'practice-midterm-2-q3',
      },
    ],
    likelyVariants: [
      {
        id: 'q4-var-monotone',
        title: '1. Recursive Sequence Convergence (Monotone Convergence Theorem)',
        recognitionCue: String.raw`Sequence defined recursively: $a_0 = c$, $a_{n+1} = f(a_n, n)$ (like $a_{n+1} = (\cos n)^2 a_n$ or $a_{n+1} = \frac{1}{2}(a_n + \dots)$).`,
        coreStrategy: String.raw`You are NOT asked for the limit value — only to prove it **converges**! (1) Prove boundedness (usually $a_n \ge 0$ or $a_n \le M$ by **natural induction** §2.7). (2) Prove monotonicity ($a_{n+1} \le a_n$ or $a_{n+1} \ge a_n$ for all $n$). (3) Invoke **Theorem 6.2.1** (increasing + bounded above) or **Theorem 6.2.2** (decreasing + bounded below).`,
        exampleIds: ['midterm-2021-q3', 'ch6-ex-6-8-5'],
      },
      {
        id: 'q4-var-def-prop',
        title: String.raw`2. Formal Definition + Property Deduction ($a_n \to \pm\infty$ or Quantifier Order)`,
        recognitionCue: String.raw`Part (a) asks "Write down the formal definition of $a_n \to L$ / $a_n \to -\infty$"; Part (b) asks you to prove a property like "attains a maximum" or "$\exists M > 0, \forall N \dots$".`,
        coreStrategy: String.raw`Memorize exact definitions (` + '`Def. 5.3.1`' + `, ` + '`Def. 6.5.1`' + `, ` + '`Def. 5.2.1`' + String.raw`). In Part (b), peel quantifiers strictly left-to-right. If proving a sequence diverging to $-\infty$ attains a maximum, instantiate the definition at $M := a_0$ to get $N \in \N$ after which $a_n < a_0$, then take $\max\{a_0, \dots, a_{N-1}\}$.`,
        exampleIds: ['midterm-2022-q3', 'midterm-2023-q4', 'midterm-2021-q1', 'ch6-ex-6-8-3'],
      },
      {
        id: 'q4-var-nonconv',
        title: '3. Prove Non-Convergence by Contradiction',
        recognitionCue: String.raw`Sequence satisfies an alternating/separating condition like $(-1)^n a_n \ge 1$ or $|a_{n+1} - a_n| \ge 1$.`,
        coreStrategy: String.raw`Assume by contradiction that $\existstext q \in \R$ with $\lim_{n\to\infty} a_n = q$. Choose a concrete $\eps$ (typically $\eps := 1/2$) to obtain $N \in \N$. Pick even/odd indices $2N, 2N+1 \ge N$ (or $N$ and $N+1$) and derive a contradiction (either split cases $q \ge 0$ vs $q < 0$, or use the triangle inequality $|a_{2N+1} - a_{2N}| \le |a_{2N+1} - q| + |q - a_{2N}| < 1$).`,
        exampleIds: ['midterm-2023-q3', 'ch5-ex-5-9-3'],
      },
      {
        id: 'q4-var-r2',
        title: '4. Direct $\\eps$-$N$ Convergence in $(\\R^2, \\|\\cdot\\|_2)$ or Metric Space',
        recognitionCue: String.raw`Sequence in $\R^2$ like $a_n = (x_n, y_n)$ or an abstract metric-space sequence proof.`,
        coreStrategy: String.raw`Identify the candidate limit $L = (L_1, L_2)$. Let $\eps > 0$. Obtain $N_1$ so $|x_n - L_1| < \eps/2$ and $N_2$ so $|y_n - L_2| < \eps/2$. Choose $N := \max(N_1, N_2, 1)$. For $n \ge N$, $\|a_n - L\|_2 = \sqrt{(x_n-L_1)^2 + (y_n-L_2)^2} < \sqrt{\eps^2/4 + \eps^2/4} = \frac{\eps}{\sqrt{2}} < \eps$. (Or cite **Prop. 6.7.8** if allowed.)`,
        exampleIds: ['practice-midterm-2-q3', 'practice-final-2-q3', 'ch5-ex-5-9-1'],
      },
    ],
    boilerplates: [
      {
        id: 'q4-bp-monotone',
        title: 'Boilerplate A: Recursive Sequence via Monotone Convergence (Thm. 6.2.1 / 6.2.2)',
        whenToUse: String.raw`For recursive sequences $a_{n+1} = f(a_n, n)$ where you must prove convergence without finding the limit.`,
        theoremRefs: ['Theorem 6.2.1 (Increasing & Bounded Above)', 'Theorem 6.2.2 (Decreasing & Bounded Below)', 'Section 2.7 (Natural Induction)'],
        template: String.raw`**Claim:** The sequence $a : \N \to \R$ converges.

**Step 1: Boundedness (by induction on $n \in \N$).**
We show that for all $n \in \N$, $a_n \geq m$ *(or $a_n \leq M$)*.
- *Base case ($n = 0$):* $a_0 = \dots \geq m$.
- *Inductive step:* Let $k \in \N$ and assume $a_k \geq m$. Then
  $$a_{k+1} = \dots \geq m.$$
By mathematical induction, $a$ is bounded below by $m$ (above by $M$).

**Step 2: Monotonicity.**
Let $n \in \N$. Then *(compute $a_{n+1} - a_n$ or use $a_n \ge 0$)*:
$$a_{n+1} \leq a_n \quad (\text{or } a_{n+1} \geq a_n).$$
Hence $a$ is non-increasing (non-decreasing).

**Step 3: Conclusion.**
Since $a : \N \to \R$ is non-increasing and bounded below (or non-decreasing and bounded above), Theorem 6.2.2 (Theorem 6.2.1) implies that $a$ converges.`,
      },
      {
        id: 'q4-bp-contradiction',
        title: 'Boilerplate B: Non-Convergence by Contradiction',
        whenToUse: String.raw`When proving a sequence $a : \N \to X$ does NOT converge.`,
        theoremRefs: ['Definition 5.3.1 (Convergence)', 'Section 2.9 (Proof by Contradiction)'],
        template: String.raw`**Claim:** The sequence $a : \N \to X$ does not converge.

We argue by contradiction. Assume that $a$ converges.
By Definition 5.3.1, there exists $L \in X$ such that
$$\foralltext \eps > 0,\ \existstext N \in \N,\ \foralltext n \geq N,\ \dist(a_n, L) < \eps.$$
Obtain such an $L \in X$.

Use $\eps := \text{[concrete constant, e.g. } 1/2\text{]}$ (indeed, $\eps > 0$) to obtain $N \in \N$ such that
$$\foralltext n \geq N,\ \dist(a_n, L) < \frac{1}{2}. \qquad (*)$$

Now pick two concrete indices $n_1, n_2 \geq N$ (e.g., $n_1 := 2N$ and $n_2 := 2N + 1$), and instantiate $(*)$ at $n_1$ and $n_2$:
$$\dist(a_{n_1}, L) < \frac{1}{2} \quad \text{and} \quad \dist(a_{n_2}, L) < \frac{1}{2}.$$
By the triangle inequality (or case split on $L \geq 0$ vs $L < 0$), this contradicts the given property of $a_n$.
Hence $a$ does not converge.`,
      },
      {
        id: 'q4-bp-r2',
        title: 'Boilerplate C: Convergence in $(\\R^2, \\|\\cdot\\|_2)$ via $\\eps/2$',
        whenToUse: String.raw`When proving $a_n = (x_n, y_n) \to (L_1, L_2)$ directly in $(\R^2, \|\cdot\|_2)$.`,
        theoremRefs: ['Definition 5.3.1 (Convergence)', 'Definition 3.5.3 (Euclidean Norm)', 'Proposition 6.7.8'],
        template: String.raw`**Claim:** $\lim_{n \to \infty} a_n = (L_1, L_2)$ in $(\R^2, \|\cdot\|_2)$.

By Definition 5.3.1, we must show:
$$\foralltext \eps > 0,\ \existstext N \in \N,\ \foralltext n \geq N,\ \|a_n - (L_1, L_2)\|_2 < \eps.$$

Let $\eps > 0$.
Since $\lim_{n \to \infty} x_n = L_1$, using $\eps/2 > 0$ gives $N_1 \in \N$ such that $\foralltext n \geq N_1$, $|x_n - L_1| < \frac{\eps}{2}$.
Since $\lim_{n \to \infty} y_n = L_2$, using $\eps/2 > 0$ gives $N_2 \in \N$ such that $\foralltext n \geq N_2$, $|y_n - L_2| < \frac{\eps}{2}$.

Choose $N := \max(N_1, N_2, n_0) \in \N$. *(Include $n_0$, e.g. $1$, if $a_n$ is only defined for $n \geq n_0$.)*
Let $n \geq N$. Then $n \geq N_1$ and $n \geq N_2$, so
$$\|a_n - (L_1, L_2)\|_2 = \sqrt{(x_n - L_1)^2 + (y_n - L_2)^2} < \sqrt{\left(\frac{\eps}{2}\right)^2 + \left(\frac{\eps}{2}\right)^2} = \frac{\eps}{\sqrt{2}} < \eps.$$
We conclude that $a_n \to (L_1, L_2)$ in $(\R^2, \|\cdot\|_2)$.`,
      },
    ],
    graderChecklist: [
      'Write formal definitions word-for-word with ALL quantifiers in the right order (e.g., $\\forall M \\in \\R, \\exists N \\in \\N, \\forall n \\ge N, a_n < M$ for $a_n \\to -\\infty$).',
      'In a contradiction proof for non-convergence, never confuse $2N$ and $2N+1$ (or forget to verify your chosen index is $\\ge N$).',
      'For recursive sequences, do NOT assume the limit $L$ exists and solve $L = f(L)$ unless you have FIRST proved convergence via Monotone Convergence (Theorems 6.2.1 / 6.2.2)!',
      'When using $\\max(N_1, N_2)$ for a sequence defined for $n \\ge 1$, write $\\max(N_1, N_2, 1)$ so $n = 0$ is safely excluded.',
    ],
  },
];
