import type { Exercise } from '../../types/content';

export const pastFinalExercises: Exercise[] = [
  // =========================================================================
  // SUPREMUM & INFIMUM (Chapter 4)
  // =========================================================================
  {
    id: 'final-2022-q1',
    title: 'Infimum of a Quadratic over the Rationals',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Final 2022 — Exercise 1',
    difficulty: 'exam-standard',
    problem: String.raw`Let $A \subset \R$ be defined by
$$A := \left\{ \sqrt{2}\,x + \frac{1}{2}x^2 \;\middle|\; x \in \Q \right\}.$$
Give $\inf A$ and prove your answer.`,
    hint: String.raw`Complete the square:
$$\sqrt{2}\,x + \frac{1}{2}x^2 = \frac{1}{2}\left(x + \sqrt{2}\right)^2 - 1.$$
The minimum over all $x \in \R$ is $-1$ (achieved at $x = -\sqrt{2} \notin \Q$). Even though $-\sqrt{2}$ is irrational, you can pick rational numbers $x \in \Q$ arbitrarily close to $-\sqrt{2}$ using the density of $\Q$ in $\R$ (Proposition 4.5.3).`,
    skeleton: String.raw`**Claim:** $\inf A = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. **Lower bound:** For all $a \in A$, $a \geq -1$.
   - Let $a \in A$.
   - Obtain $x \in \Q$ such that $a = \sqrt{2}\,x + \frac{1}{2}x^2$.
   - Rewrite by completing the square and conclude $a \geq -1$.
2. **Greatest lower bound:** For all $\eps > 0$, there exists $a \in A$ such that $a < -1 + \eps$.
   - Let $\eps > 0$.
   - Use density of $\Q$ in $\R$ (Proposition 4.5.3) to obtain $x \in \Q$ strictly between $-\sqrt{2}$ and $-\sqrt{2} + \delta$ (for a suitable $\delta > 0$ depending on $\eps$).
   - Choose $a := \sqrt{2}\,x + \frac{1}{2}x^2$. Indeed, $a \in A$.
   - Verify $a < -1 + \eps$.`,
    solution: String.raw`We claim that $\inf A = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $-1$ is a lower bound for $A$, i.e. for all $a \in A$, $a \geq -1$;
2. for all $\eps > 0$, there exists $a \in A$ such that $a < -1 + \eps$.

**Step 1: $-1$ is a lower bound for $A$.**
Let $a \in A$. By definition of $A$, there exists $x \in \Q$ such that $a = \sqrt{2}\,x + \frac{1}{2}x^2$. Obtain such an $x \in \Q$. Completing the square yields
$$\begin{aligned}
a &= \sqrt{2}\,x + \frac{1}{2}x^2 \\
  &= \frac{1}{2}\left(x^2 + 2\sqrt{2}\,x\right) \\
  &= \frac{1}{2}\left(\left(x + \sqrt{2}\right)^2 - 2\right) \\
  &= \frac{1}{2}\left(x + \sqrt{2}\right)^2 - 1 \geq -1,
\end{aligned}$$
since $\left(x + \sqrt{2}\right)^2 \geq 0$. Hence $-1$ is a lower bound for $A$.

**Step 2: No larger lower bound exists.**
Let $\eps > 0$. Set $\delta := \min(\eps, 1)$. Indeed, $\delta > 0$, so $-\sqrt{2} < -\sqrt{2} + \delta$.

By the density of $\Q$ in $\R$ (Proposition 4.5.3), there exists $x \in \Q$ such that
$$-\sqrt{2} < x < -\sqrt{2} + \delta.$$
Obtain such an $x \in \Q$, and choose $a := \sqrt{2}\,x + \frac{1}{2}x^2$. Indeed, since $x \in \Q$, we have $a \in A$. Moreover, $0 < x + \sqrt{2} < \delta \leq 1$, so $\left(x + \sqrt{2}\right)^2 < \delta^2 \leq \delta \leq \eps$. Therefore,
$$\begin{aligned}
a &= \frac{1}{2}\left(x + \sqrt{2}\right)^2 - 1 \\
  &< \frac{1}{2}\delta^2 - 1 \\
  &\leq \frac{1}{2}\eps - 1 < -1 + \eps.
\end{aligned}$$

By Proposition 4.3.2, we conclude that $\inf A = -1$.`,
    theoremsUsed: [
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
      'Proposition 4.5.3 (Density of rationals in R)',
    ],
    commonMistakes: [
      'Trying to choose $x := -\\sqrt{2}$ directly to attain $-1$: this fails because $-\\sqrt{2} \\notin \\Q$, so $-1 \\notin A$ (the set has an infimum but no minimum).',
      'Writing $\\delta^2 \\leq \\delta$ without capping $\\delta \\leq 1$ (if $\\eps > 1$, then $\\eps^2 > \\eps$). Taking $\\delta := \\min(\\eps, 1)$ avoids taking square roots and ensures $\\delta^2 \\leq \\delta \\leq \\eps$.',
      'Forgetting to verify $a \\in A$ explicitly when choosing the witness $a$ in Step 2.',
    ],
  },

  {
    id: 'retake-2022-q1',
    title: 'Infimum of cos(2πt) over the Irrationals',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Retake 2022 — Exercise 1',
    difficulty: 'challenging',
    problem: String.raw`Let $A \subset \R$ be given by
$$A := \{ \cos(2\pi t) \mid t \in \R \setminus \Q \}.$$
Determine $\inf A$ and prove your answer.`,
    hint: String.raw`Clearly $\cos(2\pi t) \geq -1$ for all $t \in \R$, and equality $\cos(2\pi t) = -1$ occurs at $t = \frac{1}{2} \in \Q$. To stay strictly within Chapters 1–6 (without needing Chapter 13 continuity), write $t = \frac{1}{2} + h$ and use the trig identity
$$\cos(2\pi t) = \cos(\pi + 2\pi h) = -\cos(2\pi h) = -1 + 2\sin^2(\pi h)$$
together with the elementary bound $|\sin u| \leq |u|$ and the density of irrationals in $\R$ (Corollary 4.5.6).`,
    skeleton: String.raw`**Claim:** $\inf A = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. **Lower bound:** For all $a \in A$, $a \geq -1$.
   - Let $a \in A$. Obtain $t \in \R \setminus \Q$ with $a = \cos(2\pi t)$.
   - Conclude $a = \cos(2\pi t) \geq -1$.
2. **Greatest lower bound:** For all $\eps > 0$, there exists $a \in A$ such that $a < -1 + \eps$.
   - Let $\eps > 0$.
   - Set $\delta := \min\!\left(1, \frac{\eps}{2\pi^2}\right) > 0$.
   - By the density of irrationals (Corollary 4.5.6), obtain $t \in \R \setminus \Q$ such that $\frac{1}{2} < t < \frac{1}{2} + \delta$.
   - Choose $a := \cos(2\pi t) \in A$.
   - Write $h := t - \frac{1}{2} \in (0, \delta)$ and bound $\cos(2\pi t) = -1 + 2\sin^2(\pi h) \leq -1 + 2\pi^2 h^2 < -1 + \eps$.`,
    solution: String.raw`We claim that $\inf A = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $-1$ is a lower bound for $A$, i.e. for all $a \in A$, $a \geq -1$;
2. for all $\eps > 0$, there exists $a \in A$ such that $a < -1 + \eps$.

**Step 1: $-1$ is a lower bound for $A$.**
Let $a \in A$. Then there exists $t \in \R \setminus \Q$ such that $a = \cos(2\pi t)$. Obtain such a $t$. Since $\cos(u) \geq -1$ for all $u \in \R$, we immediately have
$$a = \cos(2\pi t) \geq -1.$$
Hence $-1$ is a lower bound for $A$.

**Step 2: No larger lower bound exists.**
Let $\eps > 0$. Define
$$\delta := \min\!\left(1, \frac{\eps}{2\pi^2}\right).$$
Indeed, $\delta > 0$, so $\frac{1}{2} < \frac{1}{2} + \delta$. By the density of the irrational numbers in $\R$ (Corollary 4.5.6), there exists an irrational number $t \in \R \setminus \Q$ such that
$$\frac{1}{2} < t < \frac{1}{2} + \delta.$$
Obtain such a $t \in \R \setminus \Q$, and set $h := t - \frac{1}{2}$. Then $0 < h < \delta \leq 1$, which implies $h^2 < h < \delta \leq \frac{\eps}{2\pi^2}$.

Choose $a := \cos(2\pi t)$. Since $t \in \R \setminus \Q$, we indeed have $a \in A$. Using the double-angle identity $\cos(\pi + 2\pi h) = -\cos(2\pi h) = -1 + 2\sin^2(\pi h)$ and the elementary inequality $|\sin u| \leq |u|$ for all $u \in \R$, we obtain
$$\begin{aligned}
a &= \cos(2\pi t) \\
  &= \cos(\pi + 2\pi h) \\
  &= -1 + 2\sin^2(\pi h) \\
  &\leq -1 + 2(\pi h)^2 \\
  &= -1 + 2\pi^2 h^2 \\
  &< -1 + 2\pi^2 \cdot \frac{\eps}{2\pi^2} \\
  &= -1 + \eps.
\end{aligned}$$

By Proposition 4.3.2, we conclude that $\inf A = -1$.`,
    theoremsUsed: [
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
      'Corollary 4.5.6 (Density of irrationals in R)',
    ],
    commonMistakes: [
      'Picking $t = 1/2$ to get $\\cos(\\pi) = -1$: this is invalid because $1/2 \\in \\Q$, whereas $A$ only allows $t \\in \\R \\setminus \\Q$.',
      'Reversing the inequality in the alternative characterization of the infimum (writing $a > -1 - \\eps$ instead of $a < -1 + \\eps$).',
      'Invoking continuity of $\\cos$ before Chapter 13: for the Midterm (Chapters 1–6), using $\\cos(\\pi + 2\\pi h) = -1 + 2\\sin^2(\\pi h) \\leq -1 + 2\\pi^2 h^2$ gives a completely self-contained elementary proof.',
    ],
  },

  {
    id: 'final-2021-q1',
    title: 'Supremum of a Rational Function with Removable Discontinuity',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Final 2021 — Exercise 1',
    difficulty: 'foundational',
    problem: String.raw`Consider the subset $A \subset \R$ defined by
$$A := \left\{ \frac{x^3 - 3x^2 + 2x}{1 - x} \;\middle|\; x \in \R \setminus \{1\} \right\}.$$
Determine $\sup A$ and prove your answer.`,
    hint: String.raw`Factor the numerator: $x^3 - 3x^2 + 2x = x(x-1)(x-2)$. Since $x \neq 1$, the factor $(x - 1)$ cancels with $(1 - x) = -(x - 1)$, simplifying the expression to $-x(x - 2) = 1 - (x - 1)^2$.`,
    skeleton: String.raw`**Simplification:** For every $x \in \R \setminus \{1\}$, factor and simplify:
$$\frac{x^3 - 3x^2 + 2x}{1 - x} = -x(x - 2) = 1 - (x - 1)^2.$$

**Claim:** $\sup A = 1$.

By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. **Upper bound:** For all $y \in A$, $y \leq 1$.
   - Let $y \in A$. Obtain $x \in \R \setminus \{1\}$ such that $y = \frac{x^3 - 3x^2 + 2x}{1 - x}$.
   - Conclude $y = 1 - (x - 1)^2 \leq 1$.
2. **Least upper bound:** For all $\eps > 0$, there exists $y \in A$ such that $y > 1 - \eps$.
   - Let $\eps > 0$.
   - Define $\delta := \min\!\left(\frac{1}{2}, \frac{\eps}{2}\right) > 0$.
   - Set $x := 1 + \delta$ (check $x \neq 1$) and choose $y := \frac{x^3 - 3x^2 + 2x}{1 - x} \in A$.
   - Show $y = 1 - \delta^2 > 1 - \delta > 1 - \eps$.`,
    solution: String.raw`First observe that for every $x \in \R \setminus \{1\}$, we can factor the numerator as
$$x^3 - 3x^2 + 2x = x(x^2 - 3x + 2) = x(x - 1)(x - 2).$$
Because $x \neq 1$, dividing by $1 - x = -(x - 1)$ gives
$$\frac{x^3 - 3x^2 + 2x}{1 - x} = -x(x - 2) = -x^2 + 2x = 1 - (x - 1)^2.$$
Thus $A = \{ 1 - (x - 1)^2 \mid x \in \R \setminus \{1\} \}$.

We claim that $\sup A = 1$. By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. $1$ is an upper bound for $A$, i.e. for all $y \in A$, $y \leq 1$;
2. for all $\eps > 0$, there exists $y \in A$ such that $y > 1 - \eps$.

**Step 1: $1$ is an upper bound for $A$.**
Let $y \in A$. Then there exists $x \in \R \setminus \{1\}$ such that
$$y = \frac{x^3 - 3x^2 + 2x}{1 - x} = 1 - (x - 1)^2.$$
Obtain such an $x$. Since $(x - 1)^2 \geq 0$, it follows that
$$y = 1 - (x - 1)^2 \leq 1.$$
Therefore $1$ is an upper bound for $A$.

**Step 2: No smaller upper bound exists.**
Let $\eps > 0$. Define
$$\delta := \min\!\left(\frac{1}{2}, \frac{\eps}{2}\right).$$
Then $0 < \delta \leq \frac{1}{2} < 1$ and $\delta \leq \frac{\eps}{2} < \eps$.

Set $x := 1 + \delta$. Since $\delta > 0$, we have $x \neq 1$, so $x \in \R \setminus \{1\}$. Choose
$$y := \frac{x^3 - 3x^2 + 2x}{1 - x}.$$
Indeed, $y \in A$. Because $0 < \delta < 1$, we have $\delta^2 < \delta < \eps$, and therefore
$$y = 1 - (x - 1)^2 = 1 - \delta^2 > 1 - \delta > 1 - \eps.$$

By Proposition 4.3.1, we conclude that $\sup A = 1$.`,
    theoremsUsed: [
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.1 (Alternative characterization of supremum)',
    ],
    commonMistakes: [
      'Plugging in $x = 1$ to claim $1 \\in A$: $x = 1$ is explicitly excluded from the domain $\\R \\setminus \\{1\\}$ because the original denominator $1 - x$ would vanish.',
      'Forgetting the sign when cancelling $(x - 1) / (1 - x) = -1$, which flips the parabola upside down and makes the set unbounded above.',
      'Choosing $x := 1 + \\eps$ without bounding $\\delta < 1$: when $\\eps \\geq 1$, $1 - \\eps^2 \\leq 1 - \\eps$ fails the strict inequality $y > 1 - \\eps$.',
    ],
  },

  {
    id: 'retake-2021-q1',
    title: 'Infimum of Euclidean Norms on an Open Half-Plane',
    chapterIds: [2, 3, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Retake 2021 — Exercise 1',
    difficulty: 'exam-standard',
    problem: String.raw`Consider the subset $A \subset \R^2$ defined by
$$A := \{ (x_1, x_2) \in \R^2 \mid x_1 + x_2 < -2 \}$$
and define
$$B := \{ \|(x_1, x_2)\|_2 \mid (x_1, x_2) \in A \}.$$
*Hint:* Recall that for all $c, d \in \R$, $(c + d)^2 \leq 2(c^2 + d^2)$.

Determine $\inf B$ and prove your answer.`,
    hint: String.raw`Geometrically, $A$ is the open half-plane strictly below the line $x_1 + x_2 = -2$. The closest point on the boundary line to the origin is $(-1, -1)$, whose Euclidean norm is $\sqrt{(-1)^2 + (-1)^2} = \sqrt{2}$. Use the given hint with $c = x_1, d = x_2$ for the lower bound, and perturb $(-1, -1)$ slightly into $A$ as $(-1 - \eps/2, -1 - \eps/2)$ for the $\eps$-witness.`,
    skeleton: String.raw`**Claim:** $\inf B = \sqrt{2}$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. **Lower bound:** For all $b \in B$, $b \geq \sqrt{2}$.
   - Let $b \in B$. Obtain $(x_1, x_2) \in A$ such that $b = \|(x_1, x_2)\|_2$.
   - Since $(x_1, x_2) \in A$, we have $x_1 + x_2 < -2$, so $(x_1 + x_2)^2 > 4$.
   - Apply the hint $(x_1 + x_2)^2 \leq 2(x_1^2 + x_2^2)$ to show $\|(x_1, x_2)\|_2^2 > 2$, hence $b \geq \sqrt{2}$.
2. **Greatest lower bound:** For all $\eps > 0$, there exists $b \in B$ such that $b < \sqrt{2} + \eps$.
   - Let $\eps > 0$.
   - Define $(x_1, x_2) := (-1 - \eps/2,\, -1 - \eps/2)$.
   - Verify $x_1 + x_2 < -2$, so $(x_1, x_2) \in A$.
   - Choose $b := \|(x_1, x_2)\|_2 \in B$ and compute $b = \sqrt{2} + \frac{\eps}{\sqrt{2}} < \sqrt{2} + \eps$.`,
    solution: String.raw`We claim that $\inf B = \sqrt{2}$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $\sqrt{2}$ is a lower bound for $B$, i.e. for all $b \in B$, $b \geq \sqrt{2}$;
2. for all $\eps > 0$, there exists $b \in B$ such that $b < \sqrt{2} + \eps$.

**Step 1: $\sqrt{2}$ is a lower bound for $B$.**
Let $b \in B$. By definition of $B$, there exists $(x_1, x_2) \in A$ such that $b = \|(x_1, x_2)\|_2$. Obtain such a pair $(x_1, x_2) \in A$.

Since $(x_1, x_2) \in A$, we have $x_1 + x_2 < -2 < 0$, which implies $(x_1 + x_2)^2 > (-2)^2 = 4$. Applying the inequality $(c + d)^2 \leq 2(c^2 + d^2)$ (which follows from $0 \leq (c - d)^2 = c^2 - 2cd + d^2$) with $c = x_1$ and $d = x_2$, we obtain
$$\|(x_1, x_2)\|_2^2 = x_1^2 + x_2^2 \geq \frac{1}{2}(x_1 + x_2)^2 > \frac{1}{2} \cdot 4 = 2.$$
Because norms are non-negative, taking square roots yields
$$b = \|(x_1, x_2)\|_2 > \sqrt{2} \geq \sqrt{2}.$$
Hence $\sqrt{2}$ is a lower bound for $B$.

**Step 2: No larger lower bound exists.**
Let $\eps > 0$. Define
$$(x_1, x_2) := \left(-1 - \frac{\eps}{2},\; -1 - \frac{\eps}{2}\right).$$
Then
$$x_1 + x_2 = -2 - \eps < -2,$$
so indeed $(x_1, x_2) \in A$. Choose $b := \|(x_1, x_2)\|_2$; then $b \in B$. Since $1 + \frac{\eps}{2} > 0$ and $\sqrt{2} > 1$, we compute
$$\begin{aligned}
b &= \sqrt{\left(-1 - \frac{\eps}{2}\right)^2 + \left(-1 - \frac{\eps}{2}\right)^2} \\
  &= \sqrt{2\left(1 + \frac{\eps}{2}\right)^2} \\
  &= \sqrt{2}\left(1 + \frac{\eps}{2}\right) \\
  &= \sqrt{2} + \frac{\eps}{\sqrt{2}} \\
  &< \sqrt{2} + \eps.
\end{aligned}$$

By Proposition 4.3.2, we conclude that $\inf B = \sqrt{2}$.`,
    theoremsUsed: [
      'Definition 3.5.2 (Norm — Euclidean 2-norm on R^2)',
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
    ],
    commonMistakes: [
      'Forgetting the square root in the Euclidean norm $\\|(x_1, x_2)\\|_2 = \\sqrt{x_1^2 + x_2^2}$ and claiming $\\inf B = 2$ instead of $\\sqrt{2}$.',
      'Squaring $x_1 + x_2 < -2$ carelessly without noting both sides are negative (which reverses the inequality to $(x_1 + x_2)^2 > 4$).',
      'Choosing $(x_1, x_2) = (-1, -1)$: this point lies on the boundary $x_1 + x_2 = -2$ and is NOT in $A$, since the inequality $x_1 + x_2 < -2$ is strict.',
    ],
  },

  {
    id: 'retake-2020-q1',
    title: 'Infimum of a Quadratic on a Dense Subset',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Retake 2020 — Exercise 1',
    difficulty: 'exam-standard',
    problem: String.raw`Let $f : \R \to \R$ be defined by
$$f(x) := x^2 - 4x + 3.$$
Let $A$ be a subset of $\R$ such that for all $b, c \in \R$ with $b < c$, there exists an $a \in A$ such that $b < a < c$.

Determine
$$\inf \{ f(z) \mid z \in A \}$$
and prove your answer.`,
    hint: String.raw`Complete the square: $f(x) = (x - 2)^2 - 1$. The vertex is at $x = 2$ with value $-1$. You do not need Chapter 13 continuity to prove the infimum is $-1$: for any $\eps > 0$, use the density assumption on $A$ on the interval $(2, 2 + \delta)$ with $\delta := \min(1, \eps)$ (or $\delta := \sqrt{\eps}$).`,
    skeleton: String.raw`Define $S := \{ f(z) \mid z \in A \}$.

**Claim:** $\inf S = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. **Lower bound:** For all $y \in S$, $y \geq -1$.
   - Let $y \in S$. Obtain $z \in A$ with $y = f(z)$.
   - Complete the square: $y = (z - 2)^2 - 1 \geq -1$.
2. **Greatest lower bound:** For all $\eps > 0$, there exists $y \in S$ such that $y < -1 + \eps$.
   - Let $\eps > 0$.
   - Set $\delta := \min(1, \eps) > 0$.
   - Use the given property of $A$ with $b := 2$ and $c := 2 + \delta$ to obtain $z \in A$ with $2 < z < 2 + \delta$.
   - Choose $y := f(z) \in S$ and verify $y = (z - 2)^2 - 1 < -1 + \eps$.`,
    solution: String.raw`For convenience, define $S := \{ f(z) \mid z \in A \}$. We claim that $\inf S = -1$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $-1$ is a lower bound for $S$, i.e. for all $y \in S$, $y \geq -1$;
2. for all $\eps > 0$, there exists $y \in S$ such that $y < -1 + \eps$.

**Step 1: $-1$ is a lower bound for $S$.**
Let $y \in S$. Then there exists $z \in A$ such that $y = f(z)$. Obtain such a $z \in A$. Completing the square gives
$$y = f(z) = z^2 - 4z + 3 = (z - 2)^2 - 1 \geq -1,$$
because $(z - 2)^2 \geq 0$. Hence $-1$ is a lower bound for $S$.

**Step 2: No larger lower bound exists.**
Let $\eps > 0$. Set $\delta := \min(1, \eps)$. Indeed, $\delta > 0$, so $2 < 2 + \delta$.

Use $b := 2$ and $c := 2 + \delta$ in the given property of $A$. Indeed, $b, c \in \R$ and $b < c$. Therefore there exists $z \in A$ such that
$$2 < z < 2 + \delta.$$
Obtain such a $z \in A$, and choose $y := f(z)$. Since $z \in A$, we indeed have $y \in S$. Moreover, $0 < z - 2 < \delta \leq 1$, which implies $(z - 2)^2 < z - 2 < \delta \leq \eps$. Thus
$$y = f(z) = (z - 2)^2 - 1 < -1 + \eps.$$

By Proposition 4.3.2, we conclude that $\inf \{ f(z) \mid z \in A \} = -1$.`,
    theoremsUsed: [
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
    ],
    commonMistakes: [
      'Assuming $2 \\in A$: the density hypothesis only guarantees elements of $A$ strictly between any $b < c$, never that a specific point like $2$ belongs to $A$ (for instance, $A$ could be $\\R \\setminus \\Q$).',
      'Instantiating the hypothesis on $A$ with $b = 2 - \\delta, c = 2 + \\delta$ is valid, or even simpler $b = 2, c = 2 + \\delta$, which avoids absolute values since $z - 2 > 0$.',
      'Forgetting to bound $\\delta \\leq 1$ when estimating $(z - 2)^2 < z - 2$ (alternatively, choosing $\\delta := \\sqrt{\\eps}$ directly gives $(z - 2)^2 < \\eps$ for all $\\eps > 0$).',
    ],
  },

  {
    id: 'practice-final-1-q1a',
    title: 'Monotonicity of the Local Oscillation Supremum',
    chapterIds: [2, 3, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 1 — Exercise 1a',
    difficulty: 'foundational',
    problem: String.raw`Let $(X, \dist_X)$ and $(Y, \dist_Y)$ be two metric spaces, let $D \subset X$ be a subset of $X$, let $a \in D$, and let $f : D \to Y$ be a function. For every $r > 0$, define
$$\Omega(r) := \{ \dist_Y(f(x), f(a)) \mid x \in D,\; 0 < \dist_X(x, a) < r \},$$
and assume that for every $r > 0$, the set $\Omega(r)$ is non-empty and bounded from above so that $\omega : (0, \infty) \to [0, \infty)$ is well-defined by
$$\omega(r) := \sup \Omega(r).$$
Prove that $\omega$ is an increasing function, that is, prove that for all $r_1, r_2 \in (0, \infty)$ such that $r_1 < r_2$, it holds that $\omega(r_1) \leq \omega(r_2)$.

*(Note: Part 1b of Practice Final 1 uses Chapter 13 continuity and is excluded from the Chapters 1–6 midterm bank.)*`,
    hint: String.raw`When $r_1 < r_2$, every element of $\Omega(r_1)$ also belongs to $\Omega(r_2)$ (i.e. $\Omega(r_1) \subset \Omega(r_2)$). Show that $\omega(r_2)$ is an upper bound for $\Omega(r_1)$, and then invoke the definition of $\omega(r_1) = \sup \Omega(r_1)$ as the *least* upper bound of $\Omega(r_1)$.`,
    skeleton: String.raw`- Let $r_1, r_2 \in (0, \infty)$ and assume $r_1 < r_2$.
- We need to show that $\omega(r_1) \leq \omega(r_2)$.
- Since $\omega(r_1) = \sup \Omega(r_1)$ is the least upper bound of $\Omega(r_1)$, it suffices to show that $\omega(r_2)$ is an upper bound for $\Omega(r_1)$, i.e. for all $c \in \Omega(r_1)$, $c \leq \omega(r_2)$.
  - Let $c \in \Omega(r_1)$.
  - Obtain $x \in D$ such that $0 < \dist_X(x, a) < r_1$ and $c = \dist_Y(f(x), f(a))$.
  - Since $r_1 < r_2$, deduce $0 < \dist_X(x, a) < r_2$, so $c \in \Omega(r_2)$.
  - Because $\omega(r_2) = \sup \Omega(r_2)$ is an upper bound for $\Omega(r_2)$, conclude $c \leq \omega(r_2)$.
- Conclude $\omega(r_1) \leq \omega(r_2)$.`,
    solution: String.raw`Let $r_1, r_2 \in (0, \infty)$ and assume that $r_1 < r_2$. We need to show that $\omega(r_1) \leq \omega(r_2)$.

Because $\omega(r_1) = \sup \Omega(r_1)$ is the least upper bound of $\Omega(r_1)$ (Definition 4.2.4), it suffices to show that $\omega(r_2)$ is an upper bound for $\Omega(r_1)$, i.e. that for all $c \in \Omega(r_1)$, it holds that $c \leq \omega(r_2)$.

Let $c \in \Omega(r_1)$. By the definition of $\Omega(r_1)$, there exists $x \in D$ such that
$$0 < \dist_X(x, a) < r_1 \quad \text{and} \quad c = \dist_Y(f(x), f(a)).$$
Obtain such an $x \in D$. Since $r_1 < r_2$, it follows that
$$0 < \dist_X(x, a) < r_1 < r_2,$$
and therefore $c = \dist_Y(f(x), f(a)) \in \Omega(r_2)$.

Because $\omega(r_2) = \sup \Omega(r_2)$ is an upper bound for $\Omega(r_2)$, we obtain
$$c \leq \omega(r_2).$$

We have shown that $\omega(r_2)$ is an upper bound for $\Omega(r_1)$. Since $\omega(r_1)$ is the *least* upper bound for $\Omega(r_1)$, we conclude that
$$\omega(r_1) \leq \omega(r_2).$$`,
    theoremsUsed: [
      'Definition 3.4.2 (Metric space)',
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Definition 4.2.4 (Least upper bound / supremum)',
    ],
    commonMistakes: [
      'Confusing the direction of the subset monotonicity rule: if $S_1 \\subset S_2$, then $\\sup S_1 \\leq \\sup S_2$, whereas $\\inf S_1 \\geq \\inf S_2$.',
      'Assuming $\\omega(r_1) \\in \\Omega(r_1)$ (i.e. treating the supremum as a maximum): $\\sup \\Omega(r_1)$ need not belong to $\\Omega(r_1)$, so you cannot simply say "$\\omega(r_1) \\in \\Omega(r_1) \\subset \\Omega(r_2)$". You must show every $c \\in \\Omega(r_1)$ satisfies $c \\leq \\omega(r_2)$ and then use the least-upper-bound property.',
    ],
  },

  {
    id: 'practice-final-2-q1',
    title: 'Infimum of Euclidean Norms Outside a Hyperbola',
    chapterIds: [2, 3, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 2 — Exercise 1',
    difficulty: 'exam-standard',
    problem: String.raw`Consider the subset $A$ of $\R^2$ defined by
$$A := \{ (x_1, x_2) \in \R^2 \mid x_1^2 - 2x_2^2 > 4 \}.$$
Determine
$$\inf \{ \|(x_1, x_2)\|_2 \mid (x_1, x_2) \in A \}$$
and prove your answer.`,
    hint: String.raw`Geometrically, $A$ is the region strictly outside the hyperbola $x_1^2 - 2x_2^2 = 4$, whose vertices closest to the origin are $(\pm 2, 0)$ at distance $2$. Algebraically, notice that
$$\|(x_1, x_2)\|_2^2 = x_1^2 + x_2^2 = (x_1^2 - 2x_2^2) + 3x_2^2 > 4 + 0 = 4.$$
For the $\eps$-witness, take a point on the $x_1$-axis just past $(2, 0)$, namely $(2 + \eps/2, 0)$.`,
    skeleton: String.raw`Define $B := \{ \|(x_1, x_2)\|_2 \mid (x_1, x_2) \in A \}$.

**Claim:** $\inf B = 2$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. **Lower bound:** For all $b \in B$, $b \geq 2$.
   - Let $b \in B$. Obtain $(x_1, x_2) \in A$ such that $b = \|(x_1, x_2)\|_2$.
   - Write $x_1^2 + x_2^2 = (x_1^2 - 2x_2^2) + 3x_2^2 > 4$ and take square roots to get $b > 2 \geq 2$.
2. **Greatest lower bound:** For all $\eps > 0$, there exists $b \in B$ such that $b < 2 + \eps$.
   - Let $\eps > 0$.
   - Set $a := (2 + \eps/2, 0)$.
   - Verify $a_1^2 - 2a_2^2 = (2 + \eps/2)^2 > 4$, so $a \in A$.
   - Choose $b := \|a\|_2 \in B$ and verify $b = 2 + \eps/2 < 2 + \eps$.`,
    solution: String.raw`For convenience, define
$$B := \{ \|(x_1, x_2)\|_2 \mid (x_1, x_2) \in A \}.$$
We claim that $\inf B = 2$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $2$ is a lower bound for $B$, i.e. for all $b \in B$, $b \geq 2$;
2. for all $\eps > 0$, there exists $b \in B$ such that $b < 2 + \eps$.

**Step 1: $2$ is a lower bound for $B$.**
Let $b \in B$. Then there exists $(x_1, x_2) \in A$ such that $b = \|(x_1, x_2)\|_2$. Obtain such a point $(x_1, x_2) \in A$. Because $x_2^2 \geq 0$ and $x_1^2 - 2x_2^2 > 4$, we have
$$\begin{aligned}
\|(x_1, x_2)\|_2^2 &= x_1^2 + x_2^2 \\
                   &= (x_1^2 - 2x_2^2) + 3x_2^2 \\
                   &\geq x_1^2 - 2x_2^2 \\
                   &> 4.
\end{aligned}$$
Since $\|(x_1, x_2)\|_2 \geq 0$, taking square roots gives $b = \|(x_1, x_2)\|_2 > 2 \geq 2$. Therefore $2$ is a lower bound for $B$.

**Step 2: No larger lower bound exists.**
Let $\eps > 0$. Set $\delta := \frac{\eps}{2} > 0$ and define $a := (2 + \delta, 0) \in \R^2$. Then
$$a_1^2 - 2a_2^2 = (2 + \delta)^2 - 2 \cdot 0^2 = 4 + 4\delta + \delta^2 > 4,$$
so indeed $a \in A$. Choose $b := \|a\|_2$; then $b \in B$. Since $2 + \delta > 0$, we obtain
$$b = \|a\|_2 = \sqrt{(2 + \delta)^2 + 0^2} = |2 + \delta| = 2 + \delta = 2 + \frac{\eps}{2} < 2 + \eps.$$

By Proposition 4.3.2, we conclude that $\inf B = 2$.`,
    theoremsUsed: [
      'Definition 3.5.2 (Norm — Euclidean 2-norm on R^2)',
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
    ],
    commonMistakes: [
      'Checking $a_1^2 + a_2^2 > 4$ instead of the defining condition $a_1^2 - 2a_2^2 > 4$ when verifying $a \\in A$.',
      'Forgetting the square root in $\\|(x_1, x_2)\\|_2$ and concluding $\\inf B = 4$ instead of $2$.',
      'Choosing $a := (2, 0)$: this point does not satisfy the strict inequality $x_1^2 - 2x_2^2 > 4$, so $(2, 0) \\notin A$.',
    ],
  },

  {
    id: 'practice-final-3-q1',
    title: 'Supremum of a Transformed Set via Infimum',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 3 — Exercise 1',
    difficulty: 'challenging',
    problem: String.raw`Let $A \subset (0, \infty)$ be a non-empty subset of the set of strictly positive real numbers. Define the set
$$B := \left\{ \frac{1}{2 + a^{10}} \;\middle|\; a \in A \right\}.$$
Prove that
$$\sup B = \frac{1}{2 + (\inf A)^{10}}.$$`,
    hint: String.raw`First note that $A$ is non-empty and bounded below by $0$, so $m := \inf A$ exists and $m \geq 0$ (Lemma 4.2.8). Let $M := \frac{1}{2 + m^{10}}$. To show $M = \sup B$ using ONLY Chapters 1–6 (without Chapter 13 continuity), use the exact algebraic factorization
$$a^{10} - m^{10} = (a - m)\sum_{j=0}^{9} a^j m^{9 - j}.$$
If $m \leq a < m + \delta$ with $\delta \leq 1$, then every term $a^j m^{9-j} \leq (m + 1)^9$, so $a^{10} - m^{10} \leq 10(m + 1)^9(a - m)$.`,
    skeleton: String.raw`First justify that $m := \inf A$ exists and satisfies $m \geq 0$ (Lemma 4.2.8). Define
$$M := \frac{1}{2 + m^{10}}.$$

By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. **Upper bound:** For all $b \in B$, $b \leq M$.
   - Let $b \in B$. Obtain $a \in A$ with $b = \frac{1}{2 + a^{10}}$.
   - Since $0 \leq m \leq a$, deduce $m^{10} \leq a^{10}$, so $2 + m^{10} \leq 2 + a^{10}$, hence $b \leq M$.
2. **Least upper bound:** For all $\eps > 0$, there exists $b \in B$ such that $b > M - \eps$.
   - Let $\eps > 0$.
   - Set $\delta := \min\!\left(1,\, \frac{\eps (2 + m^{10})^2}{10(m + 1)^9}\right) > 0$.
   - By the alternative characterization of $\inf A$ (Proposition 4.3.2), obtain $a \in A$ such that $m \leq a < m + \delta$.
   - Choose $b := \frac{1}{2 + a^{10}} \in B$.
   - Bound $M - b = \frac{a^{10} - m^{10}}{(2 + m^{10})(2 + a^{10})} \leq \frac{10(m+1)^9(a - m)}{(2 + m^{10})^2} < \eps$, concluding $b > M - \eps$.`,
    solution: String.raw`First note that $A \subset (0, \infty)$ is non-empty and bounded from below by $0$. By Lemma 4.2.8, the infimum $m := \inf A \in \R$ exists, and since $0$ is a lower bound for $A$ while $m$ is the greatest lower bound, we have $m \geq 0$.

Define
$$M := \frac{1}{2 + m^{10}}.$$
By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. $M$ is an upper bound for $B$, i.e. for all $b \in B$, $b \leq M$;
2. for all $\eps > 0$, there exists $b \in B$ such that $b > M - \eps$.

**Step 1: $M$ is an upper bound for $B$.**
Let $b \in B$. By definition of $B$, there exists $a \in A$ such that $b = \frac{1}{2 + a^{10}}$. Obtain such an $a \in A$. Since $m = \inf A$ is a lower bound for $A$, we have $0 \leq m \leq a$. Raising both non-negative sides to the $10$th power gives $m^{10} \leq a^{10}$, hence
$$0 < 2 + m^{10} \leq 2 + a^{10}.$$
Taking reciprocals reverses the inequality:
$$b = \frac{1}{2 + a^{10}} \leq \frac{1}{2 + m^{10}} = M.$$
Therefore $M$ is an upper bound for $B$.

**Step 2: No smaller upper bound exists.**
Let $\eps > 0$. Define
$$\delta := \min\!\left(1,\; \frac{\eps\left(2 + m^{10}\right)^2}{10(m + 1)^9}\right).$$
Since $\eps > 0$, $2 + m^{10} \geq 2 > 0$, and $m + 1 \geq 1 > 0$, we indeed have $\delta > 0$.

By the alternative characterization of the infimum $m = \inf A$ (Proposition 4.3.2), there exists $a \in A$ such that $a < m + \delta$. Obtain such an $a \in A$. Because $m$ is a lower bound for $A$ and $\delta \leq 1$, we have
$$0 \leq m \leq a < m + \delta \leq m + 1.$$
Therefore, for each $j \in \{0, 1, \dots, 9\}$, we have $a^j m^{9 - j} \leq (m + 1)^j (m + 1)^{9 - j} = (m + 1)^9$, and hence
$$\begin{aligned}
a^{10} - m^{10} &= (a - m)\sum_{j=0}^{9} a^j m^{9 - j} \\
                &\leq (a - m) \cdot 10(m + 1)^9 \\
                &< \delta \cdot 10(m + 1)^9 \\
                &\leq \eps\left(2 + m^{10}\right)^2,
\end{aligned}$$
where the strict inequality holds because $a - m < \delta$ and $10(m + 1)^9 > 0$.

Now choose $b := \frac{1}{2 + a^{10}}$. Indeed, $b \in B$. Using $2 + a^{10} \geq 2 + m^{10} > 0$, we estimate
$$\begin{aligned}
M - b &= \frac{1}{2 + m^{10}} - \frac{1}{2 + a^{10}} \\
      &= \frac{a^{10} - m^{10}}{\left(2 + m^{10}\right)\left(2 + a^{10}\right)} \\
      &\leq \frac{a^{10} - m^{10}}{\left(2 + m^{10}\right)^2} \\
      &< \eps.
\end{aligned}$$
Rearranging gives $b > M - \eps$.

By Proposition 4.3.1, we conclude that
$$\sup B = \frac{1}{2 + (\inf A)^{10}}.$$`,
    theoremsUsed: [
      'Lemma 4.2.8 (Existence of infimum for non-empty sets bounded from below)',
      'Definition 4.2.1 (Upper bound and lower bound)',
      'Proposition 4.3.1 (Alternative characterization of supremum)',
      'Proposition 4.3.2 (Alternative characterization of infimum)',
    ],
    commonMistakes: [
      'Forgetting to justify why $\\inf A$ exists and why $\\inf A \\geq 0$ (even though $A \\subset (0, \\infty)$, $\\inf A$ can equal $0$ — e.g. $A = (0, 1)$ — so never divide by $\\inf A$!).',
      'Assuming $\\inf A \\in A$: $\\inf A$ may not belong to $A$, so you cannot simply pick $a := \\inf A$ to conclude $\\sup B = M$.',
      'Forgetting to cap $\\delta \\leq 1$ before bounding $a < m + 1$ in the polynomial factor $\\sum_{j=0}^{9} a^j m^{9 - j}$.',
    ],
  },

  // =========================================================================
  // SEQUENCES: CONVERGENCE & LIMITS (Chapters 5–6)
  // =========================================================================
  {
    id: 'final-2022-q2b',
    title: 'Squeezing a Variable-Base Power-over-Exponential Sequence',
    chapterIds: [2, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-final',
    sourceLabel: 'Final 2022 — Exercise 2b',
    difficulty: 'foundational',
    problem: String.raw`Let $b : \N \to (0, \infty)$ be a sequence that is bounded below by $2$ and bounded above by $7$. Prove that
$$\lim_{n \to \infty} \frac{n^{b_n}}{(b_n)^n} = 0.$$`,
    hint: String.raw`Since $2 \leq b_n \leq 7$ for all $n \in \N$, bound the numerator from above using $b_n \leq 7$ (for $n \geq 1$) and the denominator from below using $b_n \geq 2$. Then apply the Squeeze Theorem (Theorem 6.4.1) and "exponentials beat powers" (Proposition 6.7.7).`,
    skeleton: String.raw`- Note that for all $n \in \N$, $2 \leq b_n \leq 7$.
- For all $n \geq 1$, derive the sandwich inequality:
  $$0 \leq \frac{n^2}{7^n} \leq \frac{n^{b_n}}{(b_n)^n} \leq \frac{n^7}{2^n}.$$
- Verify that the lower and upper bounding sequences both converge to $0$ using Proposition 6.7.7 (exponentials beat powers, with $a = 7, p = 2$ and $a = 2, p = 7$, or simply $0 \to 0$ on the left).
- Conclude by the Squeeze Theorem (Theorem 6.4.1) that $\lim_{n \to \infty} \frac{n^{b_n}}{(b_n)^n} = 0$.`,
    solution: String.raw`Because $b : \N \to (0, \infty)$ is bounded below by $2$ and bounded above by $7$, we have for every $n \in \N$ that
$$2 \leq b_n \leq 7.$$
Therefore, for every $n \geq 1$:
- since $n \geq 1$ and $2 \leq b_n \leq 7$, we have $n^2 \leq n^{b_n} \leq n^7$;
- since $n \geq 1$ and $0 < 2 \leq b_n \leq 7$, we have $0 < 2^n \leq (b_n)^n \leq 7^n$.

Combining these inequalities yields, for all $n \geq 1$,
$$\frac{n^2}{7^n} \leq \frac{n^{b_n}}{(b_n)^n} \leq \frac{n^7}{2^n}.$$
By Proposition 6.7.7 (exponentials beat powers, applied with $a = 7 > 1, p = 2 > 0$ and with $a = 2 > 1, p = 7 > 0$), both bounding sequences converge to $0$:
$$\lim_{n \to \infty} \frac{n^2}{7^n} = 0 \quad \text{and} \quad \lim_{n \to \infty} \frac{n^7}{2^n} = 0.$$
It follows directly from the Squeeze Theorem (Theorem 6.4.1, with $N = 1$) that
$$\lim_{n \to \infty} \frac{n^{b_n}}{(b_n)^n} = 0.$$`,
    theoremsUsed: [
      'Definition 6.1.2 (Upper bound and lower bound for a sequence)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.7 (Exponentials beat powers)',
    ],
    commonMistakes: [
      'Assuming $b_n$ converges: the sequence $(b_n)$ is only assumed bounded, NOT convergent! You cannot write $\\lim b_n$ or apply limit laws directly to $b_n$.',
      'Bounding the denominator in the wrong direction (writing $\\frac{1}{(b_n)^n} \\leq \\frac{1}{7^n}$ instead of $\\frac{1}{2^n}$): to make a fraction LARGER, you must make its denominator SMALLER.',
      'Forgetting that $n^2 \\leq n^{b_n} \\leq n^7$ requires $n \\geq 1$ (for $n = 0$, $0^2 = 0^{b_0} = 0^7 = 0$ still holds, so checking $n \\geq 1$ is cleanest).',
    ],
  },

  {
    id: 'retake-2022-q4b',
    title: 'Convergence of sin(b_k · cos(k)) for Null Sequences',
    chapterIds: [2, 5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-final',
    sourceLabel: 'Retake 2022 — Exercise 4b',
    difficulty: 'exam-standard',
    problem: String.raw`Is the following statement true or false?

> "For every sequence $b : \N \to \R$ converging to $0$, the limit
> $$\lim_{k \to \infty} \sin\bigl(b_k \cdot (\cos k)\bigr)$$
> exists."

Give a proof or a counterexample.`,
    hint: String.raw`The statement is **true** (the limit is always $0$). You can prove this directly using Chapters 5–6 without even needing Chapter 13 continuity of $\sin$: use the elementary inequalities $|\sin x| \leq |x|$ (for all $x \in \R$) and $|\cos k| \leq 1$ to sandwich $\sin(b_k \cos k)$ between $-|b_k|$ and $|b_k|$, then apply the Squeeze Theorem.`,
    skeleton: String.raw`**Answer:** The statement is **true** (in fact, the limit equals $0$).

- Let $b : \N \to \R$ be a sequence converging to $0$.
- For every $k \in \N$, use $|\sin x| \leq |x|$ and $|\cos k| \leq 1$ to show
  $$-|b_k| \leq \sin\bigl(b_k \cdot (\cos k)\bigr) \leq |b_k|.$$
- Because $\lim_{k \to \infty} b_k = 0$, deduce $\lim_{k \to \infty} |b_k| = 0$ (Proposition 5.6.1) and $\lim_{k \to \infty} (-|b_k|) = 0$ (Theorem 6.3.1).
- Apply the Squeeze Theorem (Theorem 6.4.1) to conclude that $\lim_{k \to \infty} \sin(b_k \cdot (\cos k)) = 0$, so in particular the limit exists.`,
    solution: String.raw`The statement is **true**; in fact, for every sequence $b : \N \to \R$ converging to $0$, the limit exists and equals $0$.

Let $b : \N \to \R$ be a sequence such that $\lim_{k \to \infty} b_k = 0$. Using the elementary inequalities $|\sin x| \leq |x|$ for all $x \in \R$ and $|\cos k| \leq 1$ for all $k \in \N$, we have for every $k \in \N$:
$$\left|\sin\bigl(b_k \cdot (\cos k)\bigr)\right| \leq \left|b_k \cdot (\cos k)\right| = |b_k|\,|\cos k| \leq |b_k|.$$
Equivalently, for every $k \in \N$,
$$-|b_k| \leq \sin\bigl(b_k \cdot (\cos k)\bigr) \leq |b_k|.$$

Because $\lim_{k \to \infty} b_k = 0$ in $(\R, |\cdot|)$, Proposition 5.6.1 ($\lim_{k \to \infty} b_k = 0 \iff \lim_{k \to \infty} |b_k - 0| = 0$) gives
$$\lim_{k \to \infty} |b_k| = 0.$$
By the limit laws for real-valued sequences (Theorem 6.3.1), we also have
$$\lim_{k \to \infty} \bigl(-|b_k|\bigr) = -\lim_{k \to \infty} |b_k| = 0.$$

It follows from the Squeeze Theorem (Theorem 6.4.1) that
$$\lim_{k \to \infty} \sin\bigl(b_k \cdot (\cos k)\bigr) = 0.$$
In particular, the limit exists.`,
    theoremsUsed: [
      'Proposition 5.6.1 (Convergence iff distance to limit converges to 0)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
    ],
    commonMistakes: [
      'Applying the product limit law $\\lim(b_k \\cos k) = (\\lim b_k)(\\lim \\cos k)$: this is INVALID because $\\lim_{k \\to \\infty} \\cos k$ does not exist! You must use the Squeeze Theorem with $|\\cos k| \\leq 1$.',
      'Forgetting that $b_k$ can be negative and writing $-b_k \\leq b_k \\cos k \\leq b_k$ instead of $-|b_k| \\leq b_k \\cos k \\leq |b_k|$.',
      'Jumping from $\\lim_{k \\to \\infty} b_k \\cos k = 0$ to $\\lim_{k \\to \\infty} \\sin(b_k \\cos k) = \\sin(0) = 0$ without justification: in Chapters 1–6 (before continuity in Chapter 13), using $|\\sin x| \\leq |x|$ makes the Squeeze Theorem completely rigorous.',
    ],
  },

  {
    id: 'practice-final-1-q4',
    title: 'Limit of cos((n^{a_n})^{1/n} π) via Squeeze Theorem',
    chapterIds: [2, 5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 1 — Exercise 4',
    difficulty: 'challenging',
    problem: String.raw`Let $a : \N \to (0, \infty)$ be a sequence converging to $3$. Determine whether the limit
$$\lim_{n \to \infty} \cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right)$$
exists. If so, determine its value.`,
    hint: String.raw`Break the problem into two Squeeze Theorem steps:
1. Since $a_n \to 3$, there exists $N \in \N$ such that for all $n \geq N$, $2 < a_n < 4$. Then for $n \geq \max(N, 1)$,
   $$\left(\sqrt[n]{n}\right)^2 \leq \sqrt[n]{n^{a_n}} \leq \left(\sqrt[n]{n}\right)^4.$$
   Use the standard limit $\lim_{n \to \infty} \sqrt[n]{n} = 1$ (Proposition 6.7.2) to show $\sqrt[n]{n^{a_n}} \to 1$.
2. To conclude $\cos(\sqrt[n]{n^{a_n}}\,\pi) \to \cos(\pi) = -1$ using ONLY Chapters 5–6 (without Chapter 13 continuity), use the elementary trig inequality $|\cos x - \cos y| \leq |x - y|$ with $x = \sqrt[n]{n^{a_n}}\,\pi$ and $y = \pi$.`,
    skeleton: String.raw`**Claim:** The limit exists and equals $-1$.

**Step 1: Show $\lim_{n \to \infty} \sqrt[n]{n^{a_n}} = 1$.**
- Use $\eps := 1$ in the definition of $\lim_{n \to \infty} a_n = 3$ to obtain $N \in \N$ such that for all $n \geq N$, $|a_n - 3| < 1$, i.e. $2 < a_n < 4$.
- For all $n \geq \max(N, 1)$, show
  $$\left(\sqrt[n]{n}\right)^2 \leq \sqrt[n]{n^{a_n}} \leq \left(\sqrt[n]{n}\right)^4.$$
- By Proposition 6.7.2 ($\lim_{n \to \infty} \sqrt[n]{n} = 1$) and limit laws (Theorem 6.3.1), both outer sequences converge to $1$.
- By the Squeeze Theorem (Theorem 6.4.1), $\lim_{n \to \infty} \sqrt[n]{n^{a_n}} = 1$.

**Step 2: Show $\lim_{n \to \infty} \cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) = -1$.**
- Recall the elementary inequality $|\cos x - \cos y| \leq |x - y|$ (since $\cos x - \cos y = -2\sin\frac{x+y}{2}\sin\frac{x-y}{2}$ and $|\sin u| \leq \min(1, |u|)$).
- For $n \geq 1$, deduce
  $$0 \leq \left|\cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) - (-1)\right| \leq \pi\left|\sqrt[n]{n^{a_n}} - 1\right|.$$
- Since $\lim_{n \to \infty} \pi\left|\sqrt[n]{n^{a_n}} - 1\right| = 0$ (Proposition 5.6.1 and Theorem 6.3.1), apply the Squeeze Theorem and Proposition 5.6.1 to conclude $\lim_{n \to \infty} \cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) = -1$.`,
    solution: String.raw`The limit exists and equals $-1$.

**Step 1: Prove that $\lim_{n \to \infty} \sqrt[n]{n^{a_n}} = 1$.**
Because $\lim_{n \to \infty} a_n = 3$, using $\eps := 1 > 0$ in Definition 5.3.1 yields an $N \in \N$ such that for all $n \geq N$,
$$|a_n - 3| < 1, \quad \text{hence} \quad 2 < a_n < 4.$$
Obtain such an $N \in \N$, and set $N_1 := \max(N, 1)$. For every $n \geq N_1$, we have $n \geq 1$, so $n^2 \leq n^{a_n} \leq n^4$. Taking $n$th roots gives
$$\left(\sqrt[n]{n}\right)^2 = \sqrt[n]{n^2} \leq \sqrt[n]{n^{a_n}} \leq \sqrt[n]{n^4} = \left(\sqrt[n]{n}\right)^4.$$
By Proposition 6.7.2 (standard limit of $\sqrt[n]{n}$), we know that $\lim_{n \to \infty} \sqrt[n]{n} = 1$. Applying the product limit law (Theorem 6.3.1) repeatedly gives
$$\lim_{n \to \infty} \left(\sqrt[n]{n}\right)^2 = 1^2 = 1 \quad \text{and} \quad \lim_{n \to \infty} \left(\sqrt[n]{n}\right)^4 = 1^4 = 1.$$
By the Squeeze Theorem (Theorem 6.4.1), we conclude that
$$\lim_{n \to \infty} \sqrt[n]{n^{a_n}} = 1.$$

**Step 2: Prove that $\lim_{n \to \infty} \cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) = -1$.**
Recall that for all $x, y \in \R$, the sum-to-product identity and the elementary bounds $|\sin u| \leq 1$ and $|\sin v| \leq |v|$ give
$$|\cos x - \cos y| = 2\left|\sin\!\left(\frac{x + y}{2}\right)\right|\left|\sin\!\left(\frac{x - y}{2}\right)\right| \leq 2 \cdot 1 \cdot \left|\frac{x - y}{2}\right| = |x - y|.$$
Applying this inequality with $x = \sqrt[n]{n^{a_n}}\,\pi$ and $y = \pi$ (noting $\cos(\pi) = -1$), we obtain for every $n \geq 1$:
$$0 \leq \left|\cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) - (-1)\right| = \left|\cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) - \cos(\pi)\right| \leq \left|\sqrt[n]{n^{a_n}}\,\pi - \pi\right| = \pi\left|\sqrt[n]{n^{a_n}} - 1\right|.$$

Since $\lim_{n \to \infty} \sqrt[n]{n^{a_n}} = 1$, Proposition 5.6.1 gives $\lim_{n \to \infty} \left|\sqrt[n]{n^{a_n}} - 1\right| = 0$, and by the scalar-multiplication limit law (Theorem 6.3.1),
$$\lim_{n \to \infty} \pi\left|\sqrt[n]{n^{a_n}} - 1\right| = \pi \cdot 0 = 0.$$
Since also $\lim_{n \to \infty} 0 = 0$, the Squeeze Theorem (Theorem 6.4.1) yields
$$\lim_{n \to \infty} \left|\cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) - (-1)\right| = 0.$$
Finally, by Proposition 5.6.1 again, we conclude that
$$\lim_{n \to \infty} \cos\!\left(\sqrt[n]{n^{a_n}}\,\pi\right) = -1.$$`,
    theoremsUsed: [
      'Definition 5.3.1 (Convergence of a sequence)',
      'Proposition 5.6.1 (Convergence iff distance to limit converges to 0)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.2 (Standard limit of n-th root of n)',
    ],
    commonMistakes: [
      'Treating the exponent $a_n$ as a constant and writing $\\lim (\\sqrt[n]{n})^{a_n} = (\\lim \\sqrt[n]{n})^{\\lim a_n}$: Theorem 6.3.1 only covers fixed integer powers, NOT variable exponents $a_n$! Squeezing $2 < a_n < 4$ reduces to fixed integer powers.',
      'Forgetting that $2 < a_n < 4$ only holds *eventually* (for $n \\geq N$), not necessarily for all $n \\in \\N$. Fortunately the Squeeze Theorem (Theorem 6.4.1) only requires the inequalities to hold for $n \\geq N$.',
      'Passing the limit inside $\\cos(\\cdot)$ without justification: using $|\\cos x - \\cos y| \\leq |x - y|$ gives a completely rigorous Chapters 5–6 proof without invoking Chapter 13 continuity.',
    ],
  },

  {
    id: 'practice-final-2-q3',
    title: 'Sequence Convergence on the Circle Metric Space',
    chapterIds: [2, 3, 4, 5],
    primaryChapter: 5,
    theme: 'sequences-general',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 2 — Exercise 3',
    difficulty: 'exam-standard',
    problem: String.raw`Consider the set $S := [0, 2\pi)$ with the distance $\dist_S : S \times S \to \R$ given by
$$\dist_S(a, b) := \inf_{k \in \Z} |a - b + 2k\pi|.$$
Prove that the sequence $x : \N \setminus \{0\} \to S$ defined by
$$x_n := 2\pi - \frac{1}{n}$$
converges to $0$ in the metric space $(S, \dist_S)$.`,
    hint: String.raw`Unpack Definition 5.3.1 for convergence in a metric space: you must show $\forall \eps > 0,\, \exists N \in \N \setminus \{0\},\, \forall n \geq N,\, \dist_S(x_n, 0) < \eps$. To bound an infimum $\inf_{k \in \Z} |x_n - 0 + 2k\pi|$ from *above*, simply plug in ONE clever integer $k \in \Z$ (namely $k = -1$)!`,
    skeleton: String.raw`We need to show (Definition 5.3.1):
$$\forall \eps > 0,\; \exists N \in \N \setminus \{0\},\; \forall n \geq N,\; \dist_S(x_n, 0) < \eps.$$

- Let $\eps > 0$.
- Choose $N := \lceil 1/\eps \rceil + 1$ (using the Archimedean property / ceiling function, Definition 4.5.2).
  - Indeed, $N \in \N \setminus \{0\}$ (and $N > 1/\eps$).
- Let $n \geq N$.
- By definition of the infimum as a lower bound (pick $k = -1 \in \Z$):
  $$\dist_S(x_n, 0) = \inf_{k \in \Z} |x_n - 0 + 2k\pi| \leq |x_n - 2\pi| = \frac{1}{n} \leq \frac{1}{N} < \eps.$$
- Conclude that $\lim_{n \to \infty} x_n = 0$ in $(S, \dist_S)$.`,
    solution: String.raw`First observe that for every $n \in \N \setminus \{0\}$, we have $0 < 2\pi - 1 \leq 2\pi - \frac{1}{n} < 2\pi$, so $x_n \in S$.

By Definition 5.3.1, to show that $(x_n)$ converges to $0$ in $(S, \dist_S)$, we need to show that for all $\eps > 0$, there exists $N \in \N \setminus \{0\}$ such that for all $n \geq N$, $\dist_S(x_n, 0) < \eps$.

Let $\eps > 0$. Using the ceiling function (Definition 4.5.2, justified by the Archimedean property, Proposition 4.5.1), choose
$$N := \left\lceil \frac{1}{\eps} \right\rceil + 1.$$
Since $1/\eps > 0$, we have $\lceil 1/\eps \rceil \geq 1$, so indeed $N \in \N \setminus \{0\}$ and $N > \frac{1}{\eps}$.

Let $n \geq N$. Because $\dist_S(x_n, 0) = \inf_{k \in \Z} |x_n - 0 + 2k\pi|$ is a lower bound for the set $\{ |x_n + 2k\pi| \mid k \in \Z \}$, evaluating at $k = -1 \in \Z$ yields
$$\begin{aligned}
\dist_S(x_n, 0) &= \inf_{k \in \Z} |x_n - 0 + 2k\pi| \\
                &\leq |x_n - 0 + 2(-1)\pi| \\
                &= \left|\left(2\pi - \frac{1}{n}\right) - 2\pi\right| \\
                &= \left|-\frac{1}{n}\right| \\
                &= \frac{1}{n} \\
                &\leq \frac{1}{N} \\
                &= \frac{1}{\lceil 1/\eps \rceil + 1} < \frac{1}{1/\eps} = \eps.
\end{aligned}$$

This concludes the proof that $(x_n)$ converges to $0$ in $(S, \dist_S)$.`,
    theoremsUsed: [
      'Definition 3.4.2 (Metric space)',
      'Definition 4.2.9 (Infimum as a lower bound)',
      'Proposition 4.5.1 (Archimedean property)',
      'Definition 4.5.2 (Ceiling function)',
      'Definition 5.3.1 (Convergence of a sequence in a metric space)',
    ],
    commonMistakes: [
      'Trying to compute the exact value of $\\inf_{k \\in \\Z} |x_n + 2k\\pi|$ for all $k \\in \\Z$: you do NOT need to prove $k = -1$ attains the infimum — any single $k \\in \\Z$ gives a valid upper bound $\\inf_{k \\in \\Z} |x_n + 2k\\pi| \\leq |x_n + 2k\\pi|$.',
      'Using the standard Euclidean distance $|x_n - 0| = 2\\pi - 1/n \\to 2\\pi \\neq 0$ instead of the metric $\\dist_S$ specified in the problem.',
      'Choosing $N := \\lceil 1/\\eps \\rceil$ instead of $\\lceil 1/\\eps \\rceil + 1$: if $1/\\eps$ is an integer, then $1/N = \\eps$, which fails the strict inequality $\\dist_S(x_n, 0) < \\eps$.',
    ],
  },

  // =========================================================================
  // NORMS & DISTANCES (Chapter 3)
  // =========================================================================
  {
    id: 'practice-final-2-q2',
    title: 'Maximum of Two Distances is a Distance',
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'past-final',
    sourceLabel: 'Practice Final 2 — Exercise 2',
    difficulty: 'foundational',
    problem: String.raw`Let $X$ be a non-empty set and let $\dist_1 : X \times X \to \R$ and $\dist_2 : X \times X \to \R$ be two distances on $X$.

Show that the function $d : X \times X \to \R$ defined by
$$d(x, y) := \max\bigl(\dist_1(x, y),\; \dist_2(x, y)\bigr)$$
is also a distance on $X$.`,
    hint: String.raw`Check all five properties of a distance in Definition 3.4.1: (1) positivity, (2) non-degeneracy, (3) symmetry, (4) triangle inequality, and (5) reflexivity. For the triangle inequality, either split into cases depending on whether $d(x, z) = \dist_1(x, z)$ or $d(x, z) = \dist_2(x, z)$, or simply note that both $\dist_1(x, z)$ and $\dist_2(x, z)$ are $\leq d(x, y) + d(y, z)$.`,
    skeleton: String.raw`We verify all five axioms of a distance (Definition 3.4.1):
1. **Positivity:** Let $x, y \in X$. Use $d(x, y) \geq \dist_1(x, y) \geq 0$.
2. **Non-degeneracy:** Let $x, y \in X$ and assume $d(x, y) = 0$. Show $0 \leq \dist_1(x, y) \leq d(x, y) = 0$, so $\dist_1(x, y) = 0$, hence $x = y$.
3. **Symmetry:** Let $x, y \in X$. Use symmetry of $\dist_1$ and $\dist_2$ inside $\max(\cdot, \cdot)$.
4. **Triangle inequality:** Let $x, y, z \in X$. Split into two cases:
   - Case 1: $d(x, z) = \dist_1(x, z)$. Apply the triangle inequality for $\dist_1$ and $\dist_1 \leq d$.
   - Case 2: $d(x, z) = \dist_2(x, z)$. Apply the triangle inequality for $\dist_2$ and $\dist_2 \leq d$.
5. **Reflexivity:** Let $x \in X$. Use $\dist_1(x, x) = 0$ and $\dist_2(x, x) = 0$ to compute $d(x, x) = \max(0, 0) = 0$.`,
    solution: String.raw`We need to show that $d : X \times X \to \R$ satisfies all five properties of a distance in Definition 3.4.1.

**1. Positivity.** We need to show that for all $x, y \in X$, $d(x, y) \geq 0$.
Let $x, y \in X$. By definition of the maximum and the positivity of $\dist_1$,
$$d(x, y) = \max\bigl(\dist_1(x, y), \dist_2(x, y)\bigr) \geq \dist_1(x, y) \geq 0.$$

**2. Non-degeneracy.** We need to show that for all $x, y \in X$, if $d(x, y) = 0$ then $x = y$.
Let $x, y \in X$ and assume $d(x, y) = 0$. By positivity of $\dist_1$ and definition of $d$,
$$0 \leq \dist_1(x, y) \leq d(x, y) = 0,$$
so $\dist_1(x, y) = 0$. By the non-degeneracy of $\dist_1$, we conclude that $x = y$.

**3. Symmetry.** We need to show that for all $x, y \in X$, $d(x, y) = d(y, x)$.
Let $x, y \in X$. Since both $\dist_1$ and $\dist_2$ are symmetric,
$$d(x, y) = \max\bigl(\dist_1(x, y), \dist_2(x, y)\bigr) = \max\bigl(\dist_1(y, x), \dist_2(y, x)\bigr) = d(y, x).$$

**4. Triangle inequality.** We need to show that for all $x, y, z \in X$, $d(x, z) \leq d(x, y) + d(y, z)$.
Let $x, y, z \in X$. Either $d(x, z) = \dist_1(x, z)$ or $d(x, z) = \dist_2(x, z)$.

- **Case 1:** $d(x, z) = \dist_1(x, z)$. Using the triangle inequality for $\dist_1$ and the fact that $\dist_1(u, v) \leq d(u, v)$ for all $u, v \in X$, we obtain
  $$d(x, z) = \dist_1(x, z) \leq \dist_1(x, y) + \dist_1(y, z) \leq d(x, y) + d(y, z).$$
- **Case 2:** $d(x, z) = \dist_2(x, z)$. Similarly, using the triangle inequality for $\dist_2$ and $\dist_2(u, v) \leq d(u, v)$, we obtain
  $$d(x, z) = \dist_2(x, z) \leq \dist_2(x, y) + \dist_2(y, z) \leq d(x, y) + d(y, z).$$

In both cases, $d(x, z) \leq d(x, y) + d(y, z)$.

**5. Reflexivity.** We need to show that for all $x \in X$, $d(x, x) = 0$.
Let $x \in X$. Since $\dist_1$ and $\dist_2$ are reflexive, $\dist_1(x, x) = 0$ and $\dist_2(x, x) = 0$. Therefore
$$d(x, x) = \max\bigl(\dist_1(x, x), \dist_2(x, x)\bigr) = \max(0, 0) = 0.$$

Having verified all five properties of Definition 3.4.1, we conclude that $d$ is a distance on $X$.`,
    theoremsUsed: [
      'Definition 3.4.1 (Distance — all 5 axioms)',
    ],
    commonMistakes: [
      'Forgetting to check reflexivity ($d(x, x) = 0$) separately from non-degeneracy ($d(x, y) = 0 \\implies x = y$): in Definition 3.4.1, these are two distinct directions.',
      'In the triangle inequality, writing $\\max(a_1 + b_1, a_2 + b_2) = \\max(a_1, a_2) + \\max(b_1, b_2)$ with equality instead of $\\leq$ (the equality is false in general!).',
      'Assuming $\\min(\\dist_1, \\dist_2)$ would work by the same argument: in fact, the minimum of two distances usually FAILS the triangle inequality.',
    ],
  },
];
