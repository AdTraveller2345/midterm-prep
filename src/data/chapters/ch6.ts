import type { ChapterContent } from '../../types/content';

export const chapter6: ChapterContent = {
  id: 6,
  number: 6,
  title: 'Real-valued sequences',
  subtitle: 'Monotone convergence, limit laws, Squeeze Theorem, improper limits, and standard sequences',
  sourceFile: 'real-sequences.tex',
  examWeight: 'Very High',
  overview: String.raw`Chapter 6 specializes general metric-space sequences to real-valued sequences $a : \N \to \R$, unlocking the order relation $(\le)$ and completeness of $\R$. The centerpiece is the **Monotone Convergence Theorem** (Theorems 6.2.1 & 6.2.2), followed by the algebraic **Limit Theorems** (Theorem 6.3.1), the **Squeeze Theorem** (Theorem 6.4.1), **improper limits** ($\pm\infty$, §6.5–§6.6), and the **standard limits** (§6.7) that power almost every limit calculation on the midterm.`,
  keyTakeaways: [
    String.raw`**Monotone + Bounded $\implies$ Convergent (Theorems 6.2.1 & 6.2.2):** An increasing sequence bounded above converges to $\sup_{n \in \N} a_n$; a decreasing sequence bounded below converges to $\inf_{n \in \N} a_n$. This is the #1 weapon for recursive sequences.`,
    String.raw`**Theorem 6.3.1 has ONLY 5 items** (sum, product, quotient with $d \neq 0$, powers $m \in \N$, and $k$th roots for $a_n \ge 0$). Constant sequences (Proposition 5.4.1), $1/n \to 0$ (Example 5.4.2), and all §6.7 standard limits are **separate** results—cite them accurately!`,
    String.raw`**Read limit-law chains backwards:** You may only apply Theorem 6.3.1 after verifying that **every** component limit exists (and denominator limits are **nonzero**). Never apply limit laws to divergent pieces like $(-1)^n$ or $7^n$.`,
    String.raw`**Squeeze Theorem (Theorem 6.4.1) requires pointwise bounds first:** Establish $a_n \le b_n \le c_n$ for all $n \ge N$ **before** writing $\lim$, evaluate $\lim a_n = L$ and $\lim c_n = L$ separately, and only then conclude $\lim b_n = L$.`,
    String.raw`**Improper limits ($\pm\infty$) are NOT real numbers:** Never do algebra with $\infty$ or apply Theorem 6.3.1(3) when a denominator tends to $0$. Use Theorem 6.6.1 and Proposition 6.6.2 (especially $b_n > 0$ with $1/b_n \to 0 \iff b_n \to \infty$).`,
    String.raw`**Master the §6.7 growth hierarchy:** $q^n$ (Proposition 6.7.1), $\sqrt[n]{n} \to 1$ (Proposition 6.7.2), $\sqrt[n]{a} \to 1$ (Corollary 6.7.3), $(1 + 1/n)^n \to e$ (Definition 6.7.6), and $n^p / a^n \to 0$ for $a > 1, p > 0$ (Proposition 6.7.7).`,
  ],
  commonPitfalls: [
    {
      title: 'Citing wrong theorem numbers (blaming everything on Theorem 6.3.1)',
      mistake: String.raw`Citing "Theorem 6.3.1" for $\lim 1/n = 0$, $\lim q^n = 0$, $\lim \sqrt[n]{n} = 1$, $\lim (1 + 1/n)^n = e$, or $\lim n^p/a^n = 0$. Theorem 6.3.1 **only** contains the 5 algebraic limit laws (sum, product, quotient, power, root).`,
      fix: String.raw`Cite exact results: **Proposition 5.4.1** (constant sequence), **Example 5.4.2** ($1/n \to 0$), **Proposition 5.8.1** (index shift), **Proposition 6.7.1** ($q^n$), **Proposition 6.7.2** ($\sqrt[n]{n} \to 1$), **Corollary 6.7.3** ($\sqrt[n]{a} \to 1$), **Definition 6.7.6** ($e$), and **Proposition 6.7.7** ($n^p/a^n \to 0$).`,
    },
    {
      title: 'Assuming strict inequality survives taking limits',
      mistake: String.raw`Claiming that $a_n < b_n$ for all $n \in \N$ implies $\lim_{n \to \infty} a_n < \lim_{n \to \infty} b_n$.`,
      fix: String.raw`Strict inequalities **relax to non-strict inequalities** in the limit: $a_n \le b_n$ (or $a_n < b_n$) for all $n \ge N$ only implies $\lim_{n \to \infty} a_n \le \lim_{n \to \infty} b_n$. Counterexample: $0 < \frac{1}{n}$ for all $n \ge 1$, yet both limits equal $0$.`,
    },
    {
      title: 'Applying the quotient law when the denominator limit is 0 (or unchecked)',
      mistake: String.raw`Writing $\lim \frac{a_n}{b_n} = \frac{\lim a_n}{\lim b_n}$ without verifying $\lim b_n \neq 0$, or splitting $\frac{1 - (-1)^n/n^2}{1/n^4}$ using Theorem 6.3.1(3) when $\lim \frac{1}{n^4} = 0$.`,
      fix: String.raw`Before invoking **Theorem 6.3.1(3)**, explicitly compute the denominator limit and note it is $\neq 0$. If the denominator tends to $0$ (and stays positive), invert the fraction and use **Proposition 6.6.2(2)** or factor out the dominant term and use **Theorem 6.6.1(3)**.`,
    },
    {
      title: 'Applying limit laws to non-convergent pieces',
      mistake: String.raw`Writing $\lim ((-1)^n \cdot 7^n) = (\lim (-1)^n)(\lim 7^n)$ or $\lim \bigl((-1)^n \cdot \frac{1}{n^2}\bigr) = (\lim (-1)^n)(\lim \frac{1}{n^2})$.`,
      fix: String.raw`**Theorem 6.3.1** requires **both** component sequences to converge to finite real numbers. For $(-1)^n 7^n$, rewrite as $(-7)^n$ and apply **Proposition 6.7.1**. For $(-1)^n/n^2$, bound $-\frac{1}{n^2} \le \frac{(-1)^n}{n^2} \le \frac{1}{n^2}$ and apply the **Squeeze Theorem (Theorem 6.4.1)**.`,
    },
    {
      title: 'Taking limits prematurely inside a squeeze inequality',
      mistake: String.raw`Writing $\lim a_n \le \lim b_n \le \lim c_n$ before proving $\lim b_n$ exists, or forgetting to state the threshold $N$ where the inequality holds (e.g., $n^2 \le 2 + n^2 \le 2n^2$ fails at $n = 0, 1$ and only holds for $n \ge 2$).`,
      fix: String.raw`First state the **pointwise** inequality $a_n \le b_n \le c_n$ with the exact range $n \ge N$ (no $\lim$ symbols). Second, compute $\lim a_n = L$ and $\lim c_n = L$ separately. Third, invoke **Theorem 6.4.1** to conclude $\lim b_n$ exists and equals $L$.`,
    },
    {
      title: "Using L'Hôpital's rule or unproven continuity of $x \\mapsto a^x$",
      mistake: String.raw`Using L'Hôpital's rule to evaluate $\lim \frac{n^p}{a^n}$ or claiming $\lim (2^{1/3})^{1/n} = (2^{1/3})^0 = 1$ by continuity of exponentials.`,
      fix: String.raw`Derivatives, L'Hôpital's rule, and continuity of $x \mapsto a^x$ are **not yet proved** in Chapter 6 and are **forbidden** on the midterm! Always use Chapter 6 tools: **Proposition 6.7.7** for $n^p/a^n$, **Corollary 6.7.3** for $\sqrt[n]{a} \to 1$, and **Definition 6.7.6** + algebraic rewriting for $e$-type limits (beware $(1 - 1/n)^n \to 1/e$, not $e$!).`,
    },
  ],
  sections: [
    {
      id: 'ch6-sec-6-1',
      number: '6.1',
      title: 'Terminology',
      summary: [
        String.raw`Order on $\R$ lets us classify sequences as **increasing** ($a_{n+1} \ge a_n$), **decreasing** ($a_{n+1} \le a_n$), **strictly** increasing/decreasing ($>$ or $<$), and **monotone** (either increasing or decreasing).`,
        String.raw`Note the course convention: "increasing" means **non-decreasing** ($a_{n+1} \ge a_n$) and "decreasing" means **non-increasing** ($a_{n+1} \le a_n$).`,
        String.raw`A real sequence is **bounded** in the metric sense (Definition 5.2.1) if and only if it is both **bounded above** and **bounded below** (Proposition 6.1.4).`,
      ],
      items: [
        {
          id: 'ch6-def-6-1-1',
          number: 'Definition 6.1.1',
          title: 'Increasing, decreasing, and monotone sequences',
          kind: 'definition',
          statement: String.raw`Let $(a_n)$ be a real-valued sequence $a : \N \to \R$.
- $(a_n)$ is **increasing** (non-decreasing) if $\foralltext n \in \N,\; a_{n+1} \ge a_n$.
- $(a_n)$ is **strictly increasing** if $\foralltext n \in \N,\; a_{n+1} > a_n$.
- $(a_n)$ is **decreasing** (non-increasing) if $\foralltext n \in \N,\; a_{n+1} \le a_n$.
- $(a_n)$ is **strictly decreasing** if $\foralltext n \in \N,\; a_{n+1} < a_n$.
- $(a_n)$ is **(strictly) monotone** if it is either (strictly) increasing or (strictly) decreasing.`,
          intuition: String.raw`Monotone sequences move in only one direction—never reversing course. In this course, "increasing" allows flat steps ($a_{n+1} = a_n$), so a constant sequence is simultaneously increasing and decreasing.`,
          examFrequency: 'core',
          tags: ['monotone', 'increasing', 'decreasing', 'terminology'],
        },
        {
          id: 'ch6-def-6-1-2',
          number: 'Definition 6.1.2',
          title: 'Upper bound and lower bound for a sequence',
          kind: 'definition',
          statement: String.raw`Let $a : \N \to \R$ be a sequence.
- A real number $M \in \R$ is an **upper bound** for $a$ if
$$\begin{aligned} &\foralltext n \in \N, \\ &\quad a_n \le M. \end{aligned}$$
- A real number $m \in \R$ is a **lower bound** for $a$ if
$$\begin{aligned} &\foralltext n \in \N, \\ &\quad m \le a_n. \end{aligned}$$`,
          intuition: String.raw`An upper bound $M$ is a ceiling that no term ever exceeds; a lower bound $m$ is a floor that no term ever drops below. Crucially, the same $M$ (or $m$) must work for **all** $n \in \N$ (independent of $n$).`,
          examFrequency: 'core',
          tags: ['upper-bound', 'lower-bound', 'bounded'],
        },
        {
          id: 'ch6-def-6-1-3',
          number: 'Definition 6.1.3',
          title: 'Bounded above and bounded below',
          kind: 'definition',
          statement: String.raw`A sequence $a : \N \to \R$ is **bounded above** if there exists an $M \in \R$ such that $M$ is an upper bound for $a$ (i.e., $\existstext M \in \R,\; \foralltext n \in \N,\; a_n \le M$).

A sequence $a : \N \to \R$ is **bounded below** if there exists an $m \in \R$ such that $m$ is a lower bound for $a$ (i.e., $\existstext m \in \R,\; \foralltext n \in \N,\; m \le a_n$).`,
          intuition: String.raw`One-sided boundedness is the exact half of boundedness you need for the Monotone Convergence Theorem: increasing sequences only need a ceiling, decreasing sequences only need a floor.`,
          examFrequency: 'core',
          tags: ['bounded-above', 'bounded-below'],
        },
        {
          id: 'ch6-prop-6-1-4',
          number: 'Proposition 6.1.4',
          title: 'Boundedness in $\\R$ equals bounded above and below',
          kind: 'proposition',
          statement: String.raw`Let $a : \N \to \R$ be a sequence. Then $a : \N \to \R$ is **bounded** (in the metric-space sense of Definition 5.2.1: $\existstext q \in \R,\; \existstext M > 0,\; \foralltext n \in \N,\; |a_n - q| \le M$) if and only if it is both **bounded above** and **bounded below** (according to Definition 6.1.3).`,
          intuition: String.raw`Fitting inside a ball $[q - M, q + M]$ around some center $q$ is the same as having both a finite ceiling $U$ and a finite floor $L$.`,
          proofOutline: String.raw`- **($\Rightarrow$)** Given $q \in \R$ and $M > 0$ with $|a_n - q| \le M$ for all $n \in \N$, unpack the absolute value to get $q - M \le a_n \le q + M$ for all $n \in \N$. Thus $q + M$ is an upper bound and $q - M$ is a lower bound.
- **($\Leftarrow$)** Given $L \le a_n \le U$ for all $n \in \N$, choose $q := 0$ and $M := \max(|L|, |U|, 1) > 0$. Then $|a_n - 0| = |a_n| \le \max(|L|, |U|) \le M$ for all $n \in \N$.`,
          examFrequency: 'medium',
          tags: ['bounded', 'equivalence', 'blue-exercise'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-2',
      number: '6.2',
      title: 'Monotone, bounded sequences are convergent',
      summary: [
        String.raw`**Theorem 6.2.1:** Increasing + bounded above $\implies$ convergent to $\sup_{n \in \N} a_n$.`,
        String.raw`**Theorem 6.2.2:** Decreasing + bounded below $\implies$ convergent to $\inf_{n \in \N} a_n$.`,
        String.raw`Unlike the $\eps$-$N$ definition, these theorems prove **existence** of a limit **without needing to know its value in advance**.`,
        String.raw`Standard exam workflow for recursive sequences $x_{n+1} = f(x_n)$: (1) prove boundedness by induction, (2) prove monotonicity, (3) invoke Theorem 6.2.1 or 6.2.2 to obtain $L = \lim x_n$, (4) pass to the limit in the recurrence using Proposition 5.8.1 and Theorem 6.3.1 to solve for $L$.`,
      ],
      items: [
        {
          id: 'ch6-thm-6-2-1',
          number: 'Theorem 6.2.1',
          title: 'Monotone Convergence Theorem (Increasing)',
          kind: 'theorem',
          statement: String.raw`Let $(a_n)$ be an **increasing** sequence that is **bounded from above**. Then $(a_n)$ is convergent and
$$\lim_{n \to \infty} a_n = \sup_{n \in \N} a_n \quad \Bigl(= \sup \{ a_n \mid n \in \N \}\Bigr).$$`,
          intuition: String.raw`Because $(a_n)$ climbs steadily and cannot pass its ceiling, it must crowd right up against its *least* upper bound $L = \sup_{n \in \N} a_n$. Once any single term $a_k$ crosses $L - \eps$, monotonicity traps every later term $a_n$ ($n \ge k$) inside $(L - \eps, L]$.`,
          proofOutline: String.raw`**Full Proof (exam-reproducible):**
1. Since $(a_n)$ is bounded from above and $\{a_n \mid n \in \N\}$ is nonempty (contains $a_0$), the completeness axiom of $\R$ guarantees that $L := \sup_{n \in \N} a_n \in \R$ exists.
2. We want to show: $\foralltext \eps > 0,\; \existstext N \in \N,\; \foralltext n \ge N,\; |a_n - L| < \eps$.
3. Let $\eps > 0$ be arbitrary. Since $L - \eps < L = \sup_{n \in \N} a_n$, $L - \eps$ is **not** an upper bound of $\{a_n \mid n \in \N\}$. Hence there exists $k \in \N$ such that
$$L - \eps < a_k.$$
4. Choose $N := k$. Let $n \ge N$.
5. Because $(a_\ell)$ is increasing and $n \ge N = k$, we have
$$L - \eps < a_k = a_N \le a_n.$$
6. By definition of $L = \sup_{m \in \N} a_m$, we also have $a_n \le L < L + \eps$.
7. Combining both inequalities gives $L - \eps < a_n < L + \eps$, i.e., $|a_n - L| < \eps$. Therefore $\lim_{n \to \infty} a_n = L$.`,
          examFrequency: 'high',
          tags: ['monotone-convergence', 'supremum', 'completeness', 'proof-required'],
        },
        {
          id: 'ch6-thm-6-2-2',
          number: 'Theorem 6.2.2',
          title: 'Monotone Convergence Theorem (Decreasing)',
          kind: 'theorem',
          statement: String.raw`Let $(a_n)$ be a **decreasing** sequence that is **bounded from below**. Then $(a_n)$ is convergent and
$$\lim_{n \to \infty} a_n = \inf_{n \in \N} a_n.$$`,
          intuition: String.raw`The mirror image of Theorem 6.2.1: a sequence that only goes downward and stays above a floor must converge to its greatest lower bound $\inf_{n \in \N} a_n$.`,
          proofOutline: String.raw`**Two clean proof routes:**
- **Direct (analogous to Theorem 6.2.1):** Let $L := \inf_{n \in \N} a_n$ (exists because $\{a_n\}$ is nonempty and bounded below). Given $\eps > 0$, $L + \eps$ is not a lower bound, so $\existstext k \in \N$ with $a_k < L + \eps$. Choose $N := k$. For $n \ge N$, decreasingness gives $L - \eps < L \le a_n \le a_k < L + \eps$, hence $|a_n - L| < \eps$.
- **Reduction to Theorem 6.2.1:** Define $b_n := -a_n$. Then $(b_n)$ is increasing and bounded above, so by Theorem 6.2.1, $\lim b_n = \sup_{n \in \N}(-a_n) = -\inf_{n \in \N} a_n$, and by Theorem 6.3.1(2) (multiplying by $-1$), $\lim a_n = \inf_{n \in \N} a_n$.`,
          examFrequency: 'high',
          tags: ['monotone-convergence', 'infimum', 'decreasing'],
        },
        {
          id: 'ch6-tmpl-mct-recursion',
          number: 'Template 6.2',
          title: 'Exam Template: Recursive Sequences via MCT',
          kind: 'template',
          statement: String.raw`To prove that a recursively defined sequence $x_{n+1} = f(x_n)$ converges and find its limit $L$:
1. **Guess the limit (scratch work):** Solve $L = f(L)$ to anticipate the target bound and whether $(x_n)$ increases or decreases from $x_0$ toward $L$.
2. **Prove boundedness (usually by induction):** Show $x_n \le U$ (if increasing) or $x_n \ge L_0$ (if decreasing) for all $n \in \N$. Also verify domain conditions (e.g., $x_n > 0$ if dividing by $x_n$).
3. **Prove monotonicity:** Show $x_{n+1} - x_n \ge 0$ (or $\le 0$), or $x_{n+1}/x_n \ge 1$ (if $x_n > 0$), either directly from step 2 or by induction.
4. **Conclude existence:** Invoke **Theorem 6.2.1** or **Theorem 6.2.2** to conclude $L := \lim_{n \to \infty} x_n \in \R$ exists, and note the bound on $L$ (e.g. $L = \inf x_n \ge L_0$).
5. **Compute $L$:** By **Proposition 5.8.1** (index shift), $\lim_{n \to \infty} x_{n+1} = L$. Apply **Theorem 6.3.1** (checking any denominator limit is $\neq 0$!) to $x_{n+1} = f(x_n)$ to obtain $L = f(L)$, and reject extraneous roots using the bound on $L$.`,
          intuition: String.raw`You CANNOT take the limit of $x_{n+1} = f(x_n)$ first! That only tells you what the limit *would* be *if* it existed (e.g., $x_{n+1} = 2x_n - 1$ with $x_0 = 2$ solves $L = 2L - 1 \implies L = 1$, even though $x_n \to \infty$). MCT proves existence first.`,
          examFrequency: 'high',
          tags: ['template', 'recursive-sequence', 'monotone-convergence', 'induction'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-3',
      number: '6.3',
      title: 'Limit theorems',
      summary: [
        String.raw`**Theorem 6.3.1** gives the **5 algebraic limit laws** for convergent real sequences: (1) sum, (2) product, (3) quotient ($d \neq 0$), (4) nonnegative integer powers $m \in \N$, and (5) $k$th roots ($a_n \ge 0$, $k \in \N \setminus \{0\}$).`,
        String.raw`Scalar multiplication ($\lim (\lambda a_n) = \lambda c$) and differences ($\lim (a_n - b_n) = c - d$) follow immediately from **Proposition 5.4.1** (constant sequences) + **Theorem 6.3.1(1),(2)**.`,
        String.raw`For fractions of polynomials/exponentials, **divide numerator and denominator by the fastest-growing term** (Example 6.3.3), check that the denominator limit is **nonzero**, and read chains of equalities **backwards** to verify every limit exists.`,
        String.raw`**Order preservation:** If $a_n \le b_n$ for all $n \ge N$ and both limits exist, then $\lim a_n \le \lim b_n$. Strict inequalities ($<$) do **not** necessarily remain strict in the limit.`,
      ],
      items: [
        {
          id: 'ch6-thm-6-3-1',
          number: 'Theorem 6.3.1',
          title: 'Limit theorems for real-valued sequences',
          kind: 'theorem',
          statement: String.raw`Let $a : \N \to \R$ and $b : \N \to \R$ be two **converging** sequences, and let $c, d \in \R$ be real numbers such that
$$\lim_{n \to \infty} a_n = c \quad \text{and} \quad \lim_{n \to \infty} b_n = d.$$
Then:
1. **(Sum)** The limit $\lim_{n \to \infty} (a_n + b_n)$ exists and is equal to $c + d$.
2. **(Product)** The limit $\lim_{n \to \infty} (a_n b_n)$ exists and is equal to $c \cdot d$. *(Combined with Proposition 5.4.1 for constant sequences, this immediately gives scalar multiples $\lim_{n \to \infty} (\lambda a_n) = \lambda c$ and differences $\lim_{n \to \infty} (a_n - b_n) = c - d$.)*
3. **(Quotient)** If **$d \neq 0$**, then the limit $\lim_{n \to \infty} (a_n / b_n)$ exists and is equal to $c / d$.
4. **(Powers)** For every **nonnegative integer** $m \in \N$, the limit $\lim_{n \to \infty} (a_n)^m$ exists and is equal to $c^m$.
5. **(Roots)** If for every $n \in \N$, $a_n \ge 0$, then for every positive integer $k \in \N \setminus \{0\}$, the limit $\lim_{n \to \infty} (a_n)^{1/k}$ exists and is equal to $c^{1/k}$.`,
          intuition: String.raw`Algebraic operations commute with limits *provided every piece converges to a finite real number* (and denominators don't converge to $0$, and radices stay nonnegative). Notice that item (5) requires checking $a_n \ge 0$ (at least eventually, via Proposition 5.8.1)!`,
          proofOutline: String.raw`**Proof of item (5) (from lecture notes):**
- **Case $c = 1$:** Let $\eps > 0$ and define $\eps_0 := \min(\eps, 1/2)$ so that $1 - \eps_0 > 0$. Choose $n_0 \in \N$ such that $|a_n - 1| < \eps_0$ for all $n \ge n_0$. Then $1 - \eps_0 < a_n < 1 + \eps_0$, and since $0 < 1 - \eps_0 < 1 < 1 + \eps_0$, taking $k$th roots shrinks distance to $1$:
$$1 - \eps_0 < (1 - \eps_0)^{1/k} < a_n^{1/k} < (1 + \eps_0)^{1/k} < 1 + \eps_0,$$
so $|a_n^{1/k} - 1| < \eps_0 \le \eps$.
- **Case $c > 0$:** Define $\tilde{a}_n := a_n / c$. By item (3) (since $c \neq 0$), $\tilde{a}_n \to 1$. By the $c = 1$ case, $\tilde{a}_n^{1/k} \to 1$. Then by item (2), $a_n^{1/k} = \tilde{a}_n^{1/k} c^{1/k} \to 1 \cdot c^{1/k} = c^{1/k}$.
- **Case $c = 0$:** Given $\eps > 0$, choose $N \in \N$ such that $|a_n| < \eps^k$ for all $n \ge N$. Then $|a_n^{1/k} - 0| = a_n^{1/k} < \eps$.`,
          examFrequency: 'high',
          tags: ['limit-laws', 'algebraic-limits', 'roots', 'quotient'],
        },
        {
          id: 'ch6-ex-6-3-2',
          number: 'Example 6.3.2',
          title: 'Justifying limits rigorously (reading chains backwards)',
          kind: 'example',
          statement: String.raw`For $a_n := 3 + \frac{1}{n^2}$ ($n \ge 1$), show $(a_n)$ converges and $\lim_{n \to \infty} a_n = 3$.

We know $\lim_{n \to \infty} \frac{1}{n} = 0$ (**Example 5.4.2**) and $\lim_{n \to \infty} 3 = 3$ (**Proposition 5.4.1**). By **Theorem 6.3.1(4)** ($m = 2$), $\lim_{n \to \infty} (1/n)^2 = 0^2 = 0$. By **Theorem 6.3.1(1)**,
$$\lim_{n \to \infty} \left(3 + \frac{1}{n^2}\right) = \lim_{n \to \infty} 3 + \left(\lim_{n \to \infty} \frac{1}{n}\right)^2 = 3 + 0^2 = 3.$$`,
          intuition: String.raw`When writing a chain of limit equalities concisely, **read the chain from back to front**: start from the known building blocks ($3$ and $1/n$) and check that each algebraic rule moving leftward is legally applied to convergent sequences.`,
          examFrequency: 'medium',
          tags: ['reading-backwards', 'limit-laws', 'worked-example'],
        },
        {
          id: 'ch6-ex-6-3-3',
          number: 'Example 6.3.3',
          title: 'Rational sequences: divide by the fastest-growing term',
          kind: 'example',
          statement: String.raw`Consider $a_n := \dfrac{3n^2 + 5n + 9}{2n^2 + 3n + 7}$. For $n \ge 1$, divide numerator and denominator by $n^2$:
$$a_n = \frac{3 + 5\frac{1}{n} + 9\frac{1}{n^2}}{2 + 3\frac{1}{n} + 7\frac{1}{n^2}}.$$
First verify the denominator converges to a **nonzero** limit using **Example 5.4.2**, **Proposition 5.4.1**, and **Theorem 6.3.1(1),(2),(4)**:
$$\lim_{n \to \infty} \left(2 + 3\frac{1}{n} + 7\frac{1}{n^2}\right) = 2 + 3 \cdot 0 + 7 \cdot 0^2 = 2 \neq 0.$$
Since $2 \neq 0$, **Theorem 6.3.1(3)** (quotient law) now applies, yielding $\lim_{n \to \infty} a_n = \frac{3 + 0 + 0}{2} = \frac{3}{2}$.`,
          intuition: String.raw`Always isolate the denominator calculation first (to confirm its limit is $\neq 0$) before splitting $\lim(N_n / D_n) = \lim N_n / \lim D_n$. Dividing by $n^2$ converts an $\infty/\infty$ expression into convergent pieces.`,
          examFrequency: 'high',
          tags: ['dominant-term', 'quotient-law', 'worked-example'],
        },
        {
          id: 'ch6-rem-order-preservation',
          number: 'Remark 6.3.4',
          title: 'Order preservation under limits (non-strict vs. strict)',
          kind: 'remark',
          statement: String.raw`Let $(a_n)$ and $(b_n)$ be **convergent** real sequences with $\lim_{n \to \infty} a_n = a$ and $\lim_{n \to \infty} b_n = b$.
- **Order preservation:** If there exists $N \in \N$ such that $a_n \le b_n$ for all $n \ge N$, then
$$a \le b.$$
In particular, if $a_n \ge c$ for all $n \ge N$, then $\lim_{n \to \infty} a_n \ge c$.
- **Warning on strict inequalities:** If $a_n < b_n$ for all $n \in \N$, we can still only conclude $a \le b$ (NOT $a < b$). For example, $0 < \frac{1}{n}$ for all $n \ge 1$, yet $\lim_{n \to \infty} 0 = 0 = \lim_{n \to \infty} \frac{1}{n}$.`,
          intuition: String.raw`In the limit, two sequences separated by a shrinking gap can meet at the same point, turning $<$ into $\le$. However, they can never cross past each other.`,
          proofOutline: String.raw`**Proof by contradiction:** Suppose $a > b$. Set $\eps := \frac{a - b}{2} > 0$. Choose $N_1, N_2 \in \N$ so that $|a_n - a| < \eps$ for $n \ge N_1$ and $|b_n - b| < \eps$ for $n \ge N_2$. For $n := \max(N, N_1, N_2)$,
$$b_n < b + \eps = \frac{a + b}{2} = a - \eps < a_n,$$
contradicting $a_n \le b_n$. Hence $a \le b$.`,
          examFrequency: 'high',
          tags: ['order-preservation', 'inequalities', 'strict-vs-nonstrict'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-4',
      number: '6.4',
      title: 'The squeeze theorem',
      summary: [
        String.raw`**Theorem 6.4.1 (Squeeze Theorem):** If $a_n \le b_n \le c_n$ for all $n \ge N$ and $\lim a_n = \lim c_n = L \in \R$, then $\lim b_n$ **exists** and equals $L$.`,
        String.raw`The proof is a textbook $\eps$-$N$ pattern: get $N_1$ for $a_n$, $N_2$ for $c_n$, and take $N_0 := \max(N, N_1, N_2)$.`,
        String.raw`Essential exam tool for oscillating factors ($\sin(n)$, $\cos(n)$, $(-1)^n$) and $n$th roots ($\sqrt[n]{a^n + b^n}$, $\sqrt[3n]{2 + n^2}$).`,
      ],
      items: [
        {
          id: 'ch6-thm-6-4-1',
          number: 'Theorem 6.4.1',
          title: 'Squeeze theorem',
          kind: 'theorem',
          statement: String.raw`Let $a, b, c : \N \to \R$ be three sequences. Suppose that there exists an $N \in \N$ such that for all $n \ge N$,
$$a_n \le b_n \le c_n,$$
and assume $\lim_{n \to \infty} a_n = \lim_{n \to \infty} c_n = L$ for some $L \in \R$. Then the limit $\lim_{n \to \infty} b_n$ **exists** and is equal to $L$.`,
          intuition: String.raw`If $(b_n)$ is eventually trapped between two sequences that both home in on the same limit $L$, then $(b_n)$ has nowhere else to go—it is forced to converge to $L$ too.`,
          proofOutline: String.raw`**Full Proof (exam-reproducible):**
1. We need to show: $\foralltext \eps > 0,\; \existstext N_0 \in \N,\; \foralltext n \ge N_0,\; |b_n - L| < \eps$.
2. Let $\eps > 0$ be arbitrary.
3. Since $\lim_{n \to \infty} a_n = L$, there exists $N_1 \in \N$ such that for all $n \ge N_1$, $|a_n - L| < \eps$ (in particular, $L - \eps < a_n$).
4. Since $\lim_{n \to \infty} c_n = L$, there exists $N_2 \in \N$ such that for all $n \ge N_2$, $|c_n - L| < \eps$ (in particular, $c_n < L + \eps$).
5. Define $N_0 := \max(N, N_1, N_2) \in \N$.
6. Let $n \ge N_0$. Since $n \ge N$, $n \ge N_1$, and $n \ge N_2$, we obtain
$$L - \eps < a_n \le b_n \le c_n < L + \eps.$$
7. Therefore $|b_n - L| < \eps$. Hence $\lim_{n \to \infty} b_n = L$.`,
          examFrequency: 'high',
          tags: ['squeeze-theorem', 'proof-required', 'epsilon-N'],
        },
        {
          id: 'ch6-ex-6-4-2',
          number: 'Example 6.4.2',
          title: 'Exam usage pattern: oscillating numerators and $n$th roots',
          kind: 'example',
          statement: String.raw`Show that $b_n := \dfrac{\sin(n)}{n + 1}$ satisfies $\lim_{n \to \infty} b_n = 0$.

1. **Pointwise bounds (with range):** For every $n \in \N$, $-1 \le \sin(n) \le 1$ and $n + 1 > 0$, so
$$-\frac{1}{n + 1} \le \frac{\sin(n)}{n + 1} \le \frac{1}{n + 1}.$$
2. **Outer limits separately:** By **Example 5.4.2** and **Proposition 5.8.1** (index shift), $\lim_{n \to \infty} \frac{1}{n + 1} = 0$. By **Theorem 6.3.1(2)** and **Proposition 5.4.1**, $\lim_{n \to \infty} \bigl(-\frac{1}{n + 1}\bigr) = 0$.
3. **Invoke Theorem 6.4.1:** By the Squeeze Theorem (with $N = 0$), $\lim_{n \to \infty} b_n$ exists and equals $0$.`,
          intuition: String.raw`The 3-step Squeeze template works everywhere: (1) write pointwise bounds $a_n \le b_n \le c_n$ for $n \ge N$ **without** $\lim$, (2) compute $\lim a_n = L$ and $\lim c_n = L$ separately, (3) conclude $\lim b_n = L$. For $n$th roots of sums like $\sqrt[n]{5^n + n^2}$, trap between the dominant term $\sqrt[n]{5^n} = 5$ and $\sqrt[n]{2 \cdot 5^n} = 5\sqrt[n]{2}$ for $n$ large enough.`,
          examFrequency: 'high',
          tags: ['squeeze-theorem', 'oscillating', 'worked-example'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-5',
      number: '6.5',
      title: 'Divergence to $\\infty$ and $-\\infty$',
      summary: [
        String.raw`**Definition 6.5.1:** $\lim a_n = \infty$ means $\foralltext M \in \R,\; \existstext N \in \N,\; \foralltext n \ge N,\; a_n > M$ (and $< M$ for $-\infty$).`,
        String.raw`Diverging to $\infty$ or $-\infty$ is still **divergence**—it is NOT convergence in $\R$.`,
        String.raw`**Proposition 6.5.2:** If $\lim a_n = \infty$, then $(a_n)$ is bounded from **below**; if $\lim b_n = -\infty$, then $(b_n)$ is bounded from **above**.`,
      ],
      items: [
        {
          id: 'ch6-def-6-5-1',
          number: 'Definition 6.5.1',
          title: 'Divergence to $\\infty$ and $-\\infty$',
          kind: 'definition',
          statement: String.raw`We say a sequence $(a_n)$ **diverges to $\infty$**, and write $\lim_{n \to \infty} a_n = \infty$, if
$$\begin{aligned} &\foralltext M \in \R, \\ &\quad \existstext N \in \N, \\ &\qquad \foralltext n \ge N, \\ &\qquad\quad a_n > M. \end{aligned}$$
Similarly, we say a sequence $(a_n)$ **diverges to $-\infty$**, and write $\lim_{n \to \infty} a_n = -\infty$, if
$$\begin{aligned} &\foralltext M \in \R, \\ &\quad \existstext N \in \N, \\ &\qquad \foralltext n \ge N, \\ &\qquad\quad a_n < M. \end{aligned}$$`,
          intuition: String.raw`No matter how high a bar $M \in \R$ an adversary sets, the sequence eventually climbs strictly above $M$ and **stays** above $M$ forever. (Contrast with merely being unbounded above, like $a_n = (-1)^n n$, which jumps arbitrarily high but keeps dropping back to negative numbers!)`,
          examFrequency: 'high',
          tags: ['improper-limit', 'divergence-to-infinity', 'quantifiers'],
        },
        {
          id: 'ch6-prop-6-5-2',
          number: 'Proposition 6.5.2',
          title: 'Improper divergence implies one-sided boundedness',
          kind: 'proposition',
          statement: String.raw`Let $a : \N \to \R$ be a sequence such that $\lim_{n \to \infty} a_n = \infty$. Then $(a_n)$ is **bounded from below**.

Similarly, let $b : \N \to \R$ be a sequence such that $\lim_{n \to \infty} b_n = -\infty$. Then $(b_n)$ is **bounded from above**.`,
          intuition: String.raw`If $(a_n)$ eventually stays above $0$, then only finitely many initial terms $a_0, a_1, \dots, a_{N-1}$ can sit below $0$, and any finite set has a minimum!`,
          proofOutline: String.raw`**Proof for $a_n \to \infty$ (mirror for $b_n \to -\infty$):**
1. Apply Definition 6.5.1 with $M := 0$: there exists $N \in \N$ such that for all $n \ge N$, $a_n > 0$.
2. Define $m := \min(\{0\} \cup \{a_k \mid 0 \le k < N\}) \in \R$ (well-defined because the set is finite and nonempty).
3. For any $n \in \N$: if $n < N$, then $a_n \ge m$ by definition of $\min$; if $n \ge N$, then $a_n > 0 \ge m$. Hence $m$ is a lower bound for $(a_n)$.`,
          examFrequency: 'medium',
          tags: ['improper-limit', 'bounded-below', 'bounded-above', 'orange-exercise'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-6',
      number: '6.6',
      title: 'Limit theorems for improper limits',
      summary: [
        String.raw`**Theorem 6.6.1** handles safe combinations: $\infty + (\text{bounded below}) = \infty$, $-\infty + (\text{bounded above}) = -\infty$, and $(\text{bounded below by } \mu > 0) \cdot (\pm\infty) = \pm\infty$.`,
        String.raw`**Proposition 6.6.2** gives two indispensable bridges: (1) $a_n \to \infty \iff -a_n \to -\infty$, and (2) for strictly positive $b_n > 0$, $b_n \to \infty \iff \frac{1}{b_n} \to 0$.`,
        String.raw`**Comparison to $\pm\infty$:** If $a_n \le b_n$ for $n \ge N$, then $a_n \to \infty \implies b_n \to \infty$ and $b_n \to -\infty \implies a_n \to -\infty$.`,
        String.raw`**Indeterminate forms** ($\infty - \infty$, $0 \cdot \infty$, $\infty / \infty$, $1^\infty$) have NO general rule—rewrite algebraically first!`,
      ],
      items: [
        {
          id: 'ch6-thm-6-6-1',
          number: 'Theorem 6.6.1',
          title: 'Limit theorems for improper limits',
          kind: 'theorem',
          statement: String.raw`Let $a, b, c, d : \N \to \R$ be four sequences such that
$$\lim_{n \to \infty} a_n = \infty \quad \text{and} \quad \lim_{n \to \infty} c_n = -\infty,$$
the sequence $(b_n)$ is **bounded from below**, and the sequence $(d_n)$ is **bounded from above**. Let $\lambda : \N \to \R$ be a sequence bounded below by some **$\mu > 0$** (i.e., $\lambda_n \ge \mu > 0$ for all $n \in \N$). Then:
1. $\lim_{n \to \infty} (a_n + b_n) = \infty$.
2. $\lim_{n \to \infty} (c_n + d_n) = -\infty$.
3. $\lim_{n \to \infty} (\lambda_n a_n) = \infty$.
4. $\lim_{n \to \infty} (\lambda_n c_n) = -\infty$.`,
          intuition: String.raw`Notice how much stronger this is than just adding or multiplying by constants: adding ANY constant $c$ (or any convergent sequence, or any sequence $\ge m$) to $\infty$ still yields $\infty$, and multiplying $\infty$ by any sequence staying strictly bounded away from $0$ (like $\lambda_n = 1 - (-1)^n/n^2 \ge 3/4 > 0$ for $n \ge 2$) still yields $\infty$!`,
          proofOutline: String.raw`**Key ideas (direct from Definition 6.5.1):**
- For (1): Let $b_n \ge m$ for all $n$. Given $M \in \R$, choose $N$ so that $a_n > M - m$ for $n \ge N$; then $a_n + b_n > (M - m) + m = M$.
- For (3): Given $M \in \R$, set $M' := \max(M, 0) / \mu$. Choose $N$ so that $a_n > M'$ for $n \ge N$; since $a_n > 0$ and $\lambda_n \ge \mu > 0$, we get $\lambda_n a_n \ge \mu a_n > \mu M' = \max(M, 0) \ge M$.`,
          examFrequency: 'high',
          tags: ['improper-limit', 'limit-laws', 'scaling-infinity'],
        },
        {
          id: 'ch6-prop-6-6-2',
          number: 'Proposition 6.6.2',
          title: 'Characterizations of improper divergence ($-a_n$ and $1/b_n$)',
          kind: 'proposition',
          statement: String.raw`Let $a : \N \to \R$ be a real-valued sequence, and let $b : \N \to (0, \infty)$ be a sequence taking only **strictly positive** values. Then:
1. $\lim_{n \to \infty} a_n = \infty \iff \lim_{n \to \infty} (-a_n) = -\infty$.
2. $\lim_{n \to \infty} b_n = \infty \iff \lim_{n \to \infty} \dfrac{1}{b_n} = 0$.`,
          intuition: String.raw`Item (2) is a powerhouse on exams: to show a positive sequence $b_n \to \infty$ (like $n^4$, $2^n / n^{100}$, or $n^4 - (-1)^n n^2$ for $n \ge 2$), you can simply flip it and show $1/b_n \to 0$ using ordinary finite limit laws! Caution: strictly positive $b_n > 0$ is mandatory—e.g. $b_n = (-1)^n n$ has $1/b_n \to 0$ even though $b_n \not\to \infty$.`,
          proofOutline: String.raw`**Proof sketch of (2) (Exercise 6.8.3):**
- ($\Rightarrow$) Given $\eps > 0$, apply Definition 6.5.1 with $M := 1/\eps$ to get $b_n > 1/\eps$ for $n \ge N$; positivity gives $0 < 1/b_n < \eps$.
- ($\Leftarrow$) Given $M \in \R$, set $\eps := 1/\max(M, 1) > 0$. Since $1/b_n \to 0$ and $b_n > 0$, eventually $0 < 1/b_n < 1/\max(M, 1)$, so $b_n > \max(M, 1) \ge M$.`,
          examFrequency: 'high',
          tags: ['improper-limit', 'reciprocal', 'orange-exercise'],
        },
        {
          id: 'ch6-rem-indeterminate-comparison',
          number: 'Remark 6.6.3',
          title: 'Comparison to $\\pm\\infty$ and Indeterminate Forms Warning',
          kind: 'remark',
          statement: String.raw`**One-sided comparison to $\pm\infty$** (immediate from Definition 6.5.1): Suppose there exists $N_0 \in \N$ such that $a_n \le b_n$ for all $n \ge N_0$.
- If $\lim_{n \to \infty} a_n = \infty$, then $\lim_{n \to \infty} b_n = \infty$.
- If $\lim_{n \to \infty} b_n = -\infty$, then $\lim_{n \to \infty} a_n = -\infty$.

**Indeterminate forms (FORBIDDEN to evaluate directly):**
$$\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}, \qquad 1^\infty, \qquad 0^0, \qquad \infty^0.$$
In all of these cases, the limit could be anything (finite, $\pm\infty$, or non-existent). You **must** rewrite algebraically first:
- $\infty - \infty$ with square roots (e.g. $n - \sqrt{n^2 - n}$): **multiply by the conjugate**.
- $\infty - \infty$ with powers (e.g. $n - \sqrt{n}$ or $n^4 - (-1)^n n^2$): **factor out the dominant term** and use **Theorem 6.6.1(3)**.
- $\infty / \infty$: **divide numerator and denominator by the fastest-growing term**.`,
          intuition: String.raw`Think of $\infty - \infty$ as a tug-of-war: $(n + 5) - n = 5$, $n^2 - n \to \infty$, and $n - n^2 \to -\infty$ all look like "$\infty - \infty$". Never cancel or subtract $\infty$ symbols.`,
          examFrequency: 'high',
          tags: ['indeterminate-forms', 'comparison-infinity', 'conjugate', 'factoring'],
        },
      ],
    },
    {
      id: 'ch6-sec-6-7',
      number: '6.7',
      title: 'Standard sequences (and sequences in $\\R^d$)',
      summary: [
        String.raw`**§6.7.1 Geometric sequence (Proposition 6.7.1):** $q^n \to 0$ if $|q| < 1$; $q^n \to 1$ if $q = 1$; $q^n \to \infty$ if $q > 1$; diverges (not to $\pm\infty$) if $q \le -1$.`,
        String.raw`**§6.7.2 $n$th roots (Proposition 6.7.2 & Corollary 6.7.3):** $\lim_{n \to \infty} \sqrt[n]{n} = 1$, and $\lim_{n \to \infty} \sqrt[n]{a} = 1$ for every $a > 0$.`,
        String.raw`**§6.7.3 The number $e$ (Lemmas 6.7.4–6.7.5 & Definition 6.7.6):** $a_n := (1 + 1/n)^n$ is strictly increasing and bounded above by $3$, so $e := \lim_{n \to \infty} (1 + 1/n)^n \in (2, 3]$ exists by Theorem 6.2.1.`,
        String.raw`**§6.7.4 Exponentials beat powers (Proposition 6.7.7):** For every $a > 1$ and $p > 0$ (and trivially all $p \in \R$), $\lim_{n \to \infty} \frac{n^p}{a^n} = 0$.`,
        String.raw`**Vectors in $\R^d$ (Proposition 6.7.8):** A sequence $(x^{(n)})$ in $(\R^d, \|\cdot\|_2)$ converges to $z$ iff each coordinate sequence $(x^{(n)}_i)$ converges to $z_i$.`,
      ],
      items: [
        {
          id: 'ch6-prop-6-7-1',
          number: 'Proposition 6.7.1',
          title: 'Standard limit of the geometric sequence $(q^n)$',
          kind: 'proposition',
          statement: String.raw`Let $q \in \R$. The sequence $(a_n)$ defined by $a_n := q^n$ for $n \in \N$:
- **converges to $0$** if $q \in (-1, 1)$,
- **converges to $1$** if $q = 1$,
- **diverges to $\infty$** if $q > 1$,
- **diverges, and not to $\infty$ or $-\infty$**, if $q \le -1$.`,
          intuition: String.raw`Multiplying repeatedly by a factor shrinks to $0$ when $|q| < 1$, stays constant at $1$, explodes to $\infty$ when $q > 1$, and oscillates with non-shrinking (or exploding) amplitude when $q \le -1$.`,
          proofOutline: String.raw`- **$q = 0$ and $q = 1$:** Constant sequences (for $n \ge 1$).
- **$q \in (0, 1)$:** $(q^n)$ is decreasing ($q^{n+1} = q \cdot q^n \le q^n$) and bounded below by $0$, so by **Theorem 6.2.2** $s := \lim q^n$ exists. By index shift (**Proposition 5.8.1**) and **Theorem 6.3.1(2)**, $s = \lim q^{n+1} = q \lim q^n = qs \implies (1 - q)s = 0 \implies s = 0$.
- **$q \in (-1, 0)$:** Squeeze $-|q|^n \le q^n \le |q|^n$ with $|q| \in (0, 1)$ via **Theorem 6.4.1**.
- **$q > 1$:** Write $q = 1 + b$ with $b > 0$. By Bernoulli's inequality, $q^n = (1 + b)^n \ge 1 + nb$. Given $M \in \R$, choose $N := \max(0, \lceil M/b \rceil)$; then for $n \ge N$, $q^n \ge 1 + nb > M$.
- **$q \le -1$:** Terms alternate sign with $|q^n| \ge 1$. Assuming convergence to $r$ (with $\eps = 1/2$) gives a contradiction on odd/even indices $2N$ and $2N + 1$; similarly rules out $\pm\infty$.`,
          examFrequency: 'high',
          tags: ['standard-limit', 'geometric-sequence', 'bernoulli'],
        },
        {
          id: 'ch6-prop-6-7-2',
          number: 'Proposition 6.7.2',
          title: 'Standard limit of $(\\sqrt[n]{n})$',
          kind: 'proposition',
          statement: String.raw`The sequence $(b_n)$ defined by $b_n := \sqrt[n]{n} = n^{1/n}$ (for $n \ge 1$) converges to $1$:
$$\lim_{n \to \infty} \sqrt[n]{n} = 1.$$`,
          intuition: String.raw`Taking an $n$th root crushes polynomial growth $n$ all the way down to $1$.`,
          proofOutline: String.raw`**Full Proof (binomial + Squeeze):**
1. For $n \ge 1$, $b_n \ge 1$, so write $b_n = 1 + d_n$ with $d_n \ge 0$. It suffices to show $\lim d_n = 0$.
2. For $n \ge 2$, the binomial theorem keeps the $k = 0$ and $k = 2$ terms:
$$n = (1 + d_n)^n = \sum_{k=0}^n \binom{n}{k} d_n^k \ge 1 + \binom{n}{2} d_n^2 = 1 + \frac{n(n-1)}{2} d_n^2.$$
3. Subtracting $1$ and dividing by $\frac{n(n-1)}{2}$ gives $0 \le d_n^2 \le \frac{2}{n}$ (since $n - 1 > 0$ cancels cleanly: $\frac{n-1}{n(n-1)/2} = \frac{2}{n}$), hence
$$0 \le d_n \le \sqrt{\frac{2}{n}}.$$
4. Since $\lim_{n \to \infty} \sqrt{2/n} = 0$ (**Example 5.4.2**, **Theorem 6.3.1(2),(5)**), the **Squeeze Theorem (Theorem 6.4.1)** yields $\lim_{n \to \infty} d_n = 0$, and therefore $\lim_{n \to \infty} b_n = 1$.`,
          examFrequency: 'high',
          tags: ['standard-limit', 'nth-root', 'binomial-theorem', 'squeeze-theorem'],
        },
        {
          id: 'ch6-cor-6-7-3',
          number: 'Corollary 6.7.3',
          title: 'Standard limit of $(\\sqrt[n]{a})$ for $a > 0$',
          kind: 'corollary',
          statement: String.raw`Let $a > 0$. Then the sequence $(b_n)$ defined by $b_n := \sqrt[n]{a} = a^{1/n}$ converges to $1$:
$$\lim_{n \to \infty} \sqrt[n]{a} = 1.$$`,
          intuition: String.raw`Any fixed positive constant $a$—whether $10^{100}$ or $10^{-100}$—gets pulled to $1$ under the $n$th root. Always cite **Corollary 6.7.3** (never "continuity of $a^x$")!`,
          proofOutline: String.raw`- **Case $a \ge 1$:** Choose $N \in \N$ with $N \ge a$. For all $n \ge N$, $1 \le a \le n$, so $1 \le \sqrt[n]{a} \le \sqrt[n]{n}$. By **Proposition 6.7.2** and the **Squeeze Theorem (Theorem 6.4.1)**, $\lim \sqrt[n]{a} = 1$.
- **Case $0 < a < 1$:** Then $1/a > 1$, so $\sqrt[n]{1/a} \to 1 \neq 0$ by the first case. By **Theorem 6.3.1(3)**, $\sqrt[n]{a} = 1 / \sqrt[n]{1/a} \to 1/1 = 1$.`,
          examFrequency: 'high',
          tags: ['standard-limit', 'nth-root', 'squeeze-theorem'],
        },
        {
          id: 'ch6-lem-6-7-4',
          number: 'Lemma 6.7.4',
          title: 'Monotonicity of $(1 + 1/n)^n$',
          kind: 'lemma',
          statement: String.raw`The sequence $(a_n)$ defined by $a_n := \left(1 + \frac{1}{n}\right)^n$ for $n \in \N \setminus \{0\}$ and $a_0 := 1$ is **strictly increasing**.`,
          intuition: String.raw`In the binomial expansion of $(1 + 1/n)^n$, raising $n$ to $n + 1$ adds one extra positive term *and* makes every existing factor $\frac{n - j}{n} = 1 - \frac{j}{n}$ strictly larger.`,
          proofOutline: String.raw`For $n \ge 1$, expand by the binomial theorem:
$$a_n = \sum_{k=0}^n \binom{n}{k}\frac{1}{n^k} = \sum_{k=0}^n \frac{1}{k!} \left(1 - \frac{0}{n}\right)\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{k-1}{n}\right).$$
For $a_{n+1}$, drop the positive $k = n + 1$ term to get a strict lower bound with $n + 1$ terms ($k = 0, \dots, n$). For each $k \in \{0, \dots, n\}$ and each $j \in \{1, \dots, k - 1\}$, we have $1 - \frac{j}{n+1} > 1 - \frac{j}{n} > 0$, so every term in the sum for $a_{n+1}$ is $\ge$ the corresponding term for $a_n$. Together with the dropped positive $(n+1)$th term, $a_{n+1} > a_n$. (And $a_0 = 1 < 2 = a_1$.)`,
          examFrequency: 'medium',
          tags: ['number-e', 'binomial-theorem', 'monotone'],
        },
        {
          id: 'ch6-lem-6-7-5',
          number: 'Lemma 6.7.5',
          title: 'Upper bound for $(1 + 1/n)^n$',
          kind: 'lemma',
          statement: String.raw`The sequence $(a_n)$ defined by $a_n := \left(1 + \frac{1}{n}\right)^n$ for $n \in \N \setminus \{0\}$ (and $a_0 := 1$) is **bounded from above by $3$**.`,
          intuition: String.raw`Every factor $\frac{n - j}{n}$ in the binomial expansion is $\le 1$, leaving $\sum_{k=0}^n \frac{1}{k!}$, which is dominated by $1 + \sum_{k=1}^n \frac{1}{2^{k-1}} \le 1 + 2 = 3$.`,
          proofOutline: String.raw`For $n \ge 1$, using $\frac{n - j}{n} \le 1$ and $k! \ge 2^{k-1}$ for all $k \ge 1$:
$$\begin{aligned} a_n &= \sum_{k=0}^n \frac{1}{k!}\frac{n}{n}\frac{n-1}{n}\cdots\frac{n-(k-1)}{n} \\ &\le \sum_{k=0}^n \frac{1}{k!} = 1 + \sum_{k=1}^n \frac{1}{k!} \le 1 + \sum_{k=1}^n \frac{1}{2^{k-1}} \\ &= 1 + \left(2 - \frac{1}{2^{n-1}}\right) < 3. \end{aligned}$$`,
          examFrequency: 'medium',
          tags: ['number-e', 'upper-bound', 'geometric-sum'],
        },
        {
          id: 'ch6-def-6-7-6',
          number: 'Definition 6.7.6',
          title: 'Standard limit corresponding to the number $e$',
          kind: 'definition',
          statement: String.raw`Since $n \mapsto \left(1 + \frac{1}{n}\right)^n$ is strictly increasing (**Lemma 6.7.4**) and bounded above by $3$ (**Lemma 6.7.5**), it converges by **Theorem 6.2.1**. We define Euler's number $e$ as this limit:
$$e := \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n.$$
*(In particular, since $a_1 = 2$ and $a_n \le 3$, we immediately know $2 < e \le 3$, so $e \neq 0$.)*`,
          intuition: String.raw`Notice the **plus** sign! On exams, watch out for variations like $(1 - 1/n)^n$: rewrite $\frac{n-1}{n} = \frac{1}{1 + \frac{1}{n-1}}$ to get $\lim (1 - 1/n)^n = \frac{1}{e}$, NOT $e$.`,
          examFrequency: 'high',
          tags: ['standard-limit', 'number-e', 'monotone-convergence'],
        },
        {
          id: 'ch6-prop-6-7-7',
          number: 'Proposition 6.7.7',
          title: 'Exponentials beat powers',
          kind: 'proposition',
          statement: String.raw`Let $a \in (1, \infty)$ and let $p \in (0, \infty)$. Then
$$\lim_{n \to \infty} \frac{n^p}{a^n} = 0.$$
*(Note: For $p \le 0$ and $a > 1$, the limit is also $0$ trivially since $0 < \frac{n^p}{a^n} \le \left(\frac{1}{a}\right)^n \to 0$ by Proposition 6.7.1 and Theorem 6.4.1, so $\lim_{n \to \infty} \frac{n^p}{a^n} = 0$ holds for all $p \in \R$ and $a > 1$.)*`,
          intuition: String.raw`No matter how tiny the exponential base $a > 1$ (e.g. $1.0001^n$) and how gigantic the exponent $p$ (e.g. $n^{1000}$), the exponential $a^n$ eventually crushes the power $n^p$. Also, flipping via **Proposition 6.6.2(2)** immediately gives $\lim_{n \to \infty} \frac{a^n}{n^p} = \infty$.`,
          proofOutline: String.raw`**Full Proof (binomial term $\binom{n}{M}$ + Squeeze):**
1. Write $a = 1 + b$ with $b := a - 1 > 0$. By the Archimedean property, choose $M \in \N$ with $M > p + 1$, and set $N := 2M$.
2. For all $n \ge N = 2M$, we have $n - M \ge \frac{n}{2}$, so keeping only the $k = M$ term in the binomial expansion gives
$$a^n = (1 + b)^n \ge \binom{n}{M} b^M = \frac{n(n-1)\cdots(n - M + 1)}{M!} b^M \ge \left(\frac{n}{2}\right)^M \frac{b^M}{M!}.$$
3. Since $M > p + 1$, we have $n^{p - M} < n^{-1} = \frac{1}{n}$ for $n \ge 1$, hence for all $n \ge N$,
$$0 < \frac{n^p}{a^n} \le \frac{2^M M!}{b^M} \cdot n^{p - M} < \frac{2^M M!}{b^M} \cdot \frac{1}{n}.$$
4. The right-hand side converges to $0$ (**Example 5.4.2**, **Theorem 6.3.1(2)**), so the **Squeeze Theorem (Theorem 6.4.1)** yields $\lim_{n \to \infty} \frac{n^p}{a^n} = 0$.`,
          examFrequency: 'high',
          tags: ['standard-limit', 'exponentials-beat-powers', 'binomial-theorem', 'squeeze-theorem'],
        },
        {
          id: 'ch6-prop-6-7-8',
          number: 'Proposition 6.7.8',
          title: 'Componentwise convergence in $(\\R^d, \\|\\cdot\\|_2)$',
          kind: 'proposition',
          statement: String.raw`Consider the metric space $(\R^d, \|\cdot\|_2)$. Let $z \in \R^d$ and let $x : \N \to \R^d$ be a sequence, denoted $(x^{(n)})$. Denote by $y_i$ the $i$th component of a vector $y \in \R^d$. Then $(x^{(n)})$ converges to $z$ in $(\R^d, \|\cdot\|_2)$ if and only if for all $i \in \{1, \dots, d\}$, the real-valued component sequence $(x^{(n)}_i)$ converges to $z_i$ in $\R$.`,
          intuition: String.raw`Convergence of a vector sequence in $\R^d$ reduces completely to $d$ separate Chapter 6 real-sequence limits! We put the sequence index in the *superscript* $x^{(n)}$ so subscripts $x^{(n)}_i$ can label coordinates.`,
          proofOutline: String.raw`Follows from the component-norm inequalities $|x^{(n)}_i - z_i| \le \|x^{(n)} - z\|_2 \le \sqrt{d} \max_{1 \le i \le d} |x^{(n)}_i - z_i|$ (or $\sum_{i=1}^d |x^{(n)}_i - z_i|$). Given $\eps > 0$, use $\eps / \sqrt{d}$ in each coordinate and take $N := \max(N_1, \dots, N_d)$.`,
          examFrequency: 'medium',
          tags: ['vector-sequences', 'componentwise', 'euclidean-norm'],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch6-ex-6-8-1',
      title: 'Boundedness in R vs. bounded above and below',
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'real-sequences-limits',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.1 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Prove **Proposition 6.1.4**: Let $a : \N \to \R$ be a sequence. Show that $a$ is **bounded** (in the sense of Definition 5.2.1) if and only if $a$ is both **bounded above** and **bounded below** (according to Definition 6.1.3).`,
      hint: String.raw`Recall Definition 5.2.1 in $(\R, |\cdot|)$: $\existstext q \in \R,\; \existstext M > 0,\; \foralltext n \in \N,\; |a_n - q| \le M$. For $(\Rightarrow)$, unpack $|a_n - q| \le M$ into two inequalities. For $(\Leftarrow)$, given $L \le a_n \le U$, center at $q := 0$ and make sure your chosen $M$ is **strictly positive** (even if $L = U = 0$)!`,
      skeleton: String.raw`**Direction ($\Rightarrow$):**
- Assume $a$ is bounded (Definition 5.2.1): obtain $q \in \R$ and $M > 0$ such that $|a_n - q| \le M$ for all $n \in \N$.
- Rewrite $|a_n - q| \le M$ as $q - M \le a_n \le q + M$.
- Identify the upper bound and lower bound to conclude $a$ is bounded above and below.

**Direction ($\Leftarrow$):**
- Assume $a$ is bounded above by $U \in \R$ and bounded below by $L \in \R$.
- Choose $q := 0 \in \R$ and $M := \max(|L|, |U|, 1) > 0$.
- Verify $|a_n - q| = |a_n| \le M$ for an arbitrary $n \in \N$.`,
      solution: String.raw`We prove both directions of the equivalence.

**($\Rightarrow$)** Assume that $a : \N \to \R$ is bounded according to **Definition 5.2.1**. Then there exist $q \in \R$ and $M > 0$ such that for all $n \in \N$,
$$|a_n - q| \le M.$$
Unpacking the absolute value, for every $n \in \N$ we have
$$q - M \le a_n \le q + M.$$
Thus $q + M \in \R$ is an upper bound for $a$ and $q - M \in \R$ is a lower bound for $a$ (**Definition 6.1.2**). Hence $a$ is both bounded above and bounded below (**Definition 6.1.3**).

**($\Leftarrow$)** Assume that $a : \N \to \R$ is both bounded above and bounded below according to **Definition 6.1.3**. Then there exist $L, U \in \R$ such that for all $n \in \N$,
$$L \le a_n \le U.$$
Choose $q := 0 \in \R$ and define
$$M := \max(|L|, |U|, 1).$$
Note that $M \ge 1 > 0$. Let $n \in \N$ be arbitrary.
- If $a_n \ge 0$, then $|a_n| = a_n \le U \le |U| \le M$.
- If $a_n < 0$, then $|a_n| = -a_n \le -L \le |L| \le M$.

In both cases, $|a_n - q| = |a_n| \le M$. Since $n \in \N$ was arbitrary, $a$ is bounded in the sense of **Definition 5.2.1**.`,
      theoremsUsed: ['Definition 5.2.1', 'Definition 6.1.2', 'Definition 6.1.3', 'Proposition 6.1.4'],
      commonMistakes: [
        String.raw`Choosing $M := \max(|L|, |U|)$ without ensuring $M > 0$: if $a_n = 0$ for all $n$ and $L = U = 0$, then $\max(|L|, |U|) = 0$, violating $M > 0$ in Definition 5.2.1.`,
        String.raw`Using $M := \max(L, U)$ instead of taking absolute values (fails when $L = -100$ and $U = 1$).`,
      ],
    },
    {
      id: 'ch6-ex-6-8-3',
      title: 'Reciprocal characterization of divergence to infinity',
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'divergence-quantifiers',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.3 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove item (2) of **Proposition 6.6.2**: Let $b : \N \to (0, \infty)$ be a real-valued sequence taking only strictly positive values. Show that
$$\lim_{n \to \infty} b_n = \infty \iff \lim_{n \to \infty} \frac{1}{b_n} = 0.$$`,
      hint: String.raw`Unpack **Definition 6.5.1** ($\foralltext M \in \R$) and the $\eps$-$N$ definition of convergence ($\foralltext \eps > 0$). Watch the subtle trap in the $(\Leftarrow)$ direction: $M \in \R$ can be **negative or zero**, so you CANNOT set $\eps := 1/M$ directly! Use $\eps := 1/\max(M, 1) > 0$.`,
      skeleton: String.raw`**Direction ($\Rightarrow$):**
- Assume $\lim_{n \to \infty} b_n = \infty$. Let $\eps > 0$ be arbitrary.
- Apply Definition 6.5.1 with $M := 1/\eps \in \R$ to get $N \in \N$.
- For $n \ge N$, use $b_n > 1/\eps$ and $b_n > 0$ to deduce $|1/b_n - 0| < \eps$.

**Direction ($\Leftarrow$):**
- Assume $\lim_{n \to \infty} 1/b_n = 0$. Let $M \in \R$ be arbitrary.
- Define $\eps := \frac{1}{\max(M, 1)} > 0$ (valid for ALL $M \in \R$, including $M \le 0$).
- Obtain $N \in \N$ from $1/b_n \to 0$.
- For $n \ge N$, use $0 < 1/b_n < \eps$ (since $b_n > 0$) to conclude $b_n > \max(M, 1) \ge M$.`,
      solution: String.raw`We prove both implications directly from the definitions.

**($\Rightarrow$)** Assume that $\lim_{n \to \infty} b_n = \infty$. We want to show that
$$\foralltext \eps > 0,\; \existstext N \in \N,\; \foralltext n \ge N,\; \left|\frac{1}{b_n} - 0\right| < \eps.$$
Let $\eps > 0$ be arbitrary, and set $M := \frac{1}{\eps} \in \R$. By **Definition 6.5.1**, there exists $N \in \N$ such that for all $n \ge N$, $b_n > M = \frac{1}{\eps}$.

Choose this same $N \in \N$, and let $n \ge N$. Since $b_n > 0$ and $\eps > 0$, multiplying $b_n > \frac{1}{\eps}$ by $\frac{\eps}{b_n} > 0$ yields $\frac{1}{b_n} < \eps$. Again since $b_n > 0$, we have $\frac{1}{b_n} > 0$, so
$$\left|\frac{1}{b_n} - 0\right| = \frac{1}{b_n} < \eps.$$
Hence $\lim_{n \to \infty} \frac{1}{b_n} = 0$.

**($\Leftarrow$)** Assume that $\lim_{n \to \infty} \frac{1}{b_n} = 0$. We want to show that
$$\foralltext M \in \R,\; \existstext N \in \N,\; \foralltext n \ge N,\; b_n > M.$$
Let $M \in \R$ be arbitrary. Define
$$\eps := \frac{1}{\max(M, 1)}.$$
Since $\max(M, 1) \ge 1 > 0$, we have $\eps > 0$. Because $\lim_{n \to \infty} \frac{1}{b_n} = 0$, there exists $N \in \N$ such that for all $n \ge N$,
$$\left|\frac{1}{b_n} - 0\right| < \eps.$$
Choose this same $N \in \N$, and let $n \ge N$. Because $b_n > 0$, we have $0 < \frac{1}{b_n} = \left|\frac{1}{b_n} - 0\right| < \frac{1}{\max(M, 1)}$. Taking reciprocals (preserving order since both sides are positive) gives
$$b_n > \max(M, 1) \ge M.$$
By **Definition 6.5.1**, $\lim_{n \to \infty} b_n = \infty$.`,
      theoremsUsed: ['Definition 6.5.1', 'Proposition 6.6.2'],
      commonMistakes: [
        String.raw`Setting $\eps := 1/M$ in the $(\Leftarrow)$ proof without handling $M \le 0$ (where $1/M$ is undefined or negative, violating $\eps > 0$).`,
        String.raw`Forgetting to use the hypothesis $b_n > 0$ when dropping absolute values ($|1/b_n| = 1/b_n$) and when taking reciprocals.`,
      ],
    },
    {
      id: 'ch6-ex-6-8-4',
      title: 'Divergence to minus infinity implies bounded above',
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'divergence-quantifiers',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.4 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove the second statement of **Proposition 6.5.2**: Let $b : \N \to \R$ be a sequence such that $\lim_{n \to \infty} b_n = -\infty$. Prove that $(b_n)$ is **bounded from above**.`,
      hint: String.raw`Pick ANY concrete threshold $M \in \R$ in Definition 6.5.1 (e.g., $M := 0$) to control the infinite tail $n \ge N$. Only finitely many terms ($n = 0, 1, \dots, N - 1$) remain outside the tail—take the maximum over those terms together with $0$!`,
      skeleton: String.raw`- Goal: Show $\existstext U \in \R,\; \foralltext n \in \N,\; b_n \le U$.
- Apply **Definition 6.5.1** to $\lim_{n \to \infty} b_n = -\infty$ with $M := 0$ to obtain $N \in \N$ such that $b_n < 0$ for all $n \ge N$.
- Define $U := \max(\{0\} \cup \{b_k \mid 0 \le k < N\})$ (finite, nonempty set, so the maximum exists in $\R$).
- Let $n \in \N$ be arbitrary and split into two cases: $n < N$ and $n \ge N$. Conclude $b_n \le U$ in both cases.`,
      solution: String.raw`We must show that there exists $U \in \R$ such that $b_n \le U$ for all $n \in \N$ (**Definitions 6.1.2 & 6.1.3**).

Since $\lim_{n \to \infty} b_n = -\infty$, we apply **Definition 6.5.1** with the choice $M := 0 \in \R$. This gives an $N \in \N$ such that for all $n \ge N$,
$$b_n < 0.$$
Now consider the finite, nonempty set
$$S := \{0\} \cup \{b_k \mid k \in \N,\; k < N\} \subset \R,$$
and define
$$U := \max(S) \in \R.$$
*(Note: Including $0$ ensures $S$ is nonempty even in the edge case $N = 0$.)*

Let $n \in \N$ be arbitrary. We distinguish two cases:
- **Case 1 ($n < N$):** Then $b_n \in S$, so $b_n \le \max(S) = U$.
- **Case 2 ($n \ge N$):** By our choice of $N$, $b_n < 0$, and since $0 \in S$, we have $0 \le \max(S) = U$, so $b_n < 0 \le U$.

In both cases, $b_n \le U$. Therefore $U$ is an upper bound for $(b_n)$, which means $(b_n)$ is bounded from above.`,
      theoremsUsed: ['Definition 6.1.2', 'Definition 6.1.3', 'Definition 6.5.1', 'Proposition 6.5.2'],
      commonMistakes: [
        String.raw`Writing $U := \max\{b_0, b_1, \dots, b_{N-1}\}$ without handling the edge case $N = 0$ (where $\{b_k \mid k < 0\}$ is empty) or forgetting to include the tail bound $0$ inside the $\max$.`,
        String.raw`Claiming $b_n \le b_0$ for all $n \in \N$ (a sequence diverging to $-\infty$ does NOT have to be decreasing!).`,
      ],
    },
    {
      id: 'ch6-ex-6-8-5',
      title: "Recursive sequence (Heron's method for square root of 2)",
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'real-sequences-limits',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.5 (Orange)',
      difficulty: 'challenging',
      problem: String.raw`Define the sequence $x : \N \to \R$ recursively by
$$x_{n+1} := \frac{2 + x_n^2}{2x_n} \qquad \text{for } n \in \N,$$
with $x_0 := 2$. Prove that the sequence $(x_n)$ converges and determine its limit.`,
      hint: String.raw`Use **Template 6.2** (Monotone Convergence Theorem)! First compute $x_0 = 2, x_1 = 3/2, x_2 = 17/12$: it looks decreasing toward $\sqrt{2}$. Show $x_n \ge \sqrt{2}$ for all $n \in \N$ by induction using the algebraic identity $x_{n+1} - \sqrt{2} = \frac{(x_n - \sqrt{2})^2}{2x_n}$. Then check $x_{n+1} - x_n = \frac{2 - x_n^2}{2x_n} \le 0$.`,
      skeleton: String.raw`1. **Lower bound & positivity by induction:** Prove $x_n \ge \sqrt{2}$ (hence $x_n > 0$, so $x_{n+1}$ is well-defined) for all $n \in \N$:
   - Base case $n = 0$: $x_0 = 2 \ge \sqrt{2}$.
   - Inductive step: From $x_n \ge \sqrt{2} > 0$, simplify $x_{n+1} - \sqrt{2} = \frac{(x_n - \sqrt{2})^2}{2x_n} \ge 0$.
2. **Monotonicity (decreasing):** For every $n \in \N$, compute $x_{n+1} - x_n = \frac{2 - x_n^2}{2x_n}$ and use $x_n \ge \sqrt{2} \implies x_n^2 \ge 2$ to get $x_{n+1} \le x_n$.
3. **Convergence:** Apply **Theorem 6.2.2** to conclude $L := \lim_{n \to \infty} x_n \in \R$ exists, with $L = \inf_{n \in \N} x_n \ge \sqrt{2} > 0$.
4. **Determine $L$:** Use **Proposition 5.8.1** (index shift) and **Theorem 6.3.1(1)–(4)** (explicitly noting $2L \neq 0$!) to obtain $L = \frac{2 + L^2}{2L}$, solve for $L^2 = 2$, and use $L \ge \sqrt{2} > 0$ to select $L = \sqrt{2}$.`,
      solution: String.raw`**Step 1: $(x_n)$ is well-defined and bounded below by $\sqrt{2}$.**
We prove by induction on $n \in \N$ that $x_n \ge \sqrt{2}$ (which also ensures $x_n > 0$, so division by $2x_n$ is always valid).
- *Base case ($n = 0$):* $x_0 = 2 > \sqrt{2}$ since $2^2 = 4 > 2$.
- *Inductive step:* Suppose $x_n \ge \sqrt{2}$ for some $n \in \N$. Since $x_n > 0$, $x_{n+1}$ is well-defined and
$$x_{n+1} - \sqrt{2} = \frac{2 + x_n^2}{2x_n} - \sqrt{2} = \frac{x_n^2 - 2\sqrt{2}\,x_n + 2}{2x_n} = \frac{(x_n - \sqrt{2})^2}{2x_n} \ge 0.$$
Thus $x_{n+1} \ge \sqrt{2}$.

By induction, $x_n \ge \sqrt{2}$ for all $n \in \N$. In particular, $(x_n)$ is bounded from below by $\sqrt{2}$ (**Definition 6.1.3**).

**Step 2: $(x_n)$ is decreasing.**
Let $n \in \N$ be arbitrary. Since $x_n \ge \sqrt{2} > 0$, we have $x_n^2 \ge 2$, and hence
$$x_{n+1} - x_n = \frac{2 + x_n^2}{2x_n} - x_n = \frac{2 - x_n^2}{2x_n} \le 0.$$
Therefore $x_{n+1} \le x_n$ for all $n \in \N$, so $(x_n)$ is decreasing (**Definition 6.1.1**).

**Step 3: Convergence.**
Because $(x_n)$ is decreasing and bounded from below by $\sqrt{2}$, **Theorem 6.2.2** implies that $(x_n)$ converges and
$$L := \lim_{n \to \infty} x_n = \inf_{n \in \N} x_n \ge \sqrt{2} > 0.$$

**Step 4: Computing the limit $L$.**
By **Proposition 5.8.1** (index shift), $\lim_{n \to \infty} x_{n+1} = L$. By **Proposition 5.4.1** and **Theorem 6.3.1(1),(2),(4)**,
$$\lim_{n \to \infty} (2 + x_n^2) = 2 + L^2 \quad \text{and} \quad \lim_{n \to \infty} (2x_n) = 2L.$$
Since $L \ge \sqrt{2} > 0$, we have $2L \neq 0$, so **Theorem 6.3.1(3)** (quotient law) applies and yields
$$L = \lim_{n \to \infty} x_{n+1} = \lim_{n \to \infty} \frac{2 + x_n^2}{2x_n} = \frac{2 + L^2}{2L}.$$
Multiplying both sides by $2L$ gives $2L^2 = 2 + L^2$, so $L^2 = 2$. Because $L \ge \sqrt{2} > 0$, we reject $-\sqrt{2}$ and conclude that
$$\lim_{n \to \infty} x_n = \sqrt{2}.$$`,
      theoremsUsed: [
        'Definition 6.1.1',
        'Definition 6.1.3',
        'Theorem 6.2.2',
        'Proposition 5.4.1',
        'Proposition 5.8.1',
        'Theorem 6.3.1(1)–(4)',
      ],
      commonMistakes: [
        String.raw`Passing to the limit $L = \frac{2 + L^2}{2L}$ **before** proving $(x_n)$ converges.`,
        String.raw`Applying Theorem 6.3.1(3) without proving $2L \neq 0$ (which follows cleanly from $L = \inf x_n \ge \sqrt{2} > 0$).`,
        String.raw`Forgetting to explain why $L = -\sqrt{2}$ is excluded from $L^2 = 2$.`,
      ],
    },
    {
      id: 'ch6-ex-6-8-7',
      title: 'Recursive sequence with arbitrary sine factor',
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'real-sequences-limits',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.7 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Let $a : \N \to \R$ be an arbitrary sequence. Define the sequence $b : \N \to \R$ recursively by
$$b_{n+1} := \sin^2(a_n)\,b_n \qquad \text{for } n \in \N,$$
with $b_0 := 10$. Prove that the sequence $b$ converges.`,
      hint: String.raw`Notice that $(a_n)$ is completely unknown, so you CANNOT find a closed formula for $b_n$ or compute its limit! Instead, use **Theorem 6.2.2** (Monotone Convergence Theorem): use $0 \le \sin^2(a_n) \le 1$ to show first by induction that $b_n \ge 0$, and then that $b_{n+1} \le b_n$.`,
      skeleton: String.raw`1. **Lower bound by induction:** Prove $b_n \ge 0$ for all $n \in \N$.
   - Base case: $b_0 = 10 \ge 0$.
   - Inductive step: Assume $b_n \ge 0$. Since $\sin^2(a_n) \ge 0$, conclude $b_{n+1} = \sin^2(a_n) b_n \ge 0$.
2. **Decreasing:** Let $n \in \N$. Since $\sin^2(a_n) \le 1$ and $b_n \ge 0$, multiply both sides by $b_n$ to get $b_{n+1} = \sin^2(a_n) b_n \le b_n$.
3. **Conclusion:** Apply **Theorem 6.2.2** to conclude that $(b_n)$ converges.`,
      solution: String.raw`We show that $(b_n)$ is bounded from below and decreasing, and then apply the Monotone Convergence Theorem.

**Step 1: $(b_n)$ is bounded from below by $0$.**
We prove by induction on $n \in \N$ that $b_n \ge 0$.
- *Base case ($n = 0$):* $b_0 = 10 \ge 0$.
- *Inductive step:* Assume $b_n \ge 0$ for some $n \in \N$. Since $\sin(a_n) \in \R$, we have $\sin^2(a_n) \ge 0$, and therefore
$$b_{n+1} = \sin^2(a_n)\,b_n \ge 0.$$

By induction, $b_n \ge 0$ for all $n \in \N$, so $(b_n)$ is bounded from below by $0$ (**Definition 6.1.3**).

**Step 2: $(b_n)$ is decreasing.**
Let $n \in \N$ be arbitrary. Because $-1 \le \sin(a_n) \le 1$, it follows that $0 \le \sin^2(a_n) \le 1$. Multiplying $\sin^2(a_n) \le 1$ by the nonnegative number $b_n \ge 0$ preserves the inequality:
$$b_{n+1} = \sin^2(a_n)\,b_n \le 1 \cdot b_n = b_n.$$
Hence $(b_n)$ is decreasing (**Definition 6.1.1**).

**Step 3: Convergence.**
Since $(b_n)$ is decreasing and bounded from below, **Theorem 6.2.2** guarantees that the sequence $b$ converges.`,
      theoremsUsed: ['Definition 6.1.1', 'Definition 6.1.3', 'Theorem 6.2.2'],
      commonMistakes: [
        String.raw`Multiplying $\sin^2(a_n) \le 1$ by $b_n$ **without** first proving $b_n \ge 0$ (multiplying an inequality by a negative number flips the inequality!).`,
        String.raw`Claiming $\lim_{n \to \infty} b_n = 0$: this is FALSE in general! For instance, if $a_n = \frac{\pi}{2}$ for all $n$, then $\sin^2(a_n) = 1$, so $b_n = 10$ for all $n$ and $\lim_{n \to \infty} b_n = 10$.`,
      ],
    },
    {
      id: 'ch6-ex-6-8-8',
      title: 'Comprehensive limit classification (7 exam-style sequences)',
      chapterIds: [6],
      primaryChapter: 6,
      theme: 'real-sequences-limits',
      sourceType: 'lecture-notes',
      sourceLabel: 'Exercise 6.8.8 (Orange)',
      difficulty: 'challenging',
      problem: String.raw`Determine whether each of the following sequences converges, diverges to $\infty$, diverges to $-\infty$, or diverges in a different way. In case the sequence converges, determine its limit (justifying every step with exact Chapter 5–6 results).`,
      subparts: [
        {
          label: 'a',
          prompt: String.raw`$a_n := \dfrac{2n^{3 + 1/n} + 4n + 7}{5n^3 + 2n + 3}$`,
          hint: String.raw`Notice $n^{3 + 1/n} = n^3 \cdot n^{1/n} = n^3 \sqrt[n]{n}$. Divide numerator and denominator by $n^3$ (for $n \ge 1$), check the denominator converges to $5 \neq 0$, and use Proposition 6.7.2 + Example 5.4.2.`,
          skeleton: String.raw`- For $n \ge 1$, divide numerator and denominator by $n^3$: $a_n = \frac{2\sqrt[n]{n} + 4/n^2 + 7/n^3}{5 + 2/n^2 + 3/n^3}$.
- Compute denominator limit ($5 \neq 0$) using Proposition 5.4.1, Example 5.4.2, Theorem 6.3.1(1),(2),(4).
- Compute numerator limit ($2$) using Proposition 6.7.2, Example 5.4.2, Theorem 6.3.1(1),(2),(4).
- Apply Theorem 6.3.1(3) (and Proposition 5.8.1) to conclude convergence to $2/5$.`,
          solution: String.raw`For all $n \ge 1$, we have $n^{3 + 1/n} = n^3 \sqrt[n]{n}$. Dividing numerator and denominator by $n^3 > 0$ gives
$$a_n = \frac{2\sqrt[n]{n} + 4\left(\frac{1}{n}\right)^2 + 7\left(\frac{1}{n}\right)^3}{5 + 2\left(\frac{1}{n}\right)^2 + 3\left(\frac{1}{n}\right)^3}.$$
We know $\lim_{n \to \infty} \frac{1}{n} = 0$ (**Example 5.4.2**), $\lim_{n \to \infty} \sqrt[n]{n} = 1$ (**Proposition 6.7.2**), and constant sequences converge to themselves (**Proposition 5.4.1**).

By **Theorem 6.3.1(1),(2),(4)** (reading backwards), the denominator converges to
$$\lim_{n \to \infty} \left(5 + 2\left(\frac{1}{n}\right)^2 + 3\left(\frac{1}{n}\right)^3\right) = 5 + 2 \cdot 0^2 + 3 \cdot 0^3 = 5 \neq 0,$$
and the numerator converges to
$$\lim_{n \to \infty} \left(2\sqrt[n]{n} + 4\left(\frac{1}{n}\right)^2 + 7\left(\frac{1}{n}\right)^3\right) = 2 \cdot 1 + 4 \cdot 0^2 + 7 \cdot 0^3 = 2.$$
Since the denominator limit is $5 \neq 0$, **Theorem 6.3.1(3)** (and **Proposition 5.8.1**, as $n \ge 1$) implies that $(a_n)$ **converges** and $\lim_{n \to \infty} a_n = \dfrac{2}{5}$.`,
        },
        {
          label: 'b',
          prompt: String.raw`$b_n := n - \sqrt{n^2 - n}$`,
          hint: String.raw`This is an $\infty - \infty$ form! Multiply and divide by the conjugate $n + \sqrt{n^2 - n}$ (for $n \ge 1$), then divide numerator and denominator by $n = \sqrt{n^2} > 0$. Keep the **$+$** sign in the denominator and check $1 - 1/n \ge 0$ for Theorem 6.3.1(5)!`,
          skeleton: String.raw`- For $n \ge 1$, rationalize: $b_n = \frac{n}{n + \sqrt{n^2 - n}} = \frac{1}{1 + \sqrt{1 - 1/n}}$ (using $n = \sqrt{n^2}$ for $n \ge 1$).
- Verify $1 - 1/n \ge 0$ for $n \ge 1$ so Theorem 6.3.1(5) applies to $\sqrt{1 - 1/n} \to 1$.
- Verify denominator limit is $1 + 1 = 2 \neq 0$.
- Apply Theorem 6.3.1(3) (and Proposition 5.8.1) to conclude convergence to $1/2$.`,
          solution: String.raw`For $n \ge 1$, $n^2 - n = n(n - 1) \ge 0$ and $n + \sqrt{n^2 - n} > 0$. Multiplying and dividing by the conjugate gives
$$b_n = \frac{\left(n - \sqrt{n^2 - n}\right)\left(n + \sqrt{n^2 - n}\right)}{n + \sqrt{n^2 - n}} = \frac{n^2 - (n^2 - n)}{n + \sqrt{n^2 - n}} = \frac{n}{n + \sqrt{n^2 - n}}.$$
Since $n \ge 1 > 0$, we have $n = \sqrt{n^2}$, so dividing numerator and denominator by $n$ yields
$$b_n = \frac{1}{1 + \sqrt{1 - \frac{1}{n}}}.$$
By **Proposition 5.4.1**, **Example 5.4.2**, and **Theorem 6.3.1(1),(2)**, $\lim_{n \to \infty} (1 - \frac{1}{n}) = 1 - 0 = 1$. Since $1 - \frac{1}{n} \ge 0$ for all $n \ge 1$, **Theorem 6.3.1(5)** ($k = 2$) gives $\lim_{n \to \infty} \sqrt{1 - \frac{1}{n}} = \sqrt{1} = 1$. Hence by **Theorem 6.3.1(1)**, the denominator converges to
$$\lim_{n \to \infty} \left(1 + \sqrt{1 - \frac{1}{n}}\right) = 1 + 1 = 2 \neq 0.$$
By **Theorem 6.3.1(3)** and **Proposition 5.8.1**, $(b_n)$ **converges** and $\lim_{n \to \infty} b_n = \dfrac{1}{2}$.`,
        },
        {
          label: 'c',
          prompt: String.raw`$c_n := (-1)^n 7^n$`,
          hint: String.raw`Do NOT try to split $\lim (-1)^n \cdot \lim 7^n$! Combine the powers into a single geometric sequence $q^n$ and apply Proposition 6.7.1 directly.`,
          skeleton: String.raw`- Rewrite $c_n = (-1)^n 7^n = (-7)^n$.
- Identify $q := -7 \le -1$.
- Cite **Proposition 6.7.1** to conclude $(c_n)$ diverges, and not to $\infty$ or $-\infty$.`,
          solution: String.raw`For every $n \in \N$, we rewrite
$$c_n = (-1)^n 7^n = (-7)^n.$$
This is a geometric sequence $q^n$ with $q := -7 \le -1$. By **Proposition 6.7.1**, the sequence $(c_n)$ **diverges, and not to $\infty$ or $-\infty$** (it oscillates in sign with unbounded magnitude).`,
        },
        {
          label: 'd',
          prompt: String.raw`$d_n := \dfrac{3^n + 7^n}{7^n + 5n^4}$`,
          hint: String.raw`The fastest-growing term is $7^n$ (exponentials beat powers!). Divide numerator and denominator by $7^n > 0$ to obtain $(3/7)^n$ (Proposition 6.7.1) and $n^4 / 7^n$ (Proposition 6.7.7).`,
          skeleton: String.raw`- Divide numerator and denominator by $7^n > 0$: $d_n = \frac{(3/7)^n + 1}{1 + 5 \cdot \frac{n^4}{7^n}}$.
- By **Proposition 6.7.1** ($q = 3/7 \in (-1,1)$), $(3/7)^n \to 0$.
- By **Proposition 6.7.7** ($a = 7 > 1, p = 4 > 0$), $n^4 / 7^n \to 0$.
- Verify denominator limit is $1 \neq 0$ and apply **Theorem 6.3.1(1),(2),(3)** to conclude convergence to $1$.`,
          solution: String.raw`For all $n \in \N$, dividing numerator and denominator by $7^n > 0$ gives
$$d_n = \frac{\left(\frac{3}{7}\right)^n + 1}{1 + 5 \cdot \frac{n^4}{7^n}}.$$
- Since $q := \frac{3}{7} \in (-1, 1)$, **Proposition 6.7.1** gives $\lim_{n \to \infty} \left(\frac{3}{7}\right)^n = 0$.
- Since $a := 7 \in (1, \infty)$ and $p := 4 \in (0, \infty)$, **Proposition 6.7.7** gives $\lim_{n \to \infty} \frac{n^4}{7^n} = 0$.

By **Proposition 5.4.1** and **Theorem 6.3.1(1),(2)**, the denominator converges to
$$\lim_{n \to \infty} \left(1 + 5 \cdot \frac{n^4}{7^n}\right) = 1 + 5 \cdot 0 = 1 \neq 0,$$
and the numerator converges to $0 + 1 = 1$. By **Theorem 6.3.1(3)**, $(d_n)$ **converges** and $\lim_{n \to \infty} d_n = \dfrac{1}{1} = 1$.`,
        },
        {
          label: 'e',
          prompt: String.raw`$e_n := \sqrt[3n]{2 + n^2}$`,
          hint: String.raw`Use the **Squeeze Theorem (Theorem 6.4.1)**! Trap $2 + n^2$ between $n^2$ and $2n^2$—carefully noting the threshold **$n \ge 2$** (since $2 + n^2 \le 2n^2$ fails for $n = 0, 1$). Evaluate $(2^{1/3})^{1/n} \to 1$ via **Corollary 6.7.3** (NOT continuity!).`,
          skeleton: String.raw`- State the pointwise inequality for all $n \ge 2$: $n^2 \le 2 + n^2 \le 2n^2$.
- Since $x \mapsto x^{1/(3n)}$ is increasing on $[0, \infty)$ ($n \ge 1$), deduce $(\sqrt[n]{n})^{2/3} \le e_n \le \sqrt[n]{2^{1/3}} \cdot (\sqrt[n]{n})^{2/3}$ for all $n \ge 2$.
- Evaluate lower limit $= 1$ via Proposition 6.7.2 + Theorem 6.3.1(4),(5).
- Evaluate upper limit $= 1 \cdot 1 = 1$ via Corollary 6.7.3 ($a = 2^{1/3} > 0$) + Theorem 6.3.1(2).
- Invoke **Theorem 6.4.1** ($N = 2$) to conclude $\lim e_n = 1$.`,
          solution: String.raw`For all $n \ge 2$, we have $2 \le n^2$, and hence
$$n^2 \le 2 + n^2 \le 2n^2.$$
Because the map $x \mapsto x^{1/(3n)}$ is increasing on $[0, \infty)$ for every $n \ge 1$, raising each side to the power $\frac{1}{3n}$ yields, for all $n \ge 2$,
$$\left(\sqrt[n]{n}\right)^{2/3} = \left(n^2\right)^{1/(3n)} \le e_n \le \left(2n^2\right)^{1/(3n)} = \sqrt[n]{2^{1/3}} \cdot \left(\sqrt[n]{n}\right)^{2/3}.$$
We evaluate the lower and upper bounding sequences separately:
- By **Proposition 6.7.2**, $\lim_{n \to \infty} \sqrt[n]{n} = 1$. By **Theorem 6.3.1(4)** ($m = 2$), $\lim_{n \to \infty} (\sqrt[n]{n})^2 = 1^2 = 1$. Since $(\sqrt[n]{n})^2 \ge 0$, **Theorem 6.3.1(5)** ($k = 3$) gives
$$\lim_{n \to \infty} \left(\sqrt[n]{n}\right)^{2/3} = 1^{1/3} = 1.$$
- Since $2^{1/3} > 0$, **Corollary 6.7.3** gives $\lim_{n \to \infty} \sqrt[n]{2^{1/3}} = 1$. By **Theorem 6.3.1(2)**, the upper bound also converges to $1 \cdot 1 = 1$.

By the **Squeeze Theorem (Theorem 6.4.1)** with $N := 2$, $(e_n)$ **converges** and $\lim_{n \to \infty} e_n = 1$.`,
        },
        {
          label: 'f',
          prompt: String.raw`$f_n := n^4 - (-1)^n n^2$`,
          hint: String.raw`Do NOT divide by $n^4$ and apply Theorem 6.3.1(3) (the denominator $1/n^4 \to 0$)! Instead, factor out $n^4$: $f_n = \lambda_n n^4$ where $\lambda_n = 1 - \frac{(-1)^n}{n^2} \ge \frac{3}{4} > 0$ for $n \ge 2$. Show $n^4 \to \infty$ via Proposition 6.6.2(2), then apply **Theorem 6.6.1(3)**.`,
          skeleton: String.raw`- For $n \ge 2$, factor $f_n = \lambda_n n^4$ with $\lambda_n := 1 - \frac{(-1)^n}{n^2}$.
- Bound $\lambda_n \ge 1 - \frac{1}{n^2} \ge 1 - \frac{1}{4} = \frac{3}{4} > 0$ for all $n \ge 2$.
- Show $\lim n^4 = \infty$ using $n^4 > 0$, $\lim (1/n^4) = 0$ (Example 5.4.2 + Theorem 6.3.1(4)), and **Proposition 6.6.2(2)**.
- Apply **Theorem 6.6.1(3)** (and Proposition 5.8.1 for $n \ge 2$) to conclude $\lim f_n = \infty$.`,
          solution: String.raw`For all $n \ge 2$, we factor out the dominant term $n^4$:
$$f_n = \lambda_n \, n^4, \qquad \text{where } \lambda_n := 1 - \frac{(-1)^n}{n^2}.$$
First, for every $n \ge 2$, since $(-1)^n \le 1$ and $n^2 \ge 4$, we have
$$\lambda_n = 1 - \frac{(-1)^n}{n^2} \ge 1 - \frac{1}{n^2} \ge 1 - \frac{1}{4} = \frac{3}{4} > 0.$$
Thus the shifted sequence $(\lambda_{n+2})$ is bounded below by $\mu := \frac{3}{4} > 0$.

Second, for $n \ge 1$, $n^4 > 0$ and by **Example 5.4.2** and **Theorem 6.3.1(4)** ($m = 4$),
$$\lim_{n \to \infty} \frac{1}{n^4} = \left(\lim_{n \to \infty} \frac{1}{n}\right)^4 = 0^4 = 0.$$
By **Proposition 6.6.2(2)**, it follows that $\lim_{n \to \infty} n^4 = \infty$.

Applying **Theorem 6.6.1(3)** (to the tail $n \ge 2$, using **Proposition 5.8.1** / Definition 6.5.1), we conclude that $\lim_{n \to \infty} f_n = \infty$, i.e., $(f_n)$ **diverges to $\infty$**.`,
        },
        {
          label: 'g',
          prompt: String.raw`$g_n := \left(1 - \dfrac{1}{n}\right)^n$`,
          hint: String.raw`Trap alert: **Definition 6.7.6** has a **plus** sign! For $n \ge 2$, rewrite $1 - \frac{1}{n} = \frac{n - 1}{n} = \frac{1}{\frac{n}{n - 1}} = \frac{1}{1 + \frac{1}{n - 1}}$, peel off one factor so the exponent matches $n - 1$, and apply Definition 6.7.6 + Proposition 5.8.1.`,
          skeleton: String.raw`- For $n \ge 2$, rewrite $g_n = \frac{1}{\left(1 + \frac{1}{n-1}\right)^{n-1}\left(1 + \frac{1}{n-1}\right)}$.
- By **Definition 6.7.6** and **Proposition 5.8.1**, $\lim (1 + \frac{1}{n-1})^{n-1} = e$.
- By **Example 5.4.2**, **Proposition 5.8.1**, and **Theorem 6.3.1(1)**, $\lim (1 + \frac{1}{n-1}) = 1$.
- By **Theorem 6.3.1(2)**, the denominator converges to $e \cdot 1 = e \neq 0$ (since $e > 2$).
- By **Theorem 6.3.1(3)** and **Proposition 5.8.1**, conclude convergence to $1/e$.`,
          solution: String.raw`For all $n \ge 2$, we have $\frac{n - 1}{n} > 0$, so we can invert and rewrite
$$g_n = \left(\frac{n - 1}{n}\right)^n = \frac{1}{\left(\frac{n}{n - 1}\right)^n} = \frac{1}{\left(1 + \frac{1}{n - 1}\right)^n} = \frac{1}{\left(1 + \frac{1}{n - 1}\right)^{n - 1}\left(1 + \frac{1}{n - 1}\right)}.$$
By **Definition 6.7.6** and **Proposition 5.8.1** (index shift $k = n - 1$),
$$\lim_{n \to \infty} \left(1 + \frac{1}{n - 1}\right)^{n - 1} = e.$$
By **Proposition 5.4.1**, **Example 5.4.2**, **Proposition 5.8.1**, and **Theorem 6.3.1(1)**,
$$\lim_{n \to \infty} \left(1 + \frac{1}{n - 1}\right) = 1 + 0 = 1.$$
Therefore, by **Theorem 6.3.1(2)**, the denominator converges to $e \cdot 1 = e$. Since $(1 + 1/k)^k$ is strictly increasing (**Lemma 6.7.4**) with first term $2$, we have $e > 2 > 0$, so $e \neq 0$. Applying **Theorem 6.3.1(3)** and **Proposition 5.8.1**, we conclude that $(g_n)$ **converges** and
$$\lim_{n \to \infty} g_n = \frac{1}{e}.$$`,
        },
      ],
      theoremsUsed: [
        'Proposition 5.4.1',
        'Example 5.4.2',
        'Proposition 5.8.1',
        'Theorem 6.3.1(1)–(5)',
        'Theorem 6.4.1',
        'Theorem 6.6.1(3)',
        'Proposition 6.6.2(2)',
        'Proposition 6.7.1',
        'Proposition 6.7.2',
        'Corollary 6.7.3',
        'Lemma 6.7.4',
        'Definition 6.7.6',
        'Proposition 6.7.7',
      ],
      commonMistakes: [
        String.raw`Part (b): flipping the $+$ sign to $-$ in the denominator after rationalizing ($1 - \sqrt{1 - 1/n} \to 0$ instead of $1 + \sqrt{1 - 1/n} \to 2$).`,
        String.raw`Part (c): applying Theorem 6.3.1(2) to $(-1)^n$ and $7^n$ even though neither converges.`,
        String.raw`Part (e): forgetting $n \ge 2$ for $n^2 \le 2 + n^2 \le 2n^2$, or claiming $(2^{1/3})^{1/n} \to (2^{1/3})^0$ by unproven continuity instead of Corollary 6.7.3.`,
        String.raw`Part (f): applying Theorem 6.3.1(3) with denominator $1/n^4 \to 0$, or applying Theorem 6.3.1(2) to $(-1)^n \cdot (1/n^2)$.`,
        String.raw`Part (g): misreading Definition 6.7.6 and claiming $\lim (1 - 1/n)^n = e$ instead of $1/e$.`,
      ],
    },
  ],
};
