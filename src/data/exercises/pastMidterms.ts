import type { ExamMetadata, Exercise } from '../../types/content';

export const PAST_MIDTERM_EXAMS: ExamMetadata[] = [
  {
    id: 'midterm-2023',
    title: 'Midterm 2023',
    year: '2023',
    durationMinutes: 90,
    note: 'Includes all 4 exercises (Chapters 2–6). Note: Exercise 4 had a copy-paste typo in the original PDF header; the intended metric-space sequence setup is restored here.',
  },
  {
    id: 'midterm-2022',
    title: 'Midterm 2022',
    year: '2022',
    durationMinutes: 90,
    note: 'Includes all 4 exercises (Chapters 2–6).',
  },
  {
    id: 'midterm-2021',
    title: 'Midterm 2021',
    year: '2021',
    durationMinutes: 90,
    note: 'Includes all 4 exercises (Chapters 2–6).',
  },
  {
    id: 'midterm-2020',
    title: 'Midterm 2020',
    year: '2020',
    durationMinutes: 90,
    note: 'Includes Exercises 1–3 (Chapters 2–6). Exercise 4 (infinite series, Chapter 7) is excluded as out of scope for Chapters 1–6.',
  },
  {
    id: 'practice-midterm-1',
    title: 'Practice Midterm 1',
    year: 'Practice',
    durationMinutes: 90,
    note: 'Includes Exercises 1–3 (Chapters 2–6). Exercise 4 (infinite series, Chapter 7) is excluded as out of scope for Chapters 1–6.',
  },
  {
    id: 'practice-midterm-2',
    title: 'Practice Midterm 2',
    year: 'Practice',
    durationMinutes: 90,
    note: 'Includes all 4 exercises (Chapters 2–6).',
  },
];

export const pastMidtermExercises: Exercise[] = [
  // =========================================================================
  // MIDTERM 2023
  // =========================================================================
  {
    id: 'midterm-2023-q1',
    title: 'Infimum of a Countable Union of Open Intervals',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2023 — Exercise 1',
    examGroupId: 'midterm-2023',
    difficulty: 'exam-standard',
    problem: String.raw`Consider the subset $A \subset \R$ given by
$$A := \bigcup_{n=1}^{\infty} \left(\frac{1}{4n+2}, \frac{1}{4n}\right).$$
Determine $\inf A$ and prove your answer.`,
    hint: String.raw`Every interval $\left(\frac{1}{4n+2}, \frac{1}{4n}\right)$ lies strictly to the right of $0$, and as $n$ grows the intervals approach $0$. Use the alternative characterization of the infimum (Proposition 4.3.2): pick the midpoint-like element $a := \frac{1}{4n+1}$ inside the $n$-th interval for a sufficiently large $n \in \N \setminus \{0\}$.`,
    skeleton: String.raw`- **Claim:** $\inf A = 0$.
- **Strategy:** Apply the alternative characterization of the infimum (Proposition 4.3.2):
  1. Show $0$ is a lower bound for $A$: take an arbitrary $a \in A$, obtain $n \in \N \setminus \{0\}$ such that $a \in \left(\frac{1}{4n+2}, \frac{1}{4n}\right)$, and conclude $a \ge 0$.
  2. Show $\foralltext \eps > 0, \existstext a \in A, a < 0 + \eps$: take arbitrary $\eps > 0$, choose $n \in \N \setminus \{0\}$ using the ceiling function / Archimedean property, choose $a := \frac{1}{4n+1}$, verify $a \in A$, and prove $a < \eps$.`,
    solution: String.raw`We claim that $\inf A = 0$.

By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show that:
1. $0$ is a lower bound for $A$, i.e., for all $a \in A$, $a \ge 0$;
2. for all $\eps > 0$, there exists $a \in A$ such that $a < 0 + \eps$.

**Part (i): $0$ is a lower bound for $A$.**
We need to show that for all $a \in A$, $a \ge 0$. Let $a \in A$. By the definition of the union $A$, there exists $n \in \N \setminus \{0\}$ such that
$$a \in \left(\frac{1}{4n+2}, \frac{1}{4n}\right).$$
Obtain such an $n$. Since $n \ge 1$, we have $4n + 2 > 0$, and therefore
$$a > \frac{1}{4n+2} > 0,$$
so in particular $a \ge 0$. Thus $0$ is a lower bound for $A$.

**Part (ii): $\foralltext \eps > 0, \existstext a \in A, a < \eps$.**
Let $\eps > 0$. Define
$$n := \left\lceil \frac{1}{\eps} \right\rceil + 1.$$
Since $\frac{1}{\eps} > 0$, we have $\left\lceil \frac{1}{\eps} \right\rceil \ge 1$ and hence $n \in \N \setminus \{0\}$. Choose
$$a := \frac{1}{4n+1}.$$
Since $4n < 4n+1 < 4n+2$ and all three quantities are positive, we have
$$\frac{1}{4n+2} < \frac{1}{4n+1} < \frac{1}{4n},$$
so $a \in \left(\frac{1}{4n+2}, \frac{1}{4n}\right) \subset A$, which confirms $a \in A$. Moreover,
$$a = \frac{1}{4n+1} = \frac{1}{4\left(\left\lceil \frac{1}{\eps} \right\rceil + 1\right) + 1} < \frac{1}{4 \cdot \frac{1}{\eps}} = \frac{\eps}{4} < \eps.$$

Since both conditions of the alternative characterization of the infimum hold, we conclude that $\inf A = 0$.`,
    theoremsUsed: [
      'Proposition 4.3.2 (Alternative characterization of infimum)',
      'Definition 4.2.1 (Lower bound)',
      'Proposition 4.5.1 (Archimedean property)',
      'Definition 4.5.2 (Ceiling function)',
    ],
    commonMistakes: [
      String.raw`Choosing $a = \frac{1}{4n}$ or $a = \frac{1}{4n+2}$ — the intervals are *open*, so their endpoints do not belong to $A$.`,
      String.raw`Forgetting to verify that the chosen $n$ satisfies $n \ge 1$ (i.e., $n \in \N \setminus \{0\}$).`,
      String.raw`Checking only condition (ii) and forgetting to prove that $0$ is actually a lower bound for $A$.`,
    ],
  },

  {
    id: 'midterm-2023-q2',
    title: 'Distance Functions on the Graph of a Real Function',
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2023 — Exercise 2',
    examGroupId: 'midterm-2023',
    difficulty: 'exam-standard',
    problem: String.raw`For a function $f : [0, 1] \to \R$, we denote by $G_f \subset \R^2$ the graph of $f$, namely
$$G_f := \{(x, y) \in [0, 1] \times \R \mid y = f(x)\}.$$`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Prove that for every $f : [0, 1] \to \R$, the function $\delta : G_f \times G_f \to \R$ given by
$$\delta((x_1, y_1), (x_2, y_2)) := |x_1 - x_2|$$
is a distance on the set $G_f$.`,
        hint: String.raw`Check all axioms of a distance (Definition 3.4.1): positivity, non-degeneracy, reflexivity, symmetry, and the triangle inequality. For non-degeneracy, use the fact that $(x_1, y_1), (x_2, y_2) \in G_f$ means $y_1 = f(x_1)$ and $y_2 = f(x_2)$, so $x_1 = x_2$ forces $y_1 = y_2$.`,
        skeleton: String.raw`Let $f : [0, 1] \to \R$. To show $\delta$ is a distance on $G_f$, verify each axiom of Definition 3.4.1:
- **Positivity:** Let $(x_1, y_1), (x_2, y_2) \in G_f$. Show $\delta((x_1, y_1), (x_2, y_2)) \ge 0$.
- **Reflexivity:** Let $(x_1, y_1) \in G_f$. Show $\delta((x_1, y_1), (x_1, y_1)) = 0$.
- **Non-degeneracy:** Let $(x_1, y_1), (x_2, y_2) \in G_f$ and assume $\delta((x_1, y_1), (x_2, y_2)) = 0$. Deduce $x_1 = x_2$, then use $y_i = f(x_i)$ to conclude $(x_1, y_1) = (x_2, y_2)$.
- **Symmetry:** Let $(x_1, y_1), (x_2, y_2) \in G_f$. Show $\delta((x_1, y_1), (x_2, y_2)) = \delta((x_2, y_2), (x_1, y_1))$.
- **Triangle inequality:** Let $(x_1, y_1), (x_2, y_2), (x_3, y_3) \in G_f$. Use the triangle inequality for $|\cdot|$ on $\R$.`,
        solution: String.raw`Let $f : [0, 1] \to \R$. We verify the axioms of a distance (Definition 3.4.1) for $\delta : G_f \times G_f \to \R$.

- **Positivity:** Let $(x_1, y_1), (x_2, y_2) \in G_f$. Then
  $$\delta((x_1, y_1), (x_2, y_2)) = |x_1 - x_2| \ge 0.$$

- **Reflexivity:** Let $(x_1, y_1) \in G_f$. Then
  $$\delta((x_1, y_1), (x_1, y_1)) = |x_1 - x_1| = |0| = 0.$$

- **Non-degeneracy:** Let $(x_1, y_1), (x_2, y_2) \in G_f$ and assume that $\delta((x_1, y_1), (x_2, y_2)) = 0$. Then $|x_1 - x_2| = 0$. By non-degeneracy of the standard distance $|\cdot|$ on $\R$, we obtain $x_1 = x_2$. Since $(x_1, y_1), (x_2, y_2) \in G_f$, we have
  $$y_1 = f(x_1) = f(x_2) = y_2,$$
  and hence $(x_1, y_1) = (x_2, y_2)$.

- **Symmetry:** Let $(x_1, y_1), (x_2, y_2) \in G_f$. Then
  $$\delta((x_1, y_1), (x_2, y_2)) = |x_1 - x_2| = |x_2 - x_1| = \delta((x_2, y_2), (x_1, y_1)).$$

- **Triangle inequality:** Let $(x_1, y_1), (x_2, y_2), (x_3, y_3) \in G_f$. By the triangle inequality for the absolute value on $\R$,
  $$\begin{aligned}
  \delta((x_1, y_1), (x_3, y_3)) &= |x_1 - x_3| \\
  &\le |x_1 - x_2| + |x_2 - x_3| \\
  &= \delta((x_1, y_1), (x_2, y_2)) + \delta((x_2, y_2), (x_3, y_3)).
  \end{aligned}$$

Since all distance axioms hold, $\delta$ is a distance on $G_f$.`,
      },
      {
        label: 'b',
        prompt: String.raw`Give an example of a function $f : [0, 1] \to \R$ such that the function $d : G_f \times G_f \to \R$ given by
$$d((x_1, y_1), (x_2, y_2)) := |y_1 - y_2|$$
is not a distance on the set $G_f$. Prove your answer.`,
        hint: String.raw`Why did part (a) work? Because knowing $x$ uniquely determines $y = f(x)$. For $d$, knowing $y$ does *not* uniquely determine $x$ if $f$ is not injective! Pick the simplest non-injective function on $[0, 1]$ (such as a constant function) and show non-degeneracy fails.`,
        skeleton: String.raw`- **Example:** Define $f : [0, 1] \to \R$ by $f(x) := 0$ for all $x \in [0, 1]$.
- **Proof by contradiction:** Assume $d$ is a distance on $G_f$. Then $d$ satisfies non-degeneracy.
- Pick two distinct points in $G_f$ with the same $y$-coordinate, e.g., $(0, 0)$ and $(1, 0)$.
- Compute $d((0, 0), (1, 0)) = 0$ and derive the contradiction $(0, 0) = (1, 0)$.`,
        solution: String.raw`Define $f : [0, 1] \to \R$ by $f(x) := 0$ for all $x \in [0, 1]$. We claim that $d$ is not a distance on $G_f$ because it fails non-degeneracy.

We argue by contradiction. Assume that $d$ is a distance on $G_f$; in particular, $d$ is non-degenerate. Observe that $(0, 0) \in G_f$ (since $0 \in [0, 1]$ and $f(0) = 0$) and $(1, 0) \in G_f$ (since $1 \in [0, 1]$ and $f(1) = 0$). Furthermore,
$$d((0, 0), (1, 0)) = |0 - 0| = 0.$$
By non-degeneracy of $d$, it follows that $(0, 0) = (1, 0)$, which implies $0 = 1$, a contradiction. Therefore, $d$ is not a distance on $G_f$.`,
      },
    ],
    theoremsUsed: [
      'Definition 3.4.1 (Distance)',
      'Definition 3.4.2 (Metric space)',
      'Properties of the absolute value on R (Section 4.8 / Example 3.4.3)',
    ],
    commonMistakes: [
      String.raw`In part (a), forgetting to deduce $y_1 = y_2$ from $x_1 = x_2$ using $y_i = f(x_i)$ when proving non-degeneracy.`,
      String.raw`In part (b), forgetting to explicitly verify that the two chosen counterexample points actually lie in $G_f$.`,
      String.raw`In part (b), only naming a function $f$ without proving which specific distance axiom fails.`,
    ],
  },

  {
    id: 'midterm-2023-q3',
    title: 'Non-Convergence of an Alternating Sequence and an Exponential-Trigonometric Limit',
    chapterIds: [2, 5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2023 — Exercise 3',
    examGroupId: 'midterm-2023',
    difficulty: 'exam-standard',
    problem: String.raw`Answer the following two independent questions about real-valued sequences.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Let $a : \N \to \R$ be a sequence with the property that for all $n \in \N$,
$$(-1)^n a_n \ge 1.$$
Prove that the sequence $a : \N \to \R$ does not converge. *Hint: Argue by contradiction.*`,
        hint: String.raw`Assume $a_n \to q \in \R$. Pick $\eps = \frac{1}{2}$ (or any $\eps \le 1$) to get an index $N \in \N$ with $|a_n - q| < \frac{1}{2}$ for all $n \ge N$. Consider the two cases $q \ge 0$ (test an odd index $2N+1 \ge N$, where $a_{2N+1} \le -1$) and $q < 0$ (test an even index $2N \ge N$, where $a_{2N} \ge 1$).`,
        skeleton: String.raw`- **Proof by contradiction:** Assume $a : \N \to \R$ converges to some $q \in \R$.
- Write out the definition of convergence and apply it with $\eps := \frac{1}{2}$ to obtain $N \in \N$ such that $\foralltext n \ge N, |a_n - q| < \frac{1}{2}$.
- **Case 1 ($q \ge 0$):** Apply both the convergence bound and the hypothesis $(-1)^n a_n \ge 1$ at the odd index $n := 2N + 1 \ge N$ to get a contradiction.
- **Case 2 ($q < 0$):** Apply both conditions at the even index $n := 2N \ge N$ to get a contradiction.`,
        solution: String.raw`We argue by contradiction. Assume that the sequence $a : \N \to \R$ converges. Then there exists $q \in \R$ such that
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\quad\qquad |a_n - q| < \eps.
\end{aligned}$$
Obtain such a $q \in \R$. Applying the definition with $\eps := \frac{1}{2} > 0$, there exists $N \in \N$ such that for all $n \ge N$, $|a_n - q| < \frac{1}{2}$. Obtain such an $N \in \N$.

We make a case distinction: either $q \ge 0$ or $q < 0$.

- **Case 1: $q \ge 0$.** Consider the odd index $k := 2N + 1$. Since $N \in \N$, we have $k = 2N + 1 \ge N$. Therefore $|a_{2N+1} - q| < \frac{1}{2}$, which gives
  $$a_{2N+1} > q - \frac{1}{2} \ge 0 - \frac{1}{2} = -\frac{1}{2}.$$
  On the other hand, by the given condition at $n = 2N+1$,
  $$-a_{2N+1} = (-1)^{2N+1} a_{2N+1} \ge 1 \implies a_{2N+1} \le -1.$$
  Combining both inequalities yields $-1 \ge a_{2N+1} > -\frac{1}{2}$, a contradiction.

- **Case 2: $q < 0$.** Consider the even index $k := 2N$. Since $N \in \N$, we have $k = 2N \ge N$. Therefore $|a_{2N} - q| < \frac{1}{2}$, which gives
  $$a_{2N} < q + \frac{1}{2} < 0 + \frac{1}{2} = \frac{1}{2}.$$
  On the other hand, by the given condition at $n = 2N$,
  $$a_{2N} = (-1)^{2N} a_{2N} \ge 1.$$
  Combining both inequalities yields $1 \le a_{2N} < \frac{1}{2}$, a contradiction.

In both cases we reach a contradiction. Therefore, the sequence $a : \N \to \R$ does not converge.`,
      },
      {
        label: 'b',
        prompt: String.raw`Determine whether the following limit exists, and if so, determine its value.
$$\lim_{n \to \infty} \frac{2^n + \cos n}{3^n + n^3}$$`,
        hint: String.raw`Since $-1 \le \cos n \le 1 \le 2^n$ for all $n \in \N$, the numerator satisfies $0 \le 2^n + \cos n \le 2 \cdot 2^n$, while the denominator satisfies $3^n + n^3 \ge 3^n > 0$. Apply the Squeeze Theorem (Theorem 6.4.1) with $0$ and $2 \left(\frac{2}{3}\right)^n$.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $0$.
- **Bounds:** Show that for all $n \in \N$,
  $$0 \le \frac{2^n + \cos n}{3^n + n^3} \le 2 \left(\frac{2}{3}\right)^n.$$
- **Limits of the bounding sequences:** Show $\lim_{n \to \infty} 0 = 0$ (constant sequence) and $\lim_{n \to \infty} 2\left(\frac{2}{3}\right)^n = 0$ (limit laws + geometric sequence).
- **Conclusion:** Apply the Squeeze Theorem (Theorem 6.4.1).`,
        solution: String.raw`We claim that the limit exists and equals $0$.

For every $n \in \N$, we have $-1 \le \cos n \le 1$ and $2^n \ge 1$, so
$$0 \le 2^n - 1 \le 2^n + \cos n \le 2^n + 1 \le 2^n + 2^n = 2 \cdot 2^n.$$
Moreover, since $n^3 \ge 0$ and $3^n > 0$ for all $n \in \N$, we have $3^n + n^3 \ge 3^n > 0$. Therefore, for all $n \in \N$,
$$0 \le \frac{2^n + \cos n}{3^n + n^3} \le \frac{2 \cdot 2^n}{3^n} = 2 \left(\frac{2}{3}\right)^n.$$

We have
$$\lim_{n \to \infty} 0 = 0$$
by Proposition 5.4.1 (limit of a constant sequence). By the standard limit of a geometric sequence (Proposition 6.7.1, since $\left|\frac{2}{3}\right| < 1$), $\lim_{n \to \infty} \left(\frac{2}{3}\right)^n = 0$, and hence by the limit theorems (Theorem 6.3.1),
$$\lim_{n \to \infty} 2 \left(\frac{2}{3}\right)^n = 2 \cdot \lim_{n \to \infty} \left(\frac{2}{3}\right)^n = 2 \cdot 0 = 0.$$

By the Squeeze Theorem (Theorem 6.4.1), it follows that the limit exists and
$$\lim_{n \to \infty} \frac{2^n + \cos n}{3^n + n^3} = 0.$$`,
      },
    ],
    theoremsUsed: [
      'Definition 5.3.1 (Convergence of a sequence)',
      'Proposition 5.4.1 (The constant sequence)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.1 (Standard limit of geometric sequence)',
    ],
    commonMistakes: [
      String.raw`In part (a), failing to choose indices that are explicitly $\ge N$ (e.g., writing $a_{2n+1}$ without specifying $n \ge N$, or choosing $2N$ vs. $2N+1$ with the wrong parity for the case $q < 0$).`,
      String.raw`In part (a), using $\eps = 2$ or forgetting that the gap between $a_{2N} \ge 1$ and $a_{2N+1} \le -1$ is at least $2$, so any $\eps \le 1$ works (or even simpler without cases: $|a_{2N} - a_{2N+1}| \ge 2$ while $|a_{2N} - a_{2N+1}| \le |a_{2N}-q| + |q-a_{2N+1}| < 2\eps$).`,
      String.raw`In part (b), trying to split $\lim_{n \to \infty} \frac{\cos n}{3^n}$ using limit laws directly without bounding $|\cos n| \le 1$ via the Squeeze Theorem (since $\lim_{n \to \infty} \cos n$ does not exist!).`,
    ],
  },

  {
    id: 'midterm-2023-q4',
    title: 'Quantifier Statements for Sequences in Metric Spaces',
    chapterIds: [2, 3, 5],
    primaryChapter: 5,
    theme: 'divergence-quantifiers',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2023 — Exercise 4',
    examGroupId: 'midterm-2023',
    difficulty: 'exam-standard',
    problem: String.raw`Let $(X, \dist)$ be a metric space, let $a : \N \to X$ be a sequence, and let $p \in X$.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Prove that
$$\begin{aligned}
&\foralltext N \in \N, \\
&\quad \existstext n \ge N, \\
&\qquad \existstext \eps > 0, \\
&\quad\qquad \dist(a_n, p) < \eps.
\end{aligned}$$`,
        hint: String.raw`Follow the block-by-block proof template from Chapter 2! Because $\eps > 0$ comes *after* $N$ and $n$, your choice of $\eps$ is allowed to depend on $n$ (and hence on $\dist(a_n, p)$).`,
        skeleton: String.raw`- Let $N \in \N$.
- Choose $n := N$ (verify $n \ge N$).
- Choose $\eps := \dist(a_n, p) + 1$ (verify $\eps > 0$ using positivity of $\dist$).
- Conclude $\dist(a_n, p) < \eps$.`,
        solution: String.raw`Let $N \in \N$. Choose $n := N$; then clearly $n \ge N$. Next, choose
$$\eps := \dist(a_n, p) + 1.$$
By positivity of the distance $\dist$ (Definition 3.4.1), we have $\dist(a_n, p) \ge 0$, so $\eps = \dist(a_n, p) + 1 \ge 1 > 0$. Moreover,
$$\dist(a_n, p) < \dist(a_n, p) + 1 = \eps.$$
This proves the statement.`,
      },
      {
        label: 'b',
        prompt: String.raw`Now assume that the sequence $a : \N \to X$ is bounded. Prove that
$$\begin{aligned}
&\existstext M > 0, \\
&\quad \foralltext N \in \N, \\
&\qquad \existstext n \ge N, \\
&\quad\qquad \dist(a_n, p) < M.
\end{aligned}$$`,
        hint: String.raw`Because $M > 0$ is the *outermost* quantifier, $M$ cannot depend on $N$ or $n$! Unpack Definition 5.2.1 (bounded sequence): obtain a center $q \in X$ and radius $R > 0$ with $\dist(a_n, q) \le R$ for all $n \in \N$, then apply the triangle inequality to bound $\dist(a_n, p)$ uniformly.`,
        skeleton: String.raw`- Unpack boundedness of $a : \N \to X$ (Definition 5.2.1): obtain $q \in X$ and $R > 0$ such that $\foralltext n \in \N, \dist(a_n, q) \le R$.
- Choose $M := R + \dist(q, p) + 1$ (verify $M > 0$).
- Let $N \in \N$.
- Choose $n := N$ (verify $n \ge N$).
- Use the triangle inequality and symmetry of $\dist$ to conclude $\dist(a_n, p) < M$.`,
        solution: String.raw`Because the sequence $a : \N \to X$ is bounded (Definition 5.2.1), there exist $q \in X$ and $R > 0$ such that for all $n \in \N$,
$$\dist(a_n, q) \le R.$$
Obtain such a $q \in X$ and $R > 0$. Choose
$$M := R + \dist(q, p) + 1.$$
Since $R > 0$ and $\dist(q, p) \ge 0$ (by positivity of $\dist$), we have $M > 0$.

Now let $N \in \N$. Choose $n := N$; then $n \ge N$. By the triangle inequality for $\dist$,
$$\dist(a_n, p) \le \dist(a_n, q) + \dist(q, p) \le R + \dist(q, p) < R + \dist(q, p) + 1 = M.$$
This completes the proof.`,
      },
    ],
    theoremsUsed: [
      'Section 2.3 (Proving and using for-all and there-exists statements)',
      'Definition 3.4.1 (Distance — positivity and triangle inequality)',
      'Definition 5.2.1 (Bounded sequences)',
    ],
    commonMistakes: [
      String.raw`In part (b), letting $M$ depend on $N$ or $n$ — illegal because $\existstext M > 0$ comes *before* $\foralltext N \in \N$.`,
      String.raw`In part (b), assuming the boundedness center $q$ is automatically equal to $p$, rather than obtaining an arbitrary center $q \in X$ and using the triangle inequality to shift from $q$ to $p$.`,
      String.raw`Forgetting to add $+1$ (or another positive term) to get the *strict* inequality $\dist(a_n, p) < M$ from $\dist(a_n, q) \le R$.`,
    ],
  },

  // =========================================================================
  // MIDTERM 2022
  // =========================================================================
  {
    id: 'midterm-2022-q1',
    title: 'Supremum of Dyadic Rationals Strictly Less Than 1',
    chapterIds: [2, 4, 6],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2022 — Exercise 1',
    examGroupId: 'midterm-2022',
    difficulty: 'exam-standard',
    problem: String.raw`Consider the set $A \subset \R$ given by
$$A := \left\{ \frac{q}{2^k} \;\middle|\; k \in \N,\; q \in \Z,\; q < 2^k \right\}.$$
Give $\sup A$ and prove your answer.`,
    hint: String.raw`Since $q < 2^k$ and $2^k > 0$, every element $\frac{q}{2^k} \in A$ is strictly less than $1$. To get arbitrarily close to $1$, take the largest integer $q$ strictly less than $2^k$, namely $q := 2^k - 1$, giving $1 - \frac{1}{2^k}$, and use $\lim_{k \to \infty} \frac{1}{2^k} = 0$ (or Bernoulli's inequality / Archimedean property).`,
    skeleton: String.raw`- **Claim:** $\sup A = 1$.
- **Strategy:** Use the alternative characterization of the supremum (Proposition 4.3.1):
  1. Show $1$ is an upper bound for $A$: let $a \in A$, obtain $k \in \N$ and $q \in \Z$ with $q < 2^k$ and $a = \frac{q}{2^k}$, and deduce $a \le 1$.
  2. Show $\foralltext \eps > 0, \existstext a \in A, a > 1 - \eps$: let $\eps > 0$; use $\lim_{k \to \infty} \left(\frac{1}{2}\right)^k = 0$ to obtain $K \in \N$ with $\frac{1}{2^K} < \eps$; set $q := 2^K - 1$ and $a := \frac{q}{2^K}$; verify $a \in A$ and $a > 1 - \eps$.`,
    solution: String.raw`We claim that $\sup A = 1$.

By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show that:
1. $1$ is an upper bound for $A$, i.e., for all $a \in A$, $a \le 1$;
2. for all $\eps > 0$, there exists $a \in A$ such that $a > 1 - \eps$.

**Part (i): $1$ is an upper bound for $A$.**
Let $a \in A$. By definition of $A$, there exist $k \in \N$ and $q \in \Z$ such that $q < 2^k$ and $a = \frac{q}{2^k}$. Obtain such $k$ and $q$. Since $2^k > 0$, dividing both sides of $q < 2^k$ by $2^k$ gives
$$a = \frac{q}{2^k} < \frac{2^k}{2^k} = 1,$$
so in particular $a \le 1$. Hence $1$ is an upper bound for $A$.

**Part (ii): $\foralltext \eps > 0, \existstext a \in A, a > 1 - \eps$.**
Let $\eps > 0$. By the standard limit of a geometric sequence (Proposition 6.7.1, since $\left|\frac{1}{2}\right| < 1$), we know that
$$\lim_{k \to \infty} \frac{1}{2^k} = \lim_{k \to \infty} \left(\frac{1}{2}\right)^k = 0.$$
By the definition of convergence, there exists $K \in \N$ such that for all $k \ge K$, $\left|\frac{1}{2^k} - 0\right| = \frac{1}{2^k} < \eps$. Obtain such a $K \in \N$. In particular, for $k = K$, we have $\frac{1}{2^K} < \eps$.

Define $q := 2^K - 1 \in \Z$. Since $q = 2^K - 1 < 2^K$ and $K \in \N$, choosing
$$a := \frac{q}{2^K} = \frac{2^K - 1}{2^K}$$
yields an element $a \in A$. Moreover,
$$a = \frac{2^K - 1}{2^K} = 1 - \frac{1}{2^K} > 1 - \eps.$$

Since both conditions of Proposition 4.3.1 are satisfied, we conclude that $\sup A = 1$.`,
    theoremsUsed: [
      'Proposition 4.3.1 (Alternative characterization of supremum)',
      'Definition 4.2.1 (Upper bound)',
      'Definition 5.3.1 (Convergence of a sequence)',
      'Proposition 6.7.1 (Standard limit of geometric sequence)',
    ],
    commonMistakes: [
      String.raw`Forgetting to verify that the chosen $q := 2^K - 1$ belongs to $\Z$ and satisfies $q < 2^K$ (so $a \in A$).`,
      String.raw`Choosing $a = 1 - \frac{\eps}{2}$ without checking whether it can be written in the required dyadic form $\frac{q}{2^k}$.`,
    ],
  },

  {
    id: 'midterm-2022-q2',
    title: 'Improper Exponential Limit and $n$-th Root of a Shifted Sequence',
    chapterIds: [5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2022 — Exercise 2',
    examGroupId: 'midterm-2022',
    difficulty: 'exam-standard',
    problem: String.raw`Determine whether each of the following limits exists (possibly as an improper limit $\pm\infty$), and if so, determine its value.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`$$\lim_{n \to \infty} \frac{4^n + 7}{n^6 + 3^n}$$`,
        hint: String.raw`The dominant term in the numerator ($4^n$) grows faster than the dominant term in the denominator ($3^n$), so the sequence diverges to $+\infty$. Because all terms are strictly positive, use Proposition 6.6.2: it suffices to show the reciprocal converges to $0$ by dividing numerator and denominator by $4^n$.`,
        skeleton: String.raw`- **Claim:** $\lim_{n \to \infty} \frac{4^n + 7}{n^6 + 3^n} = \infty$.
- Note that $\frac{4^n + 7}{n^6 + 3^n} > 0$ for all $n \in \N$.
- By Proposition 6.6.2, it suffices to prove $\lim_{n \to \infty} \frac{n^6 + 3^n}{4^n + 7} = 0$.
- Divide numerator and denominator by $4^n$ and evaluate numerator and denominator limits separately (verifying denominator limit $\ne 0$) using standard limits and Theorem 6.3.1.`,
        solution: String.raw`We claim that the sequence diverges to $\infty$, i.e.,
$$\lim_{n \to \infty} \frac{4^n + 7}{n^6 + 3^n} = \infty.$$

First, note that for all $n \in \N$, both $4^n + 7 > 0$ and $n^6 + 3^n > 0$, so every term of the sequence is strictly positive. By Proposition 6.6.2, it suffices to show that the reciprocal sequence converges to $0$:
$$\lim_{n \to \infty} \frac{n^6 + 3^n}{4^n + 7} = 0.$$

Dividing numerator and denominator by $4^n$ (which is positive for all $n \in \N$), we write
$$\frac{n^6 + 3^n}{4^n + 7} = \frac{\frac{n^6}{4^n} + \left(\frac{3}{4}\right)^n}{1 + 7\left(\frac{1}{4}\right)^n}.$$

By the standard limit of a geometric sequence (Proposition 6.7.1, with $\left|\frac{1}{4}\right| < 1$ and $\left|\frac{3}{4}\right| < 1$),
$$\lim_{n \to \infty} \left(\frac{1}{4}\right)^n = 0 \qquad \text{and} \qquad \lim_{n \to \infty} \left(\frac{3}{4}\right)^n = 0.$$
By the standard limit "exponentials beat powers" (Proposition 6.7.7, with $a = 4 > 1$ and $p = 6 > 0$),
$$\lim_{n \to \infty} \frac{n^6}{4^n} = 0.$$

Using the limit laws for real-valued sequences (Theorem 6.3.1), the denominator converges to
$$\lim_{n \to \infty} \left(1 + 7\left(\frac{1}{4}\right)^n\right) = \lim_{n \to \infty} 1 + 7 \lim_{n \to \infty} \left(\frac{1}{4}\right)^n = 1 + 7 \cdot 0 = 1 \ne 0.$$
Since the denominator limit is non-zero, the quotient and sum limit laws (Theorem 6.3.1) yield
$$\lim_{n \to \infty} \frac{n^6 + 3^n}{4^n + 7} = \frac{\lim_{n \to \infty} \frac{n^6}{4^n} + \lim_{n \to \infty} \left(\frac{3}{4}\right)^n}{\lim_{n \to \infty} \left(1 + 7\left(\frac{1}{4}\right)^n\right)} = \frac{0 + 0}{1} = 0.$$

Therefore, by Proposition 6.6.2,
$$\lim_{n \to \infty} \frac{4^n + 7}{n^6 + 3^n} = \infty.$$`,
      },
      {
        label: 'b',
        prompt: String.raw`Let $b : \N \to \R$ be a real-valued sequence converging to $5$. Determine whether the following limit exists and if so, determine its value:
$$\lim_{n \to \infty} \sqrt[n]{n + b_n}.$$`,
        hint: String.raw`Because $b_n \to 5$, eventually $4 \le b_n \le 6$ (take $\eps = 1$). Then for $n \ge \max(N, 6)$, we have $n \le n + b_n \le n + 6 \le 2n$. Take $n$-th roots and apply the Squeeze Theorem with $\sqrt[n]{n}$ and $\sqrt[n]{2}\sqrt[n]{n}$.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $1$.
- Use $b_n \to 5$ with $\eps := 1$ to obtain $N \in \N$ such that $\foralltext n \ge N, 4 \le b_n \le 6$.
- Set $N_0 := \max(N, 6)$. For all $n \ge N_0$, prove
  $$\sqrt[n]{n} \le \sqrt[n]{n + b_n} \le \sqrt[n]{2n} = \sqrt[n]{2}\sqrt[n]{n}.$$
- Evaluate $\lim_{n \to \infty} \sqrt[n]{n} = 1$ and $\lim_{n \to \infty} \sqrt[n]{2}\sqrt[n]{n} = 1$ using standard limits and limit laws.
- Conclude by the Squeeze Theorem (Theorem 6.4.1).`,
        solution: String.raw`We claim that the limit exists and equals $1$.

Since $b : \N \to \R$ converges to $5$, applying the definition of convergence with $\eps := 1 > 0$ yields an $N \in \N$ such that for all $n \ge N$, $|b_n - 5| < 1$, which implies
$$4 \le b_n \le 6.$$
Obtain such an $N$. Set $N_0 := \max(N, 6)$. Then for every $n \ge N_0$, we have $n \ge 6 \ge 1$ and $4 \le b_n \le 6$, so
$$0 < n < n + 4 \le n + b_n \le n + 6 \le n + n = 2n.$$
Since $x \mapsto \sqrt[n]{x}$ is increasing on $[0, \infty)$ for every $n \ge 1$, it follows that for all $n \ge N_0$,
$$\sqrt[n]{n} \le \sqrt[n]{n + b_n} \le \sqrt[n]{2n} = \sqrt[n]{2}\,\sqrt[n]{n}.$$

By the standard limit of $(\sqrt[n]{n})$ (Proposition 6.7.2) and its corollary for $\sqrt[n]{c}$ with $c = 2 > 0$ (Corollary 6.7.3), we know that
$$\lim_{n \to \infty} \sqrt[n]{n} = 1 \qquad \text{and} \qquad \lim_{n \to \infty} \sqrt[n]{2} = 1.$$
By the product limit law (Theorem 6.3.1),
$$\lim_{n \to \infty} \left(\sqrt[n]{2}\,\sqrt[n]{n}\right) = \left(\lim_{n \to \infty} \sqrt[n]{2}\right)\left(\lim_{n \to \infty} \sqrt[n]{n}\right) = 1 \cdot 1 = 1.$$

Since the squeezing inequalities hold for all $n \ge N_0$, the Squeeze Theorem (Theorem 6.4.1) implies that the limit exists and
$$\lim_{n \to \infty} \sqrt[n]{n + b_n} = 1.$$`,
      },
    ],
    theoremsUsed: [
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.6.2 (Characterization of divergence to infinity via reciprocals)',
      'Proposition 6.7.1 (Standard limit of geometric sequence)',
      'Proposition 6.7.2 (Standard limit of n-th root of n)',
      'Corollary 6.7.3 (Standard limit of n-th root of a positive constant)',
      'Proposition 6.7.7 (Exponentials beat powers)',
    ],
    commonMistakes: [
      String.raw`In part (a), applying the quotient limit law directly to $\frac{4^n + 7}{n^6 + 3^n}$ after dividing by $4^n$ — illegal because the denominator limit is $0$! Instead, invert first using Proposition 6.6.2 (checking positivity!).`,
      String.raw`In part (a), forgetting to verify that all terms of $\frac{4^n + 7}{n^6 + 3^n}$ are strictly positive before applying Proposition 6.6.2.`,
      String.raw`In part (b), writing $b_n = 5$ instead of bounding $b_n$ on a tail $n \ge N$ using the definition of convergence.`,
    ],
  },

  {
    id: 'midterm-2022-q3',
    title: String.raw`Divergence to $-\infty$ and Attainment of a Maximum`,
    chapterIds: [2, 4, 6],
    primaryChapter: 6,
    theme: 'divergence-quantifiers',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2022 — Exercise 3',
    examGroupId: 'midterm-2022',
    difficulty: 'challenging',
    problem: String.raw`Let $a : \N \to \R$ be a sequence that diverges to $-\infty$.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Write down the formal definition of this limit statement.`,
        hint: String.raw`Recall Definition 6.5.1: for every real threshold $M \in \R$, the sequence eventually stays strictly below $M$.`,
        skeleton: String.raw`Write the three-quantifier block structure for $\lim_{n \to \infty} a_n = -\infty$:
- $\foralltext M \in \R,$
- $\quad \existstext N \in \N,$
- $\qquad \foralltext n \ge N,$
- $\quad\qquad a_n < M.$`,
        solution: String.raw`The formal definition of $\lim_{n \to \infty} a_n = -\infty$ (Definition 6.5.1) is:
$$\begin{aligned}
&\foralltext M \in \R, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\quad\qquad a_n < M.
\end{aligned}$$`,
      },
      {
        label: 'b',
        prompt: String.raw`Prove that the sequence $a : \N \to \R$ attains a maximum, i.e., prove that there exists an $m \in \N$ such that for all $n \in \N$, $a_n \le a_m$.

*Hint: You can use that for every $K \in \N$, the maximum $\max(\{a_0, a_1, \dots, a_K\})$ exists as it is the maximum of a finite set.*`,
        hint: String.raw`Apply part (a) with the clever threshold $M := a_0$! This produces an $N \in \N$ such that $a_n < a_0$ for all $n \ge N$. Note why $N$ must be at least $1$, and then take the maximum of the finite prefix $\{a_0, a_1, \dots, a_{N-1}\}$.`,
        skeleton: String.raw`- Apply part (a) with $M := a_0$ to obtain $N \in \N$ such that $\foralltext n \ge N, a_n < a_0$.
- Observe that $N \ge 1$ (since $N = 0$ would imply $a_0 < a_0$, impossible).
- By the hint with $K := N - 1 \in \N$, the maximum $\max(\{a_0, a_1, \dots, a_{N-1}\})$ exists, so there exists $i \in \{0, 1, \dots, N-1\}$ with $a_i = \max(\{a_0, \dots, a_{N-1}\})$.
- Choose $m := i \in \N$.
- Let $n \in \N$ and split into two cases: $n \le N - 1$ and $n \ge N$, showing $a_n \le a_m$ in both cases.`,
        solution: String.raw`By part (a), applying the definition of $\lim_{n \to \infty} a_n = -\infty$ with $M := a_0 \in \R$, there exists $N \in \N$ such that for all $n \ge N$,
$$a_n < a_0.$$
Obtain such an $N \in \N$.

Note first that $N \ge 1$: if $N = 0$, then taking $n = 0 \ge N$ would give $a_0 < a_0$, which is impossible. Therefore $N - 1 \in \N$, and by the hint, the maximum
$$\max(\{a_0, a_1, \dots, a_{N-1}\})$$
exists. By definition of the maximum of a set (Definition 4.4.1), this maximum is an element of $\{a_0, a_1, \dots, a_{N-1}\}$, so there exists $i \in \{0, 1, \dots, N-1\}$ such that
$$a_i = \max(\{a_0, a_1, \dots, a_{N-1}\}).$$
Obtain such an $i$, and choose $m := i \in \N$.

We now show that for all $n \in \N$, $a_n \le a_m$. Let $n \in \N$. We make a case distinction:
- **Case 1: $n \le N - 1$.** Then $a_n \in \{a_0, a_1, \dots, a_{N-1}\}$, so
  $$a_n \le \max(\{a_0, a_1, \dots, a_{N-1}\}) = a_m.$$
- **Case 2: $n \ge N$.** By our choice of $N$, we have $a_n < a_0$. Since $0 \in \{0, 1, \dots, N-1\}$, we also have $a_0 \le \max(\{a_0, a_1, \dots, a_{N-1}\}) = a_m$, and hence
  $$a_n < a_0 \le a_m.$$

In both cases, $a_n \le a_m$. Hence the sequence $a : \N \to \R$ attains a maximum at $m$.`,
      },
    ],
    theoremsUsed: [
      'Definition 6.5.1 (Divergence to -infinity)',
      'Definition 4.4.1 (Maximum of a set)',
      'Section 2.3 & 2.9 (Quantifier proof blocks and case distinctions)',
    ],
    commonMistakes: [
      String.raw`In part (a), writing $M < 0$ or $M > 0$ with $a_n < -M$ is logically equivalent, but writing $\foralltext M \in \R, \existstext N \in \N, \foralltext n \ge N, a_n < M$ is the exact Definition 6.5.1 from the lecture notes.`,
      String.raw`In part (b), applying part (a) with an arbitrary number like $M = 0$ instead of $M = a_0$ — if all terms of the sequence happen to be negative, $a_n < 0$ does not guarantee that the maximum lies in $\{a_0, \dots, a_{N-1}\}$ unless you also know some element is $\ge M$ (like $a_0$ itself!).`,
      String.raw`In part (b), forgetting to note why $N \ge 1$ so that $\{a_0, \dots, a_{N-1}\}$ is guaranteed to be non-empty.`,
    ],
  },

  {
    id: 'midterm-2022-q4',
    title: 'Euclidean Norm Inequality and Combining Two Distances',
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2022 — Exercise 4',
    examGroupId: 'midterm-2022',
    difficulty: 'exam-standard',
    problem: String.raw`In this exercise, you will combine two distance functions using the Euclidean norm $\|\cdot\|_2$ on $\R^2$.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Prove using the triangle inequality for the $\|\cdot\|_2$ norm on $\R^2$ that for all $\alpha, \beta, \gamma, \delta \in \R$,
$$\sqrt{(\alpha + \gamma)^2 + (\beta + \delta)^2} \le \sqrt{\alpha^2 + \beta^2} + \sqrt{\gamma^2 + \delta^2}.$$`,
        hint: String.raw`Identify the left-hand side as $\|(\alpha, \beta) + (\gamma, \delta)\|_2$ and the two terms on the right-hand side as $\|(\alpha, \beta)\|_2$ and $\|(\gamma, \delta)\|_2$.`,
        skeleton: String.raw`- Let $\alpha, \beta, \gamma, \delta \in \R$.
- Consider the vectors $u := (\alpha, \beta) \in \R^2$ and $v := (\gamma, \delta) \in \R^2$.
- Write out the chain of equalities and the triangle inequality $\|u + v\|_2 \le \|u\|_2 + \|v\|_2$.`,
        solution: String.raw`Let $\alpha, \beta, \gamma, \delta \in \R$. Consider the vectors $(\alpha, \beta), (\gamma, \delta) \in \R^2$. By the definition of the $\|\cdot\|_2$-norm on $\R^2$ and its triangle inequality (Definition 3.5.2),
$$\begin{aligned}
\sqrt{(\alpha + \gamma)^2 + (\beta + \delta)^2}
&= \|(\alpha + \gamma, \beta + \delta)\|_2 \\
&= \|(\alpha, \beta) + (\gamma, \delta)\|_2 \\
&\le \|(\alpha, \beta)\|_2 + \|(\gamma, \delta)\|_2 \\
&= \sqrt{\alpha^2 + \beta^2} + \sqrt{\gamma^2 + \delta^2}.
\end{aligned}$$`,
      },
      {
        label: 'b',
        prompt: String.raw`Let $X$ be a set and let $d_1 : X \times X \to \R$ and $d_2 : X \times X \to \R$ be two distance functions. Prove that the function $d : X \times X \to \R$ defined by
$$d(x, y) := \sqrt{d_1(x, y)^2 + d_2(x, y)^2}$$
satisfies the triangle inequality.`,
        hint: String.raw`First apply the triangle inequalities (and positivity!) of $d_1$ and $d_2$ inside the square root, then apply part (a) with $\alpha := d_1(x, y)$, $\beta := d_2(x, y)$, $\gamma := d_1(y, z)$, and $\delta := d_2(y, z)$.`,
        skeleton: String.raw`- We need to show that for all $x, y, z \in X$, $d(x, z) \le d(x, y) + d(y, z)$.
- Let $x, y, z \in X$.
- By positivity and the triangle inequality for $d_1$ and $d_2$, note $0 \le d_i(x, z) \le d_i(x, y) + d_i(y, z)$ for $i = 1, 2$, and square both sides.
- Substitute into $\sqrt{d_1(x, z)^2 + d_2(x, z)^2}$ and apply part (a) with $\alpha := d_1(x, y)$, $\beta := d_2(x, y)$, $\gamma := d_1(y, z)$, $\delta := d_2(y, z)$.`,
        solution: String.raw`We need to show that for all $x, y, z \in X$,
$$d(x, z) \le d(x, y) + d(y, z).$$
Let $x, y, z \in X$. Because $d_1$ and $d_2$ are distance functions on $X$, positivity and the triangle inequality (Definition 3.4.1) give
$$0 \le d_1(x, z) \le d_1(x, y) + d_1(y, z) \qquad \text{and} \qquad 0 \le d_2(x, z) \le d_2(x, y) + d_2(y, z).$$
Since $t \mapsto t^2$ is increasing on $[0, \infty)$ and $t \mapsto \sqrt{t}$ is increasing on $[0, \infty)$, it follows that
$$d(x, z) = \sqrt{d_1(x, z)^2 + d_2(x, z)^2} \le \sqrt{(d_1(x, y) + d_1(y, z))^2 + (d_2(x, y) + d_2(y, z))^2}.$$
Now applying part (a) with $\alpha := d_1(x, y)$, $\beta := d_2(x, y)$, $\gamma := d_1(y, z)$, and $\delta := d_2(y, z)$, we obtain
$$\begin{aligned}
d(x, z) &\le \sqrt{(d_1(x, y) + d_1(y, z))^2 + (d_2(x, y) + d_2(y, z))^2} \\
&\le \sqrt{d_1(x, y)^2 + d_2(x, y)^2} + \sqrt{d_1(y, z)^2 + d_2(y, z)^2} \\
&= d(x, y) + d(y, z).
\end{aligned}$$
Hence $d$ satisfies the triangle inequality.`,
      },
    ],
    theoremsUsed: [
      'Definition 3.4.1 (Distance — positivity and triangle inequality)',
      'Definition 3.5.2 (Norm — triangle inequality for the Euclidean norm on R^2)',
    ],
    commonMistakes: [
      String.raw`In part (b), squaring $d_i(x, z) \le d_i(x, y) + d_i(y, z)$ without noting that $d_i(x, z) \ge 0$ (positivity is what ensures squaring preserves the inequality).`,
      String.raw`In part (b), choosing $\alpha = d_1(x, y)$ and $\beta = d_1(y, z)$ instead of grouping the two $(x, y)$ distances into $(\alpha, \beta)$ and the two $(y, z)$ distances into $(\gamma, \delta)$.`,
    ],
  },

  // =========================================================================
  // MIDTERM 2021
  // =========================================================================
  {
    id: 'midterm-2021-q1',
    title: 'Convergence Definition and Supremum of an Alternating Sequence Image',
    chapterIds: [2, 4, 5],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2021 — Exercise 1',
    examGroupId: 'midterm-2021',
    difficulty: 'exam-standard',
    problem: String.raw`Let $a : \N \to \R$ be a sequence such that for all $n \in \N$, $a_n \in (0, 1] \subset \R$. Assume that the sequence $a : \N \to \R$ converges to $1$. Define the set
$$B := \{(-1)^n a_n \mid n \in \N\}.$$
Then $B$ is a non-empty and bounded subset of $\R$ (you don't need to prove this).`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Write down the formal definition of the statement that the sequence $a : \N \to \R$ converges to $1$.`,
        hint: String.raw`Use Definition 5.3.1 for a sequence in $(\R, |\cdot|)$ with limit $1$.`,
        skeleton: String.raw`- $\foralltext \eps > 0,$
- $\quad \existstext N \in \N,$
- $\qquad \foralltext n \ge N,$
- $\quad\qquad |a_n - 1| < \eps.$`,
        solution: String.raw`The formal definition of $\lim_{n \to \infty} a_n = 1$ (Definition 5.3.1) is:
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\quad\qquad |a_n - 1| < \eps.
\end{aligned}$$`,
      },
      {
        label: 'b',
        prompt: String.raw`Determine $\sup B$ and prove your statement.`,
        hint: String.raw`Even-indexed terms are $a_{2k} \in (0, 1]$ and converge to $1$, while odd-indexed terms are $-a_{2k+1} < 0$. So $\sup B = 1$. In part (ii) of the alternative characterization, given $\eps > 0$, obtain $N$ from part (a) and pick the *even* index $n = 2N \ge N$!`,
        skeleton: String.raw`- **Claim:** $\sup B = 1$.
- **Part (i) (Upper bound):** Let $b \in B$. Obtain $k \in \N$ with $b = (-1)^k a_k$. Split into $k$ even ($b = a_k \le 1$) and $k$ odd ($b = -a_k < 0 \le 1$).
- **Part (ii) ($\foralltext \eps > 0, \existstext b \in B, b > 1 - \eps$):** Let $\eps > 0$. Use part (a) to obtain $N \in \N$ such that $\foralltext n \ge N, |a_n - 1| < \eps$. Choose $b := (-1)^{2N} a_{2N} = a_{2N} \in B$ and verify $b > 1 - \eps$.`,
        solution: String.raw`We claim that $\sup B = 1$.

By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. $1$ is an upper bound for $B$;
2. for all $\eps > 0$, there exists $b \in B$ such that $b > 1 - \eps$.

**Part (i): $1$ is an upper bound for $B$.**
Let $b \in B$. By definition of $B$, there exists $k \in \N$ such that $b = (-1)^k a_k$. Obtain such a $k$. We make a case distinction on the parity of $k$:
- If $k$ is even, then since $a_k \in (0, 1]$,
  $$b = (-1)^k a_k = a_k \le 1.$$
- If $k$ is odd, then since $a_k > 0$,
  $$b = (-1)^k a_k = -a_k < 0 < 1.$$

In both cases, $b \le 1$. Thus $1$ is an upper bound for $B$.

**Part (ii): $\foralltext \eps > 0, \existstext b \in B, b > 1 - \eps$.**
Let $\eps > 0$. Since $a : \N \to \R$ converges to $1$, by part (a) there exists $N \in \N$ such that for all $n \ge N$, $|a_n - 1| < \eps$. Obtain such an $N \in \N$.

Choose $b := (-1)^{2N} a_{2N}$. Since $2N \in \N$, we have $b \in B$. Moreover, since $2N$ is even and $2N \ge N$, we have $|a_{2N} - 1| < \eps$, so
$$b = (-1)^{2N} a_{2N} = a_{2N} > 1 - \eps.$$

By Proposition 4.3.1, we conclude that $\sup B = 1$.`,
      },
    ],
    theoremsUsed: [
      'Definition 5.3.1 (Convergence of a sequence)',
      'Proposition 4.3.1 (Alternative characterization of supremum)',
      'Definition 4.2.1 (Upper bound)',
    ],
    commonMistakes: [
      String.raw`In part (b), choosing $b = (-1)^N a_N$ instead of $b = (-1)^{2N} a_{2N}$ — if $N$ is odd, then $(-1)^N a_N = -a_N < 0$, which fails $b > 1 - \eps$ for small $\eps$!`,
      String.raw`In part (b), forgetting to check that $2N \ge N$ (valid because $N \in \N$, so $N \ge 0$).`,
    ],
  },

  {
    id: 'midterm-2021-q2',
    title: String.raw`Standard Limits Involving $e$, $\frac{\sin n}{n}$, and $\sqrt[n]{n}$`,
    chapterIds: [5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2021 — Exercise 2',
    examGroupId: 'midterm-2021',
    difficulty: 'exam-standard',
    problem: String.raw`Determine whether the following limits exist and if so, determine their value.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`$$\lim_{n \to \infty} \left( \left(1 + \frac{1}{n}\right)^n \left(1 + \frac{\sin(n)}{n}\right)^2 \right)$$`,
        hint: String.raw`First prove $\lim_{n \to \infty} \frac{\sin(n)}{n} = 0$ via the Squeeze Theorem using $-\frac{1}{n} \le \frac{\sin(n)}{n} \le \frac{1}{n}$. Then combine this with the standard limit $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ using the limit laws.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $e$.
- Show $\lim_{n \to \infty} \frac{\sin(n)}{n} = 0$ using $-\frac{1}{n} \le \frac{\sin(n)}{n} \le \frac{1}{n}$ (for $n \ge 1$), $\lim_{n \to \infty} \frac{1}{n} = 0$, and the Squeeze Theorem.
- Apply limit laws to get $\lim_{n \to \infty} \left(1 + \frac{\sin(n)}{n}\right)^2 = 1$.
- Combine with $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ via the product limit law (Theorem 6.3.1).`,
        solution: String.raw`We claim that the limit exists and equals $e$.

First, we show that $\lim_{n \to \infty} \frac{\sin(n)}{n} = 0$. For all $n \ge 1$, since $-1 \le \sin(n) \le 1$ and $n > 0$, we have
$$-\frac{1}{n} \le \frac{\sin(n)}{n} \le \frac{1}{n}.$$
We know the standard limit $\lim_{n \to \infty} \frac{1}{n} = 0$ (Example 5.4.2), and by the scalar multiple limit law (Theorem 6.3.1),
$$\lim_{n \to \infty} \left(-\frac{1}{n}\right) = -\lim_{n \to \infty} \frac{1}{n} = 0.$$
Hence, by the Squeeze Theorem (Theorem 6.4.1),
$$\lim_{n \to \infty} \frac{\sin(n)}{n} = 0.$$

By the sum and product limit laws (Theorem 6.3.1) and the constant sequence limit (Proposition 5.4.1),
$$\lim_{n \to \infty} \left(1 + \frac{\sin(n)}{n}\right)^2 = \left(\lim_{n \to \infty} 1 + \lim_{n \to \infty} \frac{\sin(n)}{n}\right)^2 = (1 + 0)^2 = 1.$$
We also know the standard limit (Definition 6.7.6)
$$\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e.$$
Applying the product limit law (Theorem 6.3.1) once more, the limit exists and equals
$$\begin{aligned}
\lim_{n \to \infty} \left( \left(1 + \frac{1}{n}\right)^n \left(1 + \frac{\sin(n)}{n}\right)^2 \right)
&= \left(\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n\right) \cdot \left(\lim_{n \to \infty} \left(1 + \frac{\sin(n)}{n}\right)^2\right) \\
&= e \cdot 1 = e.
\end{aligned}$$`,
      },
      {
        label: 'b',
        prompt: String.raw`$$\lim_{n \to \infty} \frac{2n^{2 + 1/n} + 3}{3n^2 + 6}$$`,
        hint: String.raw`Notice that $n^{2 + 1/n} = n^2 \cdot n^{1/n} = n^2 \sqrt[n]{n}$. Divide numerator and denominator by $n^2$ and apply the standard limits $\lim_{n \to \infty} \sqrt[n]{n} = 1$ and $\lim_{n \to \infty} \frac{1}{n} = 0$.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $\frac{2}{3}$.
- For $n \ge 1$, rewrite $\frac{2n^{2+1/n} + 3}{3n^2 + 6} = \frac{2\sqrt[n]{n} + 3\frac{1}{n^2}}{3 + 6\frac{1}{n^2}}$.
- Prove the denominator converges to $3 \ne 0$ using $\lim_{n \to \infty} \frac{1}{n} = 0$ and Theorem 6.3.1.
- Prove the numerator converges to $2$ using $\lim_{n \to \infty} \sqrt[n]{n} = 1$, $\lim_{n \to \infty} \frac{1}{n} = 0$, and Theorem 6.3.1.
- Conclude using the quotient limit law (Theorem 6.3.1).`,
        solution: String.raw`We claim that the limit exists and equals $\frac{2}{3}$.

For all $n \ge 1$, dividing numerator and denominator by $n^2$ (and using $n^{2 + 1/n} / n^2 = n^{1/n} = \sqrt[n]{n}$) gives
$$\frac{2n^{2 + 1/n} + 3}{3n^2 + 6} = \frac{2\sqrt[n]{n} + 3 \cdot \frac{1}{n^2}}{3 + 6 \cdot \frac{1}{n^2}}.$$

Using the standard limit $\lim_{n \to \infty} \frac{1}{n} = 0$ (Example 5.4.2) and the limit laws (Theorem 6.3.1), we first verify that the denominator converges to a non-zero limit:
$$\lim_{n \to \infty} \left(3 + 6 \cdot \frac{1}{n^2}\right) = 3 + 6 \left(\lim_{n \to \infty} \frac{1}{n}\right)^2 = 3 + 6 \cdot 0^2 = 3 \ne 0.$$

Using the standard limit $\lim_{n \to \infty} \sqrt[n]{n} = 1$ (Proposition 6.7.2) together with $\lim_{n \to \infty} \frac{1}{n} = 0$ and the limit laws (Theorem 6.3.1), the numerator converges to
$$\lim_{n \to \infty} \left(2\sqrt[n]{n} + 3 \cdot \frac{1}{n^2}\right) = 2 \lim_{n \to \infty} \sqrt[n]{n} + 3 \left(\lim_{n \to \infty} \frac{1}{n}\right)^2 = 2 \cdot 1 + 3 \cdot 0^2 = 2.$$

Therefore, by the quotient limit law (Theorem 6.3.1), the limit exists and
$$\lim_{n \to \infty} \frac{2n^{2 + 1/n} + 3}{3n^2 + 6} = \frac{\lim_{n \to \infty} \left(2\sqrt[n]{n} + 3 \cdot \frac{1}{n^2}\right)}{\lim_{n \to \infty} \left(3 + 6 \cdot \frac{1}{n^2}\right)} = \frac{2}{3}.$$`,
      },
    ],
    theoremsUsed: [
      'Example 5.4.2 (Standard limit 1/n -> 0)',
      'Proposition 5.4.1 (The constant sequence)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.2 (Standard limit of n-th root of n)',
      'Definition 6.7.6 (Standard limit corresponding to the number e)',
    ],
    commonMistakes: [
      String.raw`In part (a), asserting $\lim_{n \to \infty} \frac{\sin(n)}{n} = 0$ without proving it via the Squeeze Theorem.`,
      String.raw`In part (b), forgetting to explicitly check that the limit of the denominator is non-zero ($3 \ne 0$) before invoking the quotient limit law.`,
      String.raw`In part (b), misreading $n^{2 + 1/n}$ as $n^2 + \frac{1}{n}$ or failing to recognize $n^{1/n} = \sqrt[n]{n}$.`,
    ],
  },

  {
    id: 'midterm-2021-q3',
    title: 'Monotone Convergence of a Recursively Defined Cosine Sequence',
    chapterIds: [2, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2021 — Exercise 3',
    examGroupId: 'midterm-2021',
    difficulty: 'exam-standard',
    problem: String.raw`Let a sequence $a : \N \to \R$ be defined recursively as
$$\begin{aligned}
a_0 &= 5, \\
a_{n+1} &= (\cos n)^2 a_n \qquad \text{for } n \in \N.
\end{aligned}$$
Prove that the sequence $a : \N \to \R$ converges.`,
    hint: String.raw`You are only asked to prove convergence, not to find the limit! That strongly signals the Monotone Convergence Theorem (Theorem 6.2.2): prove by induction that $a_n \ge 0$ for all $n \in \N$, then use $0 \le (\cos n)^2 \le 1$ to show $a$ is decreasing.`,
    skeleton: String.raw`- **Strategy:** Show $a : \N \to \R$ is bounded from below by $0$ and decreasing, then apply Theorem 6.2.2 (decreasing sequence bounded from below converges).
- **Step 1 (Lower bound by induction):**
  - Base case ($n = 0$): $a_0 = 5 \ge 0$.
  - Induction step: Assume $a_n \ge 0$ for some $n \in \N$; show $a_{n+1} = (\cos n)^2 a_n \ge 0$.
- **Step 2 (Decreasing):** Let $n \in \N$. Since $(\cos n)^2 \le 1$ and $a_n \ge 0$, show $a_{n+1} \le a_n$.
- **Step 3 (Conclusion):** Apply Theorem 6.2.2.`,
    solution: String.raw`We will show that the sequence $a : \N \to \R$ is bounded from below and decreasing, so that it converges by the Monotone Convergence Theorem (Theorem 6.2.2).

**Step 1: $a$ is bounded from below by $0$.**
We prove by induction on $n \in \N$ that $a_n \ge 0$ for all $n \in \N$.
- *Base case ($n = 0$):* We have $a_0 = 5 \ge 0$.
- *Induction step:* Let $n \in \N$ and assume the induction hypothesis $a_n \ge 0$. Since $(\cos n)^2 \ge 0$ and $a_n \ge 0$, we obtain
  $$a_{n+1} = (\cos n)^2 a_n \ge 0.$$

By induction, $a_n \ge 0$ for all $n \in \N$, so $a$ is bounded from below by $0$.

**Step 2: $a$ is decreasing.**
We need to show that for all $n \in \N$, $a_{n+1} \le a_n$. Let $n \in \N$. Since $-1 \le \cos n \le 1$, we have $0 \le (\cos n)^2 \le 1$. Multiplying by $a_n \ge 0$ (from Step 1) yields
$$a_{n+1} = (\cos n)^2 a_n \le 1 \cdot a_n = a_n.$$
Hence the sequence $a : \N \to \R$ is decreasing.

**Step 3: Conclusion.**
Since the real-valued sequence $a : \N \to \R$ is decreasing and bounded from below, it follows by Theorem 6.2.2 (Monotone Convergence Theorem) that $a : \N \to \R$ converges.`,
    theoremsUsed: [
      'Section 2.7 (Natural induction)',
      'Definition 6.1.1 (Decreasing sequence)',
      'Definition 6.1.3 (Sequence bounded from below)',
      'Theorem 6.2.2 (Decreasing, bounded-from-below sequence is convergent)',
    ],
    commonMistakes: [
      String.raw`Proving $a_{n+1} = (\cos n)^2 a_n \le a_n$ *before* proving $a_n \ge 0$ — multiplying $(\cos n)^2 \le 1$ by $a_n$ preserves the inequality only because $a_n \ge 0$!`,
      String.raw`Trying to compute $\lim_{n \to \infty} a_n$ directly by solving $L = (\cos n)^2 L$ (which is invalid since $(\cos n)^2$ does not converge).`,
      String.raw`Forgetting to explicitly state the final appeal to Theorem 6.2.2 after proving boundedness and monotonicity.`,
    ],
  },

  {
    id: 'midterm-2021-q4',
    title: String.raw`Testing Whether $d(x, y) = (x - y)^2$ Is a Distance on $\R$`,
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2021 — Exercise 4',
    examGroupId: 'midterm-2021',
    difficulty: 'foundational',
    problem: String.raw`Consider the function $d : \R \times \R \to \R$ defined by
$$d(x, y) = (x - y)^2.$$
Is the function $d : \R \times \R \to \R$ a distance? Either prove that $d$ is a distance or prove that $d$ is not a distance.`,
    hint: String.raw`Positivity, reflexivity, non-degeneracy, and symmetry all hold, so check the triangle inequality! Because squaring is strictly convex, doubling a step multiplies $d$ by $4$, not $2$. Test $x = 0$, $y = 1$, $z = 2$.`,
    skeleton: String.raw`- **Claim:** $d$ is *not* a distance on $\R$.
- **Proof by contradiction:** Assume $d$ is a distance on $\R$. Then $d$ satisfies the triangle inequality: $\foralltext x, y, z \in \R, d(x, z) \le d(x, y) + d(y, z)$.
- Instantiate at $x := 0$, $y := 1$, $z := 2$.
- Compute $d(0, 2) = 4$ and $d(0, 1) + d(1, 2) = 2$ to get $4 \le 2$, a contradiction.`,
    solution: String.raw`The function $d : \R \times \R \to \R$ is **not** a distance on $\R$.

We argue by contradiction. Suppose that $d$ is a distance on $\R$. Then by Definition 3.4.1, $d$ satisfies the triangle inequality: for all $x, y, z \in \R$,
$$d(x, z) \le d(x, y) + d(y, z).$$
Choosing $x := 0$, $y := 1$, and $z := 2$ in $\R$, we must have
$$4 = (0 - 2)^2 = d(0, 2) \le d(0, 1) + d(1, 2) = (0 - 1)^2 + (1 - 2)^2 = 1 + 1 = 2,$$
which is a contradiction. Therefore, $d$ is not a distance on $\R$.`,
    theoremsUsed: [
      'Definition 3.4.1 (Distance — triangle inequality)',
      'Section 2.9 (Proofs by contradiction)',
    ],
    commonMistakes: [
      String.raw`Wasting exam time checking positivity, symmetry, and non-degeneracy when disproving a distance — one counterexample to a single axiom suffices.`,
      String.raw`Testing only points like $x = 0, y = 0, z = 1$ where the triangle inequality happens to hold.`,
    ],
  },

  // =========================================================================
  // MIDTERM 2020 (Exercises 1–3 only; Exercise 4 is Ch. 7 Series)
  // =========================================================================
  {
    id: 'midterm-2020-q1',
    title: String.raw`Disproving a Piecewise-Defined Function as a Distance on $\R$`,
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2020 — Exercise 1',
    examGroupId: 'midterm-2020',
    difficulty: 'foundational',
    problem: String.raw`Consider the function $d : \R \times \R \to \R$ defined by
$$d(x, y) := \begin{cases} |x - y| & \text{if } |x - y| < 1, \\ 2 & \text{if } |x - y| \ge 1. \end{cases}$$
Prove that the function $d$ is not a distance on $\R$.`,
    hint: String.raw`The sudden upward jump from $< 1$ to $2$ at $|x - y| = 1$ breaks the triangle inequality: you can take two half-steps of length $\frac{1}{2}$ (each costing $\frac{1}{2}$) to cover a distance of $1$ (which costs $2$).`,
    skeleton: String.raw`- **Proof by contradiction:** Suppose $d$ is a distance on $\R$.
- Then $d$ satisfies the triangle inequality: $\foralltext x, y, z \in \R, d(x, z) \le d(x, y) + d(y, z)$.
- Choose $x := 0$, $y := \frac{1}{2}$, and $z := 1$.
- Evaluate $d(0, 1) = 2$ and $d(0, \frac{1}{2}) + d(\frac{1}{2}, 1) = \frac{1}{2} + \frac{1}{2} = 1$, obtaining the contradiction $2 \le 1$.`,
    solution: String.raw`We argue by contradiction. Suppose that $d$ is a distance on $\R$. Then by Definition 3.4.1, $d$ satisfies the triangle inequality; in particular, choosing $x := 0$, $y := \frac{1}{2}$, and $z := 1$ in $\R$, it must hold that
$$d(0, 1) \le d\left(0, \frac{1}{2}\right) + d\left(\frac{1}{2}, 1\right).$$
However, since $|0 - 1| = 1 \ge 1$, we have $d(0, 1) = 2$, while $\left|0 - \frac{1}{2}\right| = \frac{1}{2} < 1$ and $\left|\frac{1}{2} - 1\right| = \frac{1}{2} < 1$ give
$$d\left(0, \frac{1}{2}\right) + d\left(\frac{1}{2}, 1\right) = \frac{1}{2} + \frac{1}{2} = 1.$$
This yields $2 \le 1$, which is a contradiction. Therefore, $d$ is not a distance on $\R$.`,
    theoremsUsed: [
      'Definition 3.4.1 (Distance — triangle inequality)',
      'Section 2.9 (Proofs by contradiction)',
    ],
    commonMistakes: [
      String.raw`Confusing this piecewise jump (which jumps *up* to $2$, breaking the triangle inequality) with the truncated metric $\min(|x-y|, 1)$ (which caps at $1$ and *is* a distance).`,
      String.raw`Choosing $x = 0, y = 1, z = 2$, where $d(0, 2) = 2 \le 2 + 2 = 4$ gives no contradiction.`,
    ],
  },

  {
    id: 'midterm-2020-q2',
    title: 'Infimum of the Rationals in an Open Interval',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2020 — Exercise 2',
    examGroupId: 'midterm-2020',
    difficulty: 'foundational',
    problem: String.raw`Let $A := (2, 4) \cap \Q$. Prove that $\inf A = 2$.`,
    hint: String.raw`Use the alternative characterization of the infimum (Proposition 4.3.2) together with the density of $\Q$ in $\R$ (Proposition 4.5.3). Be careful when $\eps$ is large: pick your rational in $(2, \min(4, 2 + \eps))$ so that it is guaranteed to lie in $(2, 4)$ as well as being $< 2 + \eps$!`,
    skeleton: String.raw`- **Strategy:** Apply the alternative characterization of the infimum (Proposition 4.3.2).
- **Part (i) (Lower bound):** Let $a \in A = (2, 4) \cap \Q$. Deduce $2 < a$, hence $a \ge 2$.
- **Part (ii) ($\foralltext \eps > 0, \existstext a \in A, a < 2 + \eps$):** Let $\eps > 0$. Note $2 < \min(4, 2 + \eps)$. Apply the density of $\Q$ (Proposition 4.5.3) to obtain $a \in (2, \min(4, 2 + \eps)) \cap \Q$. Verify $a \in A$ and $a < 2 + \eps$.`,
    solution: String.raw`We will show that $2$ satisfies the alternative characterization of the infimum (Proposition 4.3.2) for $A = (2, 4) \cap \Q$.

**Part (i): $2$ is a lower bound for $A$.**
We need to show that for all $a \in A$, $a \ge 2$. Let $a \in A = (2, 4) \cap \Q$. Then in particular $a \in (2, 4)$, so $2 < a$, and hence $a \ge 2$. Thus $2$ is a lower bound for $A$.

**Part (ii): $\foralltext \eps > 0, \existstext a \in A, a < 2 + \eps$.**
Let $\eps > 0$. Since $2 < 4$ and $2 < 2 + \eps$, we have
$$2 < \min(4, 2 + \eps).$$
By the density of $\Q$ in $\R$ (Proposition 4.5.3), there exists a rational number $a \in \Q$ such that
$$2 < a < \min(4, 2 + \eps).$$
Choose such an $a$. Since $2 < a < \min(4, 2 + \eps) \le 4$ and $a \in \Q$, we have $a \in (2, 4) \cap \Q = A$. Moreover,
$$a < \min(4, 2 + \eps) \le 2 + \eps.$$

Since both conditions of Proposition 4.3.2 hold, we conclude that $\inf A = 2$.`,
    theoremsUsed: [
      'Proposition 4.3.2 (Alternative characterization of infimum)',
      'Definition 4.2.1 (Lower bound)',
      'Proposition 4.5.3 (Density of Q in R)',
    ],
    commonMistakes: [
      String.raw`Choosing $a \in (2, 2 + \eps) \cap \Q$ without taking $\min(4, 2 + \eps)$ — if $\eps = 10$, a rational in $(2, 12)$ might be $7 \notin (2, 4) \cap \Q$!`,
      String.raw`Picking an irrational number like $2 + \frac{\eps}{2}$ (which is not guaranteed to be in $\Q$ when $\eps$ is irrational).`,
    ],
  },

  {
    id: 'midterm-2020-q3',
    title: 'Exponential-over-Power Limit and Variable-Exponent Squeeze Limit',
    chapterIds: [5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'past-midterm',
    sourceLabel: 'Midterm 2020 — Exercise 3',
    examGroupId: 'midterm-2020',
    difficulty: 'exam-standard',
    problem: String.raw`Solve the following two limit problems. As always, prove the statements you make.`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Determine whether the following limit exists, and if so, determine its value:
$$\lim_{n \to \infty} \frac{2^n + n^{300}}{3^n + n^2}.$$`,
        hint: String.raw`The fastest-growing term overall is $3^n$. Divide numerator and denominator by $3^n$, then apply the geometric limit $\left(\frac{2}{3}\right)^n \to 0$ and "exponentials beat powers" $\frac{n^{300}}{3^n} \to 0$, $\frac{n^2}{3^n} \to 0$.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $0$.
- Divide numerator and denominator by $3^n$: $\frac{2^n + n^{300}}{3^n + n^2} = \frac{(2/3)^n + n^{300}/3^n}{1 + n^2/3^n}$.
- Show the denominator converges to $1 \ne 0$ using $\lim_{n \to \infty} \frac{n^2}{3^n} = 0$ and Theorem 6.3.1.
- Show the numerator converges to $0$ using $\lim_{n \to \infty} \left(\frac{2}{3}\right)^n = 0$ and $\lim_{n \to \infty} \frac{n^{300}}{3^n} = 0$.
- Apply the quotient limit law (Theorem 6.3.1).`,
        solution: String.raw`We claim that the limit exists and equals $0$.

For all $n \in \N$, dividing numerator and denominator by $3^n > 0$ gives
$$\frac{2^n + n^{300}}{3^n + n^2} = \frac{\left(\frac{2}{3}\right)^n + \frac{n^{300}}{3^n}}{1 + \frac{n^2}{3^n}}.$$

By the standard limit "exponentials beat powers" (Proposition 6.7.7, with $a = 3 > 1$ and $p = 2 > 0$, resp. $p = 300 > 0$), we have
$$\lim_{n \to \infty} \frac{n^2}{3^n} = 0 \qquad \text{and} \qquad \lim_{n \to \infty} \frac{n^{300}}{3^n} = 0.$$
By the standard limit of a geometric sequence (Proposition 6.7.1, since $\left|\frac{2}{3}\right| < 1$), we also have
$$\lim_{n \to \infty} \left(\frac{2}{3}\right)^n = 0.$$

By the sum limit law (Theorem 6.3.1) and the constant sequence limit (Proposition 5.4.1), the denominator converges to
$$\lim_{n \to \infty} \left(1 + \frac{n^2}{3^n}\right) = \lim_{n \to \infty} 1 + \lim_{n \to \infty} \frac{n^2}{3^n} = 1 + 0 = 1 \ne 0.$$
Since the denominator limit is non-zero, applying the quotient and sum limit laws (Theorem 6.3.1) yields
$$\lim_{n \to \infty} \frac{2^n + n^{300}}{3^n + n^2} = \frac{\lim_{n \to \infty} \left(\frac{2}{3}\right)^n + \lim_{n \to \infty} \frac{n^{300}}{3^n}}{\lim_{n \to \infty} \left(1 + \frac{n^2}{3^n}\right)} = \frac{0 + 0}{1} = 0.$$`,
      },
      {
        label: 'b',
        prompt: String.raw`Let $a : \N \to [1, 2]$ be a real-valued sequence bounded from above by $2$ and bounded from below by $1$. Prove that the following limit exists and determine its value:
$$\lim_{n \to \infty} \left(1 + \frac{1}{\sqrt{n}}\right)^{a_n}.$$`,
        hint: String.raw`Note that $a_n$ need not converge! Since the base $1 + \frac{1}{\sqrt{n}}$ is strictly greater than $1$ for all $n \ge 1$ and $1 \le a_n \le 2$, sandwich $\left(1 + \frac{1}{\sqrt{n}}\right)^{a_n}$ between $\left(1 + \frac{1}{\sqrt{n}}\right)^1$ and $\left(1 + \frac{1}{\sqrt{n}}\right)^2$ and apply the Squeeze Theorem.`,
        skeleton: String.raw`- **Claim:** The limit exists and equals $1$.
- For all $n \in \N \setminus \{0\}$, note $1 + \frac{1}{\sqrt{n}} > 1$ and $1 \le a_n \le 2$, so
  $$\left(1 + \frac{1}{\sqrt{n}}\right)^1 \le \left(1 + \frac{1}{\sqrt{n}}\right)^{a_n} \le \left(1 + \frac{1}{\sqrt{n}}\right)^2.$$
- Show $\lim_{n \to \infty} \frac{1}{\sqrt{n}} = 0$ (e.g., directly or via standard limit).
- Use limit laws (Theorem 6.3.1) to prove both bounding sequences converge to $1$.
- Conclude by the Squeeze Theorem (Theorem 6.4.1).`,
        solution: String.raw`We claim that the limit exists and equals $1$.

For every $n \in \N \setminus \{0\}$, we have $1 + \frac{1}{\sqrt{n}} > 1$. Because the exponential map $t \mapsto \left(1 + \frac{1}{\sqrt{n}}\right)^t$ is strictly increasing on $\R$ when the base exceeds $1$, and by assumption $1 \le a_n \le 2$ for all $n \in \N$, it follows that for all $n \in \N \setminus \{0\}$,
$$\left(1 + \frac{1}{\sqrt{n}}\right)^1 \le \left(1 + \frac{1}{\sqrt{n}}\right)^{a_n} \le \left(1 + \frac{1}{\sqrt{n}}\right)^2.$$

We know that $\lim_{n \to \infty} \frac{1}{\sqrt{n}} = 0$ (standard limit; indeed, for any $\eps > 0$, choosing $N := \lceil 1/\eps^2 \rceil + 1$ gives $\frac{1}{\sqrt{n}} < \eps$ for all $n \ge N$). By the constant sequence limit (Proposition 5.4.1) and the sum and product limit laws (Theorem 6.3.1),
$$\lim_{n \to \infty} \left(1 + \frac{1}{\sqrt{n}}\right) = \lim_{n \to \infty} 1 + \lim_{n \to \infty} \frac{1}{\sqrt{n}} = 1 + 0 = 1,$$
and similarly
$$\lim_{n \to \infty} \left(1 + \frac{1}{\sqrt{n}}\right)^2 = \left(\lim_{n \to \infty} \left(1 + \frac{1}{\sqrt{n}}\right)\right)^2 = 1^2 = 1.$$

By the Squeeze Theorem (Theorem 6.4.1), the limit exists and
$$\lim_{n \to \infty} \left(1 + \frac{1}{\sqrt{n}}\right)^{a_n} = 1.$$`,
      },
    ],
    theoremsUsed: [
      'Proposition 5.4.1 (The constant sequence)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.1 (Standard limit of geometric sequence)',
      'Proposition 6.7.7 (Exponentials beat powers)',
    ],
    commonMistakes: [
      String.raw`In part (a), thinking $n^{300}$ grows faster than $3^n$ because $300$ is large — *any* exponential $a^n$ ($a > 1$) beats *any* power $n^p$ ($p > 0$).`,
      String.raw`In part (b), assuming $\lim_{n \to \infty} a_n$ exists! The sequence $a_n$ is only assumed bounded in $[1, 2]$ (for example, $a_n = \frac{3 + (-1)^n}{2}$ does not converge).`,
      String.raw`In part (b), forgetting to note why $1 \le a_n \le 2$ preserves the inequality when placed in the exponent (namely, because the base $1 + \frac{1}{\sqrt{n}} > 1$).`,
    ],
  },

  // =========================================================================
  // PRACTICE MIDTERM 1 (Exercises 1–3 only; Exercise 4 is Ch. 7 Series)
  // =========================================================================
  {
    id: 'practice-midterm-1-q1',
    title: 'Distance from Any Real Number to the Rationals',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 1 — Exercise 1',
    examGroupId: 'practice-midterm-1',
    difficulty: 'exam-standard',
    problem: String.raw`Show that for every $x \in \R$,
$$\inf \{|q - x| \mid q \in \Q\} = 0.$$`,
    hint: String.raw`Start with "Let $x \in \R$." Then apply the alternative characterization of the infimum (Proposition 4.3.2) to the set $S_x := \{|q - x| \mid q \in \Q\}$, using the density of $\Q$ in $\R$ (Proposition 4.5.3) on the interval $(x - \eps, x + \eps)$.`,
    skeleton: String.raw`- Let $x \in \R$, and set $S := \{|q - x| \mid q \in \Q\}$.
- **Strategy:** Show $0$ satisfies the alternative characterization of the infimum (Proposition 4.3.2) for $S$.
- **Part (i) (Lower bound):** Let $c \in S$. Obtain $q_0 \in \Q$ with $c = |q_0 - x|$ and conclude $c \ge 0$.
- **Part (ii) ($\foralltext \eps > 0, \existstext c \in S, c < 0 + \eps$):** Let $\eps > 0$. By Proposition 4.5.3 (density of $\Q$), obtain $q \in \Q \cap (x - \eps, x + \eps)$. Choose $c := |q - x| \in S$ and verify $c < \eps$.`,
    solution: String.raw`Let $x \in \R$, and denote $S := \{|q - x| \mid q \in \Q\}$. We need to show that $\inf S = 0$. By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $0$ is a lower bound for $S$;
2. for all $\eps > 0$, there exists $c \in S$ such that $c < 0 + \eps$.

**Part (i): $0$ is a lower bound for $S$.**
We need to show that for all $c \in S$, $c \ge 0$. Let $c \in S$. Then there exists $q_0 \in \Q$ such that $c = |q_0 - x|$. Obtain such a $q_0$. By positivity of the absolute value,
$$c = |q_0 - x| \ge 0.$$
Thus $0$ is a lower bound for $S$.

**Part (ii): $\foralltext \eps > 0, \existstext c \in S, c < \eps$.**
Let $\eps > 0$. Since $x - \eps < x + \eps$, by the density of $\Q$ in $\R$ (Proposition 4.5.3), there exists $q \in \Q$ such that
$$x - \eps < q < x + \eps.$$
Obtain such a $q \in \Q$, and choose $c := |q - x|$. Then $c \in S$, and since $-\eps < q - x < \eps$, we have
$$c = |q - x| < \eps = 0 + \eps.$$

By Proposition 4.3.2, we conclude that $\inf \{|q - x| \mid q \in \Q\} = 0$.`,
    theoremsUsed: [
      'Proposition 4.3.2 (Alternative characterization of infimum)',
      'Definition 4.2.1 (Lower bound)',
      'Proposition 4.5.3 (Density of Q in R)',
    ],
    commonMistakes: [
      String.raw`Forgetting to open the proof with "Let $x \in \R$" to handle the outermost universal quantifier "for every $x \in \R$".`,
      String.raw`Writing "choose $q = x$" — $x$ need not be rational!`,
      String.raw`Confusing elements of $S$ (which are distances $c = |q - x|$) with elements $q \in \Q$ when stating the alternative characterization.`,
    ],
  },

  {
    id: 'practice-midterm-1-q2',
    title: 'Triangle Inequality for the Truncated Metric',
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 1 — Exercise 2',
    examGroupId: 'practice-midterm-1',
    difficulty: 'exam-standard',
    problem: String.raw`Let $(X, \dist)$ be a metric space and consider the function $d : X \times X \to \R$ given by
$$d(x, y) := \min(\dist(x, y), 1).$$
Show that the function $d$ satisfies the triangle inequality.`,
    hint: String.raw`Split into cases depending on whether either $\dist(x, y) \ge 1$ or $\dist(y, z) \ge 1$. When that happens, $d(x, y) + d(y, z) \ge 1 \ge d(x, z)$ immediately! In the remaining case where both $\dist(x, y) < 1$ and $\dist(y, z) < 1$, you have $d(x, y) = \dist(x, y)$ and $d(y, z) = \dist(y, z)$, so $d(x, z) \le \dist(x, z) \le \dist(x, y) + \dist(y, z)$.`,
    skeleton: String.raw`- We need to show that for all $x, y, z \in X$, $d(x, z) \le d(x, y) + d(y, z)$.
- Let $x, y, z \in X$. Note that $d(u, v) = \min(\dist(u, v), 1) \ge 0$ and $d(u, v) \le 1$ for all $u, v \in X$.
- **Case 1:** Either $\dist(x, y) \ge 1$ or $\dist(y, z) \ge 1$. Show $d(x, y) + d(y, z) \ge 1 \ge d(x, z)$.
- **Case 2:** Both $\dist(x, y) < 1$ and $\dist(y, z) < 1$. Then $d(x, y) = \dist(x, y)$ and $d(y, z) = \dist(y, z)$; use $d(x, z) \le \dist(x, z)$ and the triangle inequality for $\dist$.`,
    solution: String.raw`We need to show that for all $x, y, z \in X$,
$$d(x, z) \le d(x, y) + d(y, z).$$
Let $x, y, z \in X$. Observe first that since $\dist$ is a distance on $X$, we have $\dist(u, v) \ge 0$ for all $u, v \in X$, so $0 \le d(u, v) \le 1$ and $d(u, v) \le \dist(u, v)$ for all $u, v \in X$.

We make a case distinction: either at least one of $\dist(x, y), \dist(y, z)$ is $\ge 1$, or both are $< 1$.

- **Case 1: $\dist(x, y) \ge 1$ or $\dist(y, z) \ge 1$.**
  If $\dist(x, y) \ge 1$, then $d(x, y) = 1$, and since $d(y, z) \ge 0$, we obtain
  $$d(x, z) \le 1 = d(x, y) \le d(x, y) + d(y, z).$$
  Similarly, if $\dist(y, z) \ge 1$, then $d(y, z) = 1$, and since $d(x, y) \ge 0$, we obtain
  $$d(x, z) \le 1 = d(y, z) \le d(x, y) + d(y, z).$$

- **Case 2: $\dist(x, y) < 1$ and $\dist(y, z) < 1$.**
  In this case, $d(x, y) = \dist(x, y)$ and $d(y, z) = \dist(y, z)$. Using $d(x, z) = \min(\dist(x, z), 1) \le \dist(x, z)$ and the triangle inequality for $\dist$ (Definition 3.4.1), we get
  $$d(x, z) \le \dist(x, z) \le \dist(x, y) + \dist(y, z) = d(x, y) + d(y, z).$$

In all cases, $d(x, z) \le d(x, y) + d(y, z)$, so $d$ satisfies the triangle inequality.`,
    theoremsUsed: [
      'Definition 3.4.1 (Distance — positivity and triangle inequality)',
      'Section 2.9 (Case distinctions)',
    ],
    commonMistakes: [
      String.raw`Forgetting to use $d(y, z) \ge 0$ (from positivity of $\dist$) when concluding $1 + d(y, z) \ge 1$.`,
      String.raw`Writing $d(x, z) < 1$ instead of $d(x, z) \le 1$ (since $d(x, z)$ can equal $1$).`,
      String.raw`Unnecessarily splitting into 8 cases without noticing that $d(x, z) \le \dist(x, z)$ handles both $\dist(x, z) \le 1$ and $\dist(x, z) > 1$ simultaneously in Case 2.`,
    ],
  },

  {
    id: 'practice-midterm-1-q3',
    title: String.raw`Limit of $\sqrt[n]{c_n n}$ for a Convergent Sequence $c_n \to 3$`,
    chapterIds: [5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 1 — Exercise 3',
    examGroupId: 'practice-midterm-1',
    difficulty: 'exam-standard',
    problem: String.raw`Let $c : \N \to \R$ be a real-valued sequence converging to $3$. Prove that the limit
$$\lim_{n \to \infty} \sqrt[n]{c_n n}$$
exists and determine its value.`,
    hint: String.raw`Rewrite $\sqrt[n]{c_n n} = \sqrt[n]{c_n} \cdot \sqrt[n]{n}$ (valid once $c_n > 0$ on a tail). Because $c_n \to 3$, choose $\eps = 2$ (or $\eps = 1$) to get $1 \le c_n \le 5$ for $n \ge N_1$, then squeeze $\sqrt[n]{c_n}$ between $1$ and $\sqrt[n]{5}$ (or $\sqrt[n]{n}$ for $n \ge \max(N_1, 5)$).`,
    skeleton: String.raw`- **Claim:** The limit exists and equals $1$.
- **Step 1:** Use $c_n \to 3$ with $\eps := 2$ to obtain $N_1 \in \N$ such that $\foralltext n \ge N_1, 1 \le c_n \le 5$.
- **Step 2:** Set $N := \max(N_1, 5)$. For all $n \ge N$, show $1 = \sqrt[n]{1} \le \sqrt[n]{c_n} \le \sqrt[n]{n}$ (or $\le \sqrt[n]{5}$).
- **Step 3:** Use $\lim_{n \to \infty} 1 = 1$, $\lim_{n \to \infty} \sqrt[n]{n} = 1$, and the Squeeze Theorem (Theorem 6.4.1) to prove $\lim_{n \to \infty} \sqrt[n]{c_n} = 1$.
- **Step 4:** Use the product limit law (Theorem 6.3.1) on $\sqrt[n]{c_n n} = \sqrt[n]{c_n}\sqrt[n]{n}$ (for $n \ge N$) to conclude $\lim_{n \to \infty} \sqrt[n]{c_n n} = 1$.`,
    solution: String.raw`We claim that the limit exists and equals $1$.

Because $c : \N \to \R$ converges to $3$, applying the definition of convergence (Definition 5.3.1) with $\eps := 2 > 0$ gives an $N_1 \in \N$ such that for all $n \ge N_1$, $|c_n - 3| < 2$, and hence
$$1 < c_n < 5.$$
Obtain such an $N_1 \in \N$. Set $N := \max(N_1, 5)$.

We first show that $\lim_{n \to \infty} \sqrt[n]{c_n} = 1$ (for $n \ge N$, where $c_n > 0$ so $\sqrt[n]{c_n}$ is well-defined). For every $n \ge N$, we have $n \ge N_1$ and $n \ge 5$, so
$$1 \le c_n \le 5 \le n.$$
Since $x \mapsto \sqrt[n]{x}$ is increasing on $[0, \infty)$ for $n \ge 1$, taking $n$-th roots yields
$$1 = \sqrt[n]{1} \le \sqrt[n]{c_n} \le \sqrt[n]{n} \qquad \text{for all } n \ge N.$$
We know that $\lim_{n \to \infty} 1 = 1$ (Proposition 5.4.1, constant sequence) and $\lim_{n \to \infty} \sqrt[n]{n} = 1$ (Proposition 6.7.2, standard limit). By the Squeeze Theorem (Theorem 6.4.1), it follows that
$$\lim_{n \to \infty} \sqrt[n]{c_n} = 1.$$

Finally, for all $n \ge N$, we have $c_n > 0$ and $n > 0$, so $\sqrt[n]{c_n n} = \sqrt[n]{c_n}\,\sqrt[n]{n}$. Since both $\lim_{n \to \infty} \sqrt[n]{c_n} = 1$ and $\lim_{n \to \infty} \sqrt[n]{n} = 1$ exist, the product limit law (Theorem 6.3.1) and the fact that eventually equal sequences have the same limit (Proposition 5.6.4) yield
$$\lim_{n \to \infty} \sqrt[n]{c_n n} = \left(\lim_{n \to \infty} \sqrt[n]{c_n}\right)\left(\lim_{n \to \infty} \sqrt[n]{n}\right) = 1 \cdot 1 = 1.$$`,
    theoremsUsed: [
      'Definition 5.3.1 (Convergence of a sequence)',
      'Proposition 5.4.1 (The constant sequence)',
      'Proposition 5.6.4 (Eventually equal sequences have the same limit)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Theorem 6.4.1 (Squeeze theorem)',
      'Proposition 6.7.2 (Standard limit of n-th root of n)',
    ],
    commonMistakes: [
      String.raw`Assuming $c_n > 0$ for *all* $n \in \N$ — the hypothesis only says $c_n \to 3$, so $c_0, c_1, \dots$ could be negative! You must work on a tail $n \ge N_1$ where $c_n > 0$.`,
      String.raw`Replacing $c_n$ by its limit $3$ inside $\sqrt[n]{c_n n}$ without using the Squeeze Theorem.`,
    ],
  },

  // =========================================================================
  // PRACTICE MIDTERM 2
  // =========================================================================
  {
    id: 'practice-midterm-2-q1',
    title: 'Supremum of $x + y$ Over the Open Unit Disk',
    chapterIds: [2, 4],
    primaryChapter: 4,
    theme: 'sup-inf',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 2 — Exercise 1',
    examGroupId: 'practice-midterm-2',
    difficulty: 'challenging',
    problem: String.raw`Consider the subset $A$ of $\R^2$ defined by
$$A := \{(x, y) \in \R^2 \mid x^2 + y^2 < 1\}$$
and the set
$$B := \{x + y \mid (x, y) \in A\}.$$`,
    subparts: [
      {
        label: 'a',
        prompt: String.raw`Show that $B$ is non-empty and bounded from above.`,
        hint: String.raw`For non-empty, check $(0, 0) \in A \implies 0 \in B$. For bounded from above, either use $(x - y)^2 \ge 0$ to get $(x + y)^2 \le 2(x^2 + y^2) < 2$ (which immediately gives the sharp upper bound $\sqrt{2}$ for part (b)!), or use $|x| < 1$ and $|y| < 1$ to get the quick upper bound $2$.`,
        skeleton: String.raw`- **Non-empty:** Observe $(0, 0) \in A$ (since $0^2 + 0^2 = 0 < 1$), so $0 = 0 + 0 \in B$.
- **Bounded from above (by $\sqrt{2}$):** Let $b \in B$. Obtain $(x, y) \in A$ with $b = x + y$ and $x^2 + y^2 < 1$.
- Expand $(x - y)^2 \ge 0$ to deduce $2xy \le x^2 + y^2$, hence $b^2 = (x + y)^2 \le 2x^2 + 2y^2 < 2$.
- Conclude $b \le |b| < \sqrt{2}$, so $\sqrt{2}$ is an upper bound for $B$.`,
        solution: String.raw`**Non-empty:** Since $0^2 + 0^2 = 0 < 1$, we have $(0, 0) \in A$, and therefore $0 = 0 + 0 \in B$. Hence $B$ is non-empty.

**Bounded from above:** We will show that $\sqrt{2}$ is an upper bound for $B$, i.e., for all $b \in B$, $b \le \sqrt{2}$. Let $b \in B$. By definition of $B$, there exists $(x, y) \in A$ such that $b = x + y$. Obtain such $(x, y) \in A$; then $x^2 + y^2 < 1$.

Because $(x - y)^2 \ge 0$, we have $2xy \le x^2 + y^2$, and therefore
$$b^2 = (x + y)^2 = x^2 + 2xy + y^2 \le 2x^2 + 2y^2 = 2(x^2 + y^2) < 2.$$
Taking square roots yields
$$b \le |b| = \sqrt{b^2} < \sqrt{2}.$$
In particular, $b \le \sqrt{2}$ for all $b \in B$, so $B$ is bounded from above (by $\sqrt{2}$).`,
      },
      {
        label: 'b',
        prompt: String.raw`Determine $\sup B$ and prove that it equals the number you claim it to be.`,
        hint: String.raw`The sharp upper bound from part (a) is $\sqrt{2}$, achieved in the limit at $(x, y) = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ on the boundary circle. Given $\eps > 0$, pull slightly inward along the diagonal: set $\delta := \min\left(\frac{\eps}{3}, \frac{1}{2}\right)$ and $(x, y) := \left(\frac{1}{\sqrt{2}} - \delta, \frac{1}{\sqrt{2}} - \delta\right)$. Verify $0 < \frac{1}{\sqrt{2}} - \delta < \frac{1}{\sqrt{2}}$ so $x^2 + y^2 < 1$, and $x + y = \sqrt{2} - 2\delta > \sqrt{2} - \eps$.`,
        skeleton: String.raw`- **Claim:** $\sup B = \sqrt{2}$.
- **Part (i):** Already proved in part (a) that $\sqrt{2}$ is an upper bound for $B$.
- **Part (ii) ($\foralltext \eps > 0, \existstext b \in B, b > \sqrt{2} - \eps$):**
  - Let $\eps > 0$.
  - Set $\delta := \min\left(\frac{\eps}{3}, \frac{1}{2}\right)$ and note $0 < \delta \le \frac{1}{2} < \frac{1}{\sqrt{2}}$.
  - Define $(x, y) := \left(\frac{1}{\sqrt{2}} - \delta, \frac{1}{\sqrt{2}} - \delta\right)$ and verify $x^2 + y^2 < 1$, so $(x, y) \in A$.
  - Choose $b := x + y \in B$ and verify $b = \sqrt{2} - 2\delta \ge \sqrt{2} - \frac{2}{3}\eps > \sqrt{2} - \eps$.`,
        solution: String.raw`We claim that $\sup B = \sqrt{2}$.

By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. $\sqrt{2}$ is an upper bound for $B$;
2. for all $\eps > 0$, there exists $b \in B$ such that $b > \sqrt{2} - \eps$.

**Part (i):** We already proved in part (a) that $\sqrt{2}$ is an upper bound for $B$.

**Part (ii): $\foralltext \eps > 0, \existstext b \in B, b > \sqrt{2} - \eps$.**
Let $\eps > 0$. Define
$$\delta := \min\left(\frac{\eps}{3}, \frac{1}{2}\right).$$
Notice that $0 < \delta \le \frac{1}{2} < \frac{1}{\sqrt{2}}$ (since $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < \frac{1}{2} = \left(\frac{1}{\sqrt{2}}\right)^2$). Define the point
$$(x, y) := \left(\frac{1}{\sqrt{2}} - \delta, \frac{1}{\sqrt{2}} - \delta\right) \in \R^2.$$
Because $0 < \frac{1}{\sqrt{2}} - \delta < \frac{1}{\sqrt{2}}$, squaring gives $\left(\frac{1}{\sqrt{2}} - \delta\right)^2 < \frac{1}{2}$, and therefore
$$x^2 + y^2 = \left(\frac{1}{\sqrt{2}} - \delta\right)^2 + \left(\frac{1}{\sqrt{2}} - \delta\right)^2 < \frac{1}{2} + \frac{1}{2} = 1.$$
Thus $(x, y) \in A$. Choose $b := x + y$; then $b \in B$. Moreover, since $\delta \le \frac{\eps}{3}$,
$$b = x + y = \left(\frac{1}{\sqrt{2}} - \delta\right) + \left(\frac{1}{\sqrt{2}} - \delta\right) = \sqrt{2} - 2\delta \ge \sqrt{2} - \frac{2}{3}\eps > \sqrt{2} - \eps.$$

By Proposition 4.3.1, we conclude that $\sup B = \sqrt{2}$.`,
      },
    ],
    theoremsUsed: [
      'Definition 4.2.1 (Upper bound)',
      'Definition 4.2.2 (Bounded from above)',
      'Proposition 4.3.1 (Alternative characterization of supremum)',
    ],
    commonMistakes: [
      String.raw`In part (b), choosing $\delta = \frac{\eps}{3}$ without capping $\delta$ below $\frac{1}{\sqrt{2}}$ (e.g., $\min(\frac{\eps}{3}, \frac{1}{2})$) — if $\eps = 10$, then $\frac{1}{\sqrt{2}} - \frac{10}{3} < -2$, so $x^2 + y^2 > 8 > 1$ and $(x, y) \notin A$!`,
      String.raw`In part (b), claiming $\sup B = 2$ by bounding $x < 1$ and $y < 1$ separately — $(1, 1)$ does not lie on the unit circle because $1^2 + 1^2 = 2 > 1$.`,
      String.raw`In part (a), forgetting that $b = x + y$ could be negative, so you should pass through $b \le |b| = \sqrt{b^2} < \sqrt{2}$.`,
    ],
  },

  {
    id: 'practice-midterm-2-q2',
    title: String.raw`Disproving a Distance Function Defined by a $5 \times 5$ Table`,
    chapterIds: [2, 3],
    primaryChapter: 3,
    theme: 'metrics-norms',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 2 — Exercise 2',
    examGroupId: 'practice-midterm-2',
    difficulty: 'foundational',
    problem: String.raw`We consider the set $A := \{1, 2, 3, 4, 5\}$. The following table represents a function $d : A \times A \to \R$ as follows: the element in the $i$-th row and the $j$-th column equals $d(i, j)$.
$$\begin{array}{ccccc}
0 & 1 & 3 & 2 & 5 \\
1 & 0 & 1 & 1 & 2 \\
3 & 1 & 0 & 2 & 6 \\
2 & 1 & 2 & 0 & 1 \\
5 & 2 & 6 & 1 & 0
\end{array}$$
Show that $d$ is not a distance on $A$.`,
    hint: String.raw`Check the easy axioms first: diagonal entries are $0$, off-diagonal entries are $> 0$, and the matrix is symmetric. So it must fail the triangle inequality! Look for a large entry (like $d(3, 5) = 6$ or $d(1, 5) = 5$) and find an intermediate point $y \in A$ with small distances to both endpoints.`,
    skeleton: String.raw`- **Proof by contradiction:** Suppose $d$ is a distance on $A$.
- Then $d$ satisfies the triangle inequality: for all $x, y, z \in A$, $d(x, z) \le d(x, y) + d(y, z)$.
- Instantiate at $x := 3$, $y := 4$, $z := 5$ (or another violating triple such as $(3, 2, 5)$ or $(1, 2, 5)$).
- Read the entries from the table to obtain $6 = d(3, 5) \le d(3, 4) + d(4, 5) = 2 + 1 = 3$, a contradiction.`,
    solution: String.raw`We argue by contradiction. Suppose that $d$ is a distance on $A$. Then by Definition 3.4.1, $d$ satisfies the triangle inequality: for all $x, y, z \in A$,
$$d(x, z) \le d(x, y) + d(y, z).$$
In particular, choosing $x := 3$, $y := 4$, and $z := 5$ in $A$, we read from the table that $d(3, 5) = 6$, $d(3, 4) = 2$, and $d(4, 5) = 1$, which gives
$$6 = d(3, 5) \le d(3, 4) + d(4, 5) = 2 + 1 = 3,$$
a contradiction. Therefore, $d$ is not a distance on $A$.

*(Note: several other triples also work, e.g., $6 = d(3, 5) > d(3, 2) + d(2, 5) = 1 + 2 = 3$, or $5 = d(1, 5) > d(1, 2) + d(2, 5) = 1 + 2 = 3$.)*`,
    theoremsUsed: [
      'Definition 3.4.1 (Distance — triangle inequality)',
      'Section 2.9 (Proofs by contradiction)',
    ],
    commonMistakes: [
      String.raw`Misreading row/column indices (remember $A = \{1, 2, 3, 4, 5\}$ is $1$-indexed, not $0$-indexed).`,
      String.raw`Just writing "triangle inequality fails" without specifying an explicit triple $(x, y, z) \in A^3$ and computing the three table values.`,
    ],
  },

  {
    id: 'practice-midterm-2-q3',
    title: String.raw`Convergence of a Sequence in $(\R^2, \|\cdot\|_2)$`,
    chapterIds: [3, 5, 6],
    primaryChapter: 5,
    theme: 'sequences-general',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 2 — Exercise 3',
    examGroupId: 'practice-midterm-2',
    difficulty: 'exam-standard',
    problem: String.raw`Consider a sequence $a : \N \to \R^2$ taking values in $\R^2$ defined by
$$a_n := \left(\frac{1}{n}, \left(1 + \frac{1}{n}\right)^n\right), \qquad \text{for } n \in \N \setminus \{0\}.$$
Prove that the sequence $a : \N \to \R^2$ is convergent in the normed vector space $(\R^2, \|\cdot\|_2)$ where
$$\|(x, y)\|_2 = \sqrt{x^2 + y^2}, \qquad \text{for } (x, y) \in \R^2.$$`,
    hint: String.raw`The candidate limit is $(0, e) \in \R^2$. Prove convergence directly from Definition 5.3.1: given $\eps > 0$, use $\lim_{n \to \infty} \frac{1}{n} = 0$ and $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ to make each coordinate error strictly less than $\frac{\eps}{2}$ (for $n \ge N_1$ and $n \ge N_2$), then take $N := \max(N_1, N_2, 1)$ and compute $\|a_n - (0, e)\|_2 < \sqrt{\eps^2/4 + \eps^2/4} < \eps$.`,
    skeleton: String.raw`- **Claim:** The sequence $a : \N \to \R^2$ converges to $(0, e)$ in $(\R^2, \|\cdot\|_2)$.
- State what must be shown: $\foralltext \eps > 0, \existstext N \in \N, \foralltext n \ge N, \|a_n - (0, e)\|_2 < \eps$.
- Let $\eps > 0$.
- From $\lim_{n \to \infty} \frac{1}{n} = 0$, obtain $N_1 \in \N$ such that $\foralltext n \ge N_1$ ($n \ge 1$), $\left|\frac{1}{n} - 0\right| < \frac{\eps}{2}$.
- From $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$, obtain $N_2 \in \N$ such that $\foralltext n \ge N_2$ ($n \ge 1$), $\left|\left(1 + \frac{1}{n}\right)^n - e\right| < \frac{\eps}{2}$.
- Choose $N := \max(N_1, N_2, 1)$. Let $n \ge N$, and compute $\|a_n - (0, e)\|_2 < \sqrt{\frac{\eps^2}{4} + \frac{\eps^2}{4}} = \frac{\eps}{\sqrt{2}} < \eps$.`,
    solution: String.raw`We claim that the sequence $a : \N \to \R^2$ converges to $(0, e)$ in $(\R^2, \|\cdot\|_2)$.

By Definition 5.3.1 (using the distance induced by $\|\cdot\|_2$), we need to show that
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\quad\qquad \|a_n - (0, e)\|_2 < \eps.
\end{aligned}$$

Let $\eps > 0$. By the standard limits $\lim_{n \to \infty} \frac{1}{n} = 0$ (Example 5.4.2) and $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ (Definition 6.7.6):
- There exists $N_1 \in \N$ such that for all $n \ge N_1$ (with $n \ge 1$),
  $$\left|\frac{1}{n} - 0\right| < \frac{\eps}{2}.$$
  Obtain such an $N_1 \in \N$.
- There exists $N_2 \in \N$ such that for all $n \ge N_2$ (with $n \ge 1$),
  $$\left|\left(1 + \frac{1}{n}\right)^n - e\right| < \frac{\eps}{2}.$$
  Obtain such an $N_2 \in \N$.

Choose $N := \max(N_1, N_2, 1) \in \N$. Let $n \ge N$. Then $n \ge 1$, $n \ge N_1$, and $n \ge N_2$, so both coordinate estimates hold. Therefore,
$$\begin{aligned}
\|a_n - (0, e)\|_2
&= \left\|\left(\frac{1}{n}, \left(1 + \frac{1}{n}\right)^n\right) - (0, e)\right\|_2 \\
&= \sqrt{\left(\frac{1}{n} - 0\right)^2 + \left(\left(1 + \frac{1}{n}\right)^n - e\right)^2} \\
&< \sqrt{\frac{\eps^2}{4} + \frac{\eps^2}{4}} \\
&= \frac{\eps}{\sqrt{2}} < \eps.
\end{aligned}$$

Hence the sequence $a : \N \to \R^2$ converges to $(0, e)$ in $(\R^2, \|\cdot\|_2)$.

*(Remark: One can also invoke Proposition 6.7.8 directly, which proves in general that a sequence in $(\R^d, \|\cdot\|_2)$ converges if and only if each coordinate sequence converges in $\R$.)*`,
    theoremsUsed: [
      'Definition 3.5.2 (Norm — Euclidean norm on R^2)',
      'Definition 5.3.1 (Convergence of a sequence in a metric/normed space)',
      'Example 5.4.2 (Standard limit 1/n -> 0)',
      'Definition 6.7.6 (Standard limit corresponding to the number e)',
      'Proposition 6.7.8 (Componentwise convergence in R^d)',
    ],
    commonMistakes: [
      String.raw`Making each coordinate error $< \eps$ instead of $< \frac{\eps}{2}$ (or $< \frac{\eps}{\sqrt{2}}$), which only yields $\|a_n - (0, e)\|_2 < \sqrt{2}\,\eps$ instead of $< \eps$.`,
      String.raw`Forgetting to include $1$ in $N := \max(N_1, N_2, 1)$ when the formula for $a_n$ is specified for $n \in \N \setminus \{0\}$.`,
      String.raw`Writing the wrong norm or forgetting to square the components inside $\sqrt{\cdot}$.`,
    ],
  },

  {
    id: 'practice-midterm-2-q4',
    title: String.raw`Index-Shifted Euler Limit $\lim_{n \to \infty} \left(1 + \frac{1}{n+2}\right)^n$`,
    chapterIds: [5, 6],
    primaryChapter: 6,
    theme: 'real-sequences-limits',
    sourceType: 'practice-midterm',
    sourceLabel: 'Practice Midterm 2 — Exercise 4',
    examGroupId: 'practice-midterm-2',
    difficulty: 'exam-standard',
    problem: String.raw`Determine whether the following limit exists, and if so, determine its value:
$$\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^n.$$`,
    hint: String.raw`Match the exponent to the denominator $n + 2$ by writing
$$\left(1 + \frac{1}{n + 2}\right)^n = \left(1 + \frac{1}{n + 2}\right)^{n + 2} \cdot \left(1 + \frac{1}{n + 2}\right)^{-2}.$$
Then apply Index Shift (Proposition 5.8.1) to the standard limits $\left(1 + \frac{1}{n}\right)^n \to e$ and $\frac{1}{n} \to 0$, and finish with the limit laws.`,
    skeleton: String.raw`- **Claim:** The limit exists and equals $e$.
- Rewrite $\left(1 + \frac{1}{n + 2}\right)^n = \left(1 + \frac{1}{n + 2}\right)^{n + 2} \cdot \frac{1}{\left(1 + \frac{1}{n + 2}\right)^2}$.
- By Index Shift (Proposition 5.8.1) applied to $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$, deduce $\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^{n + 2} = e$.
- By Index Shift applied to $\lim_{n \to \infty} \frac{1}{n} = 0$, deduce $\lim_{n \to \infty} \frac{1}{n + 2} = 0$.
- Verify $\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^2 = 1 \ne 0$ and conclude using Theorem 6.3.1.`,
    solution: String.raw`We claim that the limit exists and equals $e$.

For all $n \in \N$, note that $1 + \frac{1}{n + 2} > 0$, so we can rewrite
$$\left(1 + \frac{1}{n + 2}\right)^n = \left(1 + \frac{1}{n + 2}\right)^{n + 2} \cdot \frac{1}{\left(1 + \frac{1}{n + 2}\right)^2}.$$

By the standard limit $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ (Definition 6.7.6) and the Index Shift proposition (Proposition 5.8.1, with shift $k = 2$), we obtain
$$\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^{n + 2} = e.$$

Similarly, from the standard limit $\lim_{n \to \infty} \frac{1}{n} = 0$ (Example 5.4.2) and Index Shift (Proposition 5.8.1, with shift $k = 2$), we find
$$\lim_{n \to \infty} \frac{1}{n + 2} = 0.$$

By the constant sequence limit (Proposition 5.4.1) and the sum and product limit laws (Theorem 6.3.1),
$$\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^2 = \left(\lim_{n \to \infty} 1 + \lim_{n \to \infty} \frac{1}{n + 2}\right)^2 = (1 + 0)^2 = 1 \ne 0.$$

Therefore, by the quotient limit law (Theorem 6.3.1), the limit exists and equals
$$\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^n = \frac{\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^{n + 2}}{\lim_{n \to \infty} \left(1 + \frac{1}{n + 2}\right)^2} = \frac{e}{1} = e.$$`,
    theoremsUsed: [
      'Example 5.4.2 (Standard limit 1/n -> 0)',
      'Proposition 5.4.1 (The constant sequence)',
      'Proposition 5.8.1 (Index shift)',
      'Theorem 6.3.1 (Limit theorems for real-valued sequences)',
      'Definition 6.7.6 (Standard limit corresponding to the number e)',
    ],
    commonMistakes: [
      String.raw`Taking the limit inside the base first to get $\left(1 + 0\right)^n = 1^n = 1$ — invalid because the exponent $n$ also tends to $\infty$ (indeterminate form $1^\infty$).`,
      String.raw`Forgetting to justify $\lim_{n \to \infty} \left(1 + \frac{1}{n+2}\right)^{n+2} = e$ via Index Shift (Proposition 5.8.1).`,
      String.raw`Forgetting to check that the denominator limit $\lim_{n \to \infty} \left(1 + \frac{1}{n+2}\right)^2 = 1$ is non-zero before applying the quotient limit law.`,
    ],
  },
];
