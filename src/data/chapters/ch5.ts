import type { ChapterContent } from '../../types/content';

export const chapter5: ChapterContent = {
  id: 5,
  number: 5,
  title: 'Sequences',
  subtitle: String.raw`Metric-space sequences, boundedness, $\eps$-$N$ convergence, limit laws, and index shifts`,
  sourceFile: 'sequences.tex',
  examWeight: 'High',
  overview: String.raw`Chapter 5 introduces sequences in general metric spaces $(X, \dist)$ and normed vector spaces $(V, \|\cdot\|)$. A sequence is formally a function $a: \N \to X$ (with $0 \in \N$). You will master the $\eps$-$N$ definition of convergence, its negation (divergence), uniqueness of limits via the $\eps/2$ triangle-inequality argument, the link between convergence and boundedness, the powerful $\dist(a_n, b_n) \to 0$ equivalence, limit laws in normed vector spaces, and index shifting.`,
  keyTakeaways: [
    String.raw`A sequence in a set $X$ is a **function** $a: \N \to X$, where these lecture notes use the convention $0 \in \N$.`,
    String.raw`In a metric space, boundedness requires a center $q \in X$ and radius $M > 0$ with $\dist(a_n, q) \le M$ for all $n \in \N$; in a normed vector space, this simplifies to $\|a_n\| \le M$ for all $n \in \N$ (Proposition 5.2.2).`,
    String.raw`Convergence $\lim_{n \to \infty} a_n = p$ is equivalent to the real-valued sequence $n \mapsto \dist(a_n, p)$ converging to $0$ in $\R$ (Proposition 5.6.1).`,
    String.raw`Limits in a metric space are **unique** (Proposition 5.5.1), proved by contradiction with $\eps := \dist(p, q)/2$ and the triangle inequality.`,
    String.raw`Every convergent sequence is bounded (Proposition 5.6.2) — contrapositively, every unbounded sequence diverges — **but the converse is false**.`,
    String.raw`Limit laws in a normed vector space (Theorem 5.7.1) require **both** constituent sequences to converge first; the scalar-multiplication proof relies on boundedness of convergent sequences and padding by $\|p\| + 1$.`,
    String.raw`Tail properties control limits: eventually equal sequences (Proposition 5.6.4) and index-shifted sequences $(a_{n+k})$ (Proposition 5.8.1) have the exact same convergence behavior and limit.`,
  ],
  commonPitfalls: [
    {
      title: String.raw`Letting $N$ depend on $n$ (breaking quantifier order)`,
      mistake: String.raw`Writing "Choose $N := n + 1$" or letting $N$ depend on the index $n$ inside an $\eps$-$N$ convergence proof.`,
      fix: String.raw`Follow the quantifier order strictly: $\foralltext \eps > 0$, $\existstext N \in \N$, $\foralltext n \ge N$. Here $N$ may depend **only** on $\eps$ (and fixed parameters like $p$ or $k$), never on $n$.`,
    },
    {
      title: String.raw`Forgetting to verify $N \in \N$`,
      mistake: String.raw`Writing "Choose $N := 1/\eps$" or "Choose $N := N_1 - k$" without checking that the chosen expression is a natural number.`,
      fix: String.raw`Wrap real expressions with ceiling/max so membership in $\N$ is indisputable: e.g., $N := \lceil 1/\eps \rceil + 1 \in \N$ (which also ensures $N \ge 1$ and $1/N < \eps$) or $N := \max(N_1 - k, 0) \in \N$.`,
    },
    {
      title: String.raw`Confusing "convergent $\implies$ bounded" with "bounded $\implies$ convergent"`,
      mistake: String.raw`Claiming a sequence converges simply because you proved $|a_n| \le M$ for all $n \in \N$.`,
      fix: String.raw`Proposition 5.6.2 only goes **one way**: convergent $\implies$ bounded (and contrapositively, unbounded $\implies$ divergent). A bounded sequence can diverge, e.g., $a_n = (-1)^n$ satisfies $|a_n| \le 1$ yet has no limit.`,
    },
    {
      title: String.raw`Using limit laws before proving each piece converges`,
      mistake: String.raw`Writing $\lim_{n \to \infty} (a_n + b_n) = \lim_{n \to \infty} a_n + \lim_{n \to \infty} b_n$ without first knowing that $\lim_{n \to \infty} a_n$ and $\lim_{n \to \infty} b_n$ both exist.`,
      fix: String.raw`Theorem 5.7.1 assumes both limits exist individually. For example, $a_n = (-1)^n$ and $b_n = -(-1)^n$ both diverge even though $a_n + b_n = 0$ converges to $0$. Always justify existence of each limit before splitting.`,
    },
    {
      title: String.raw`Dividing by $\|p\|$ without guarding against $p = 0$`,
      mistake: String.raw`In the scalar-multiplication limit proof (Theorem 5.7.1(ii)), choosing $|\lambda_n - \mu| < \frac{\eps}{2\|p\|}$, which is undefined when $p = 0$.`,
      fix: String.raw`Always pad the denominator by $+1$: choose $|\lambda_n - \mu| < \frac{\eps}{2(\|p\| + 1)}$. Since $\frac{\|p\|}{\|p\| + 1} < 1$, this works uniformly whether $p = 0$ or $p \neq 0$.`,
    },
    {
      title: String.raw`Ignoring the $n = 0$ term under the convention $0 \in \N$`,
      mistake: String.raw`Assuming sequences start at $n = 1$ when taking maxima over the finite prefix (Proposition 5.6.2) or evaluating $1/n$ at $n = 0$.`,
      fix: String.raw`In these notes, $\N = \{0, 1, 2, \dots\}$. Include $\dist(a_0, p)$ in prefix maxima (and handle $N = 0$ safely), and ensure $N \ge 1$ whenever a formula like $1/n$ is only valid for $n \ge 1$.`,
    },
  ],
  sections: [
    {
      id: 'ch5-sec-5-1',
      number: '5.1',
      title: 'A sequence is a function from the natural numbers',
      summary: [
        String.raw`A sequence in any set $X$ is simply a function $a: \N \to X$, where **$\N$ includes $0$** ($\N = \{0, 1, 2, \dots\}$).`,
        String.raw`Common notations for the same function: $(a_n)_{n \in \N}$, $(a_n)$, $(a^{(n)})$, or the list $a_0, a_1, a_2, \dots$.`,
        String.raw`For $k \in \N$, $a_k = a(k)$ is called an **element** (or the $k$th element) of the sequence, and $k$ is its **index**.`,
      ],
      items: [
        {
          id: 'ch5-def-5-1-1',
          number: 'Definition 5.1.1',
          title: 'Sequence in a Set',
          kind: 'definition',
          statement: String.raw`Let $X$ be a set. A **sequence** $a: \N \to X$ in $X$ is a function from the natural numbers $\N$ to $X$ (with the convention $0 \in \N$).`,
          intuition: String.raw`Think of a sequence not as an unordered set of values, but as an indexed list $a_0, a_1, a_2, \dots$ produced by feeding each $n \in \N$ into a rule $a(n)$. Order and repetition matter because $a$ is a function.`,
          examFrequency: 'core',
          tags: ['sequence', 'function', 'natural-numbers', 'convention'],
        },
        {
          id: 'ch5-ex-5-1-2',
          number: 'Example 5.1.2',
          title: 'A Non-Numerical Sequence (Primary Colors)',
          kind: 'example',
          statement: String.raw`Consider the set $X := \{\mathsf{red}, \mathsf{yellow}, \mathsf{blue}\}$ of primary colors. The function $a: \N \to X$ defined by
$$a(n) := \begin{cases} \mathsf{blue}, & \text{if } n \text{ is odd}, \\ \mathsf{red}, & \text{if } n \text{ is even}, \end{cases}$$
is a sequence in $X$.`,
          intuition: String.raw`Sequences do not have to consist of real numbers — you only need a target set $X$. Metric structure is introduced later when we want to talk about boundedness or convergence.`,
          examFrequency: 'medium',
          tags: ['sequence', 'example', 'set'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-2',
      number: '5.2',
      title: 'Terminology around sequences',
      summary: [
        String.raw`A sequence $a: \N \to X$ in a metric space $(X, \dist)$ is **bounded** if all its terms stay inside some closed ball around some center $q \in X$ of finite radius $M > 0$.`,
        String.raw`In a normed vector space $(V, \|\cdot\|)$, boundedness simplifies to $\existstext M > 0, \foralltext n \in \N, \|a_n\| \le M$ (fixing the center at $q = 0$).`,
        String.raw`The proof of Proposition 5.2.2 is a textbook demonstration of Chapter 2 quantifier proof blocks ($\exists$-choice and $\forall$-introduction).`,
      ],
      items: [
        {
          id: 'ch5-def-5-2-1',
          number: 'Definition 5.2.1',
          title: 'Bounded Sequences in a Metric Space',
          kind: 'definition',
          statement: String.raw`Let $(X, \dist)$ be a metric space. We say a sequence $a: \N \to X$ is **bounded** if
$$\begin{aligned}
&\existstext q \in X, \\
&\quad \existstext M > 0, \\
&\qquad \foralltext n \in \N, \\
&\qquad\quad \dist(a_n, q) \le M.
\end{aligned}$$`,
          intuition: String.raw`A general metric space has no "origin" $0$, so to say a sequence does not run off to infinity, we pick **any** reference point $q \in X$ and require every term $a_n$ to stay within distance $M$ of $q$.`,
          examFrequency: 'high',
          tags: ['bounded', 'metric-space', 'quantifiers'],
        },
        {
          id: 'ch5-prop-5-2-2',
          number: 'Proposition 5.2.2',
          title: 'Boundedness Criterion in a Normed Vector Space',
          kind: 'proposition',
          statement: String.raw`Let $(V, \|\cdot\|)$ be a normed vector space and let $a: \N \to V$ be a sequence. Then $a$ is bounded if and only if
$$\begin{aligned}
&\existstext M > 0, \\
&\quad \foralltext n \in \N, \\
&\qquad \|a_n\| \le M.
\end{aligned}$$`,
          intuition: String.raw`In a normed vector space, $0 \in V$ is a canonical reference point. Staying within distance $M$ of some $q$ is equivalent to staying within distance $M + \|q\|$ of $0$ by the triangle inequality.`,
          proofOutline: String.raw`**("If" $\Leftarrow$):** Assume there exists $M_1 > 0$ such that $\|a_n\| \le M_1$ for all $n \in \N$.
- Choose $q := 0 \in V$ and $M := M_1 > 0$.
- Let $n \in \N$. Then $\|a_n - q\| = \|a_n - 0\| = \|a_n\| \le M_1 = M$.

**("Only if" $\Rightarrow$):** Assume there exist $q \in V$ and $M > 0$ such that $\|a_n - q\| \le M$ for all $n \in \N$.
- Choose $M_1 := M + \|q\| > 0$.
- Let $n \in \N$. By the triangle inequality,
$$\|a_n\| = \|a_n - q + q\| \le \|a_n - q\| + \|q\| \le M + \|q\| = M_1.$$`,
          examFrequency: 'high',
          tags: ['bounded', 'normed-vector-space', 'triangle-inequality'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-3',
      number: '5.3',
      title: 'Convergence of sequences',
      summary: [
        String.raw`Convergence makes "for large $n$, $\dist(a_n, p)$ is small" rigorous via the alternating quantifiers $\foralltext \eps > 0, \existstext N \in \N, \foralltext n \ge N, \dist(a_n, p) < \eps$.`,
        String.raw`In $(\R, \dR)$ with $\dR(x, y) = |x - y|$, this becomes $|a_n - L| < \eps$ for all $n \ge N$.`,
        String.raw`A sequence is **divergent** if it is not convergent — i.e., for **every** candidate limit $p \in X$, the convergence condition fails.`,
        String.raw`Only the **tail** ($n \ge N$) matters for convergence; finitely many initial terms can behave arbitrarily.`,
      ],
      items: [
        {
          id: 'ch5-def-5-3-1',
          number: 'Definition 5.3.1',
          title: 'Convergence of a Sequence in a Metric Space',
          kind: 'definition',
          statement: String.raw`Let $(X, \dist)$ be a metric space. We say that a sequence $a: \N \to X$ **converges** to a point $p \in X$ if
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\qquad\quad \dist(a_n, p) < \eps.
\end{aligned}$$
We write $\lim_{n \to \infty} a_n = p$ to express that $(a_n)$ converges to $p$.`,
          intuition: String.raw`Think of convergence as a challenge-response game: an opponent picks any tolerance $\eps > 0$ (no matter how tiny), and you must respond with a cutoff index $N \in \N$ after which **every** term $a_n$ ($n \ge N$) stays strictly inside the $\eps$-ball around $p$.`,
          examFrequency: 'core',
          tags: ['convergence', 'epsilon-N', 'limit', 'metric-space'],
        },
        {
          id: 'ch5-ex-5-3-2',
          number: 'Example 5.3.2',
          title: String.raw`Convergence in $(\R, \dR)$`,
          kind: 'example',
          statement: String.raw`In the standard metric space $(\R, \dR)$ with $\dR(x, y) = |x - y|$, a sequence $a: \N \to \R$ converges to $L \in \R$ if and only if
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\qquad\quad |a_n - L| < \eps.
\end{aligned}$$`,
          intuition: String.raw`For real sequences, $\dist(a_n, L) < \eps$ simply means $a_n \in (L - \eps, L + \eps)$ for all sufficiently large $n$.`,
          examFrequency: 'core',
          tags: ['convergence', 'real-numbers', 'epsilon-N'],
        },
        {
          id: 'ch5-def-5-3-3',
          number: 'Definition 5.3.3',
          title: 'Divergent Sequence',
          kind: 'definition',
          statement: String.raw`Let $(X, \dist)$ be a metric space. A sequence $a: \N \to X$ is called **divergent** if it is not convergent.

Unpacking the logical negation, $(a_n)$ is divergent if and only if
$$\begin{aligned}
&\foralltext p \in X, \\
&\quad \existstext \eps > 0, \\
&\qquad \foralltext N \in \N, \\
&\qquad\quad \existstext n \ge N \text{ such that } \dist(a_n, p) \ge \eps.
\end{aligned}$$`,
          intuition: String.raw`No matter which target $p \in X$ someone proposes, there is a forbidden radius $\eps > 0$ around $p$ that the sequence escapes **infinitely often** (for every cutoff $N$, there is still some later index $n \ge N$ with $\dist(a_n, p) \ge \eps$).`,
          examFrequency: 'high',
          tags: ['divergence', 'negation', 'quantifiers'],
        },
        {
          id: 'ch5-tpl-5-3-conv',
          number: 'Template 5.3',
          title: String.raw`Standard $\eps$-$N$ Convergence Proof Template`,
          kind: 'template',
          statement: String.raw`To prove $\lim_{n \to \infty} a_n = p$ directly from Definition 5.3.1:
1. **Introduce arbitrary tolerance:** "Let $\eps > 0$."
2. **Choose cutoff (from scratchwork):** "Choose $N := \dots$" — verify $N \in \N$ and check that $N$ depends **only** on $\eps$ (and fixed constants), never on $n$.
3. **Introduce tail index:** "Let $n \ge N$."
4. **Estimate distance:** Show a chain of inequalities starting at $\dist(a_n, p)$ and ending strictly at $< \eps$.`,
          intuition: String.raw`Work backwards on scratch paper from $\dist(a_n, p) < \eps$ to find how large $n$ must be, then write the final proof forwards in the exact quantifier order.`,
          examFrequency: 'core',
          tags: ['template', 'epsilon-N', 'proof-structure'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-4',
      number: '5.4',
      title: 'Examples and limits of simple sequences',
      summary: [
        String.raw`A constant sequence $a_n = p$ always converges to $p$ (Proposition 5.4.1), with any choice of $N \in \N$ (e.g., $N := 0$).`,
        String.raw`The prototype standard limit is $a_n = 1/n$ (for $n \ge 1$), which converges to $0$ using $N := \lceil 1/\eps \rceil + 1$ (Example 5.4.2).`,
        String.raw`Notice that in Example 5.4.2, the value of $a_0$ is left unspecified and does not affect the limit because $N \ge 1$ skips $n = 0$.`,
      ],
      items: [
        {
          id: 'ch5-prop-5-4-1',
          number: 'Proposition 5.4.1',
          title: 'The Constant Sequence',
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space. Let $p \in X$ and assume that the sequence $(a_n)$ is given by $a_n = p$ for every $n \in \N$. We say that $(a_n)$ is a **constant sequence**. Then
$$\lim_{n \to \infty} a_n = p.$$`,
          intuition: String.raw`Every term is already at distance $0$ from $p$, which is strictly less than every $\eps > 0$ from index $0$ onward.`,
          proofOutline: String.raw`Let $\eps > 0$. Choose $N := 0 \in \N$. Let $n \ge N$. Then
$$\dist(a_n, p) = \dist(p, p) = 0 < \eps.$$
(Proved in full in Blue Exercise 5.9.1.)`,
          examFrequency: 'core',
          tags: ['constant-sequence', 'standard-limit', 'epsilon-N'],
        },
        {
          id: 'ch5-ex-5-4-2',
          number: 'Example 5.4.2',
          title: String.raw`A Standard Limit: $1/n \to 0$`,
          kind: 'example',
          statement: String.raw`Let $a: \N \to \R$ be a real-valued sequence such that $a_n = 1/n$ for all $n \ge 1$. Then $a: \N \to \R$ converges to $0$:
$$\lim_{n \to \infty} a_n = 0.$$`,
          intuition: String.raw`To force $1/n < \eps$, we need $n > 1/\eps$. Rounding $1/\eps$ up and adding $1$ guarantees an integer $N \in \N$ with $N \ge 1$ and strictly $N > 1/\eps$, so $1/n \le 1/N < \eps$.`,
          proofOutline: String.raw`Let $\eps > 0$. Choose $N := \lceil 1/\eps \rceil + 1$. (Since $1/\eps > 0$, we have $N \in \N$, $N \ge 1$, and $N > 1/\eps$.)
Take $n \ge N$. Then
$$\dR(a_n, 0) = |a_n - 0| = \left|\frac{1}{n}\right| = \frac{1}{n} \le \frac{1}{N} < \eps.$$`,
          examFrequency: 'core',
          tags: ['standard-limit', 'one-over-n', 'ceiling', 'epsilon-N'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-5',
      number: '5.5',
      title: 'Uniqueness of limits',
      summary: [
        String.raw`A sequence in a metric space can converge to **at most one** limit (Proposition 5.5.1), which justifies writing $\lim_{n \to \infty} a_n = p$ as a single well-defined point.`,
        String.raw`The proof is a flagship exam pattern: argue by contradiction assuming $p \neq q$, set $\eps := \dist(p, q)/2 > 0$, take $N := \max(N_1, N_2)$, and apply the triangle inequality to obtain $\dist(p, q) < \dist(p, q)$.`,
      ],
      items: [
        {
          id: 'ch5-prop-5-5-1',
          number: 'Proposition 5.5.1',
          title: 'Uniqueness of Limits',
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ be a sequence in $X$. Assume that $p, q \in X$ satisfy
$$\lim_{n \to \infty} a_n = p \quad \text{and} \quad \lim_{n \to \infty} a_n = q.$$
Then $p = q$.`,
          intuition: String.raw`If $p \neq q$, draw two open balls of radius $\eps = \dist(p, q)/2$ around $p$ and $q$. By the triangle inequality these balls are disjoint, so a single term $a_N$ cannot lie inside both at once.`,
          proofOutline: String.raw`We argue by contradiction. Suppose $p \neq q$.
1. Set $\eps := \frac{\dist(p, q)}{2}$. Since $p \neq q$, positive definiteness of $\dist$ gives $\dist(p, q) > 0$, so $\eps > 0$.
2. Because $\lim_{n \to \infty} a_n = p$, there exists $N_1 \in \N$ such that for all $n \ge N_1$, $\dist(a_n, p) < \eps$.
3. Because $\lim_{n \to \infty} a_n = q$, there exists $N_2 \in \N$ such that for all $n \ge N_2$, $\dist(a_n, q) < \eps$.
4. Choose $N := \max(N_1, N_2) \in \N$. Then $N \ge N_1$ and $N \ge N_2$, so by the triangle inequality and symmetry of $\dist$,
$$\dist(p, q) \le \dist(p, a_N) + \dist(a_N, q) < \eps + \eps = 2\eps = \dist(p, q),$$
which is a contradiction. Therefore $p = q$.`,
          examFrequency: 'core',
          tags: ['uniqueness', 'contradiction', 'triangle-inequality', 'epsilon-over-2'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-6',
      number: '5.6',
      title: 'More properties of convergent sequences',
      summary: [
        String.raw`**Reduction to $\R$ (Proposition 5.6.1):** $a_n \to p$ in $(X, \dist)$ if and only if $\dist(a_n, p) \to 0$ in $\R$.`,
        String.raw`**Boundedness (Proposition 5.6.2):** Every convergent sequence is bounded (pick $\eps := 1$ to bound the tail $n \ge N$, and take a finite maximum over the remaining finitely many terms).`,
        String.raw`**Asymptotic equivalence (Proposition 5.6.3):** If $a_n \to p$, then $b_n \to p$ if and only if $\dist(a_n, b_n) \to 0$.`,
        String.raw`**Tail invariance (Proposition 5.6.4):** Two sequences that agree from some index $N$ onward either both converge to the same limit or both diverge.`,
      ],
      items: [
        {
          id: 'ch5-prop-5-6-1',
          number: 'Proposition 5.6.1',
          title: String.raw`Equivalence with $\dist(a_n, p) \to 0$`,
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space, let $a: \N \to X$ be a sequence, and let $p \in X$. Then $a: \N \to X$ converges to $p$ if and only if the real-valued sequence
$$n \mapsto \dist(a_n, p)$$
converges to $0$ in $\R$.`,
          intuition: String.raw`Because distances are nonnegative ($\dist(a_n, p) \ge 0$), the real distance $|\dist(a_n, p) - 0|$ is literally equal to $\dist(a_n, p)$. Thus metric-space convergence is completely captured by a real sequence tending to $0$.`,
          proofOutline: String.raw`Define $b_n := \dist(a_n, p) \ge 0$ for all $n \in \N$, so $\dR(b_n, 0) = |b_n - 0| = b_n = \dist(a_n, p)$.
- **("Only if" $\Rightarrow$):** Assume $a_n \to p$. Let $\eps > 0$. There exists $N_0 \in \N$ such that $\dist(a_n, p) < \eps$ for all $n \ge N_0$. Choose $N := N_0$. For $n \ge N$, $\dR(b_n, 0) = \dist(a_n, p) < \eps$.
- **("If" $\Leftarrow$):** Assume $b_n \to 0$. Let $\eps > 0$. There exists $N_1 \in \N$ such that $b_n = \dR(b_n, 0) < \eps$ for all $n \ge N_1$. Choose $N_0 := N_1$. For $n \ge N_0$, $\dist(a_n, p) = b_n < \eps$.`,
          examFrequency: 'high',
          tags: ['distance-to-zero', 'equivalence', 'metric-space'],
        },
        {
          id: 'ch5-prop-5-6-2',
          number: 'Proposition 5.6.2',
          title: 'Convergent Sequences Are Bounded',
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ be a sequence converging to $p \in X$. Then $a: \N \to X$ is bounded.`,
          intuition: String.raw`Setting $\eps = 1$ traps the entire infinite tail ($n \ge N$) within distance $1$ of $p$. Only finitely many terms ($a_0, \dots, a_{N-1}$) lie outside the tail, and any finite list of numbers has a maximum!`,
          proofOutline: String.raw`We need $q \in X$ and $M > 0$ such that $\dist(a_n, q) \le M$ for all $n \in \N$.
1. Choose $q := p$.
2. Apply convergence of $(a_n)$ to $p$ with $\eps_1 := 1 > 0$: there exists $N \in \N$ such that $\dist(a_n, p) < 1$ for all $n \ge N$.
3. Choose $M := \max(\dist(a_0, p), \dist(a_1, p), \dots, \dist(a_{N-1}, p), 1)$ (or $M := 1$ if $N = 0$). Note $M \ge 1 > 0$.
4. Let $n \in \N$. Make a case distinction:
   - If $n \le N - 1$, then $\dist(a_n, p)$ is one of the arguments in the $\max$, so $\dist(a_n, p) \le M$.
   - If $n \ge N$, then $\dist(a_n, p) < 1 \le M$.`,
          examFrequency: 'core',
          tags: ['bounded', 'convergent-implies-bounded', 'finite-prefix'],
        },
        {
          id: 'ch5-prop-5-6-3',
          number: 'Proposition 5.6.3',
          title: String.raw`Same Limit Criterion via $\dist(a_n, b_n) \to 0$`,
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ and $b: \N \to X$ be two sequences. Let $p \in X$ and suppose that $\lim_{n \to \infty} a_n = p$. Then $\lim_{n \to \infty} b_n = p$ if and only if
$$\lim_{n \to \infty} \dist(a_n, b_n) = 0.$$`,
          intuition: String.raw`If $(a_n)$ already heads to $p$, then $(b_n)$ heads to the same point $p$ precisely when the gap $\dist(a_n, b_n)$ between them shrinks to $0$. The lecture notes call this one of the strongest results in Chapter 5.`,
          proofOutline: String.raw`**("Only if" $\Rightarrow$):** Assume $b_n \to p$. Let $\eps > 0$.
- Since $a_n \to p$, $\existstext N_0 \in \N$ with $\dist(a_n, p) < \eps/2$ for all $n \ge N_0$.
- Since $b_n \to p$, $\existstext N_1 \in \N$ with $\dist(b_n, p) < \eps/2$ for all $n \ge N_1$.
- Choose $N := \max(N_0, N_1)$. For $n \ge N$,
$$\dR(\dist(a_n, b_n), 0) = \dist(a_n, b_n) \le \dist(a_n, p) + \dist(p, b_n) < \frac{\eps}{2} + \frac{\eps}{2} = \eps.$$

**("If" $\Leftarrow$):** Assume $\dist(a_n, b_n) \to 0$. Let $\eps > 0$.
- Since $a_n \to p$, $\existstext N_0 \in \N$ with $\dist(a_n, p) < \eps/2$ for all $n \ge N_0$.
- Since $\dist(a_n, b_n) \to 0$, $\existstext N_2 \in \N$ with $\dist(a_n, b_n) < \eps/2$ for all $n \ge N_2$.
- Choose $N := \max(N_0, N_2)$. For $n \ge N$,
$$\dist(b_n, p) \le \dist(b_n, a_n) + \dist(a_n, p) = \dist(a_n, b_n) + \dist(a_n, p) < \frac{\eps}{2} + \frac{\eps}{2} = \eps.$$`,
          examFrequency: 'high',
          tags: ['triangle-inequality', 'epsilon-over-2', 'same-limit'],
        },
        {
          id: 'ch5-prop-5-6-4',
          number: 'Proposition 5.6.4',
          title: 'Eventually Equal Sequences Have the Same Limit',
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ and $b: \N \to X$ be two sequences such that there exists $N \in \N$ with
$$a_n = b_n \quad \text{for all } n \ge N.$$
Then $(a_n)$ converges if and only if $(b_n)$ converges. If the sequences converge, they have the same limit.`,
          intuition: String.raw`Changing finitely many early terms never alters whether a sequence converges or what it converges to — because $\dist(a_n, b_n) = 0$ for all $n \ge N$, so $\dist(a_n, b_n) \to 0$ trivially.`,
          proofOutline: String.raw`Since $a_n = b_n$ for all $n \ge N$, we have $\dist(a_n, b_n) = 0$ for all $n \ge N$, so $\lim_{n \to \infty} \dist(a_n, b_n) = 0$. Applying Proposition 5.6.3 in both roles (with $a$ and $b$ swapped) shows $a_n \to p \iff b_n \to p$ for every $p \in X$.`,
          examFrequency: 'high',
          tags: ['eventually-equal', 'tail-property', 'same-limit'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-7',
      number: '5.7',
      title: 'Limit theorems for sequences taking values in a normed vector space',
      summary: [
        String.raw`In a normed vector space $(V, \|\cdot\|)$ we can add elements and multiply by real scalars, enabling **limit laws** (Theorem 5.7.1) that avoid going back to $\eps$-$N$ every time.`,
        String.raw`**Sum rule (Theorem 5.7.1(i)):** If $a_n \to p$ and $b_n \to q$, then $a_n + b_n \to p + q$.`,
        String.raw`**Scalar-multiplication rule (Theorem 5.7.1(ii)):** If $a_n \to p$ in $V$ and $\lambda_n \to \mu$ in $\R$, then $\lambda_n a_n \to \mu p$.`,
        String.raw`The proof of (ii) showcases three essential analysis moves: **insert-and-subtract** ($\pm \lambda_n p$), **boundedness of convergent sequences** ($|\lambda_n| \le M$), and **zero-safe denominator padding** ($\|p\| + 1$).`,
      ],
      items: [
        {
          id: 'ch5-thm-5-7-1',
          number: 'Theorem 5.7.1',
          title: 'Limit Theorems in a Normed Vector Space',
          kind: 'theorem',
          statement: String.raw`Let $(V, \|\cdot\|)$ be a normed vector space. Let $a: \N \to V$ and $b: \N \to V$ be two sequences, and let $\lambda: \N \to \R$ be a real-valued sequence. Assume that
$$\lim_{n \to \infty} a_n = p \in V, \qquad \lim_{n \to \infty} b_n = q \in V, \qquad \lim_{n \to \infty} \lambda_n = \mu \in \R.$$
Then:
1. **(Sum rule)** The limit $\lim_{n \to \infty} (a_n + b_n)$ exists and equals $p + q$.
2. **(Scalar-multiplication rule)** The limit $\lim_{n \to \infty} (\lambda_n a_n)$ exists and equals $\mu p$.`,
          intuition: String.raw`Vector addition and scalar multiplication respect limits: if the inputs get arbitrarily close to their targets, their sum and scalar product get arbitrarily close to the sum and scalar product of the targets.`,
          proofOutline: String.raw`**Part (i)** is Orange Exercise 5.9.3 (split $\eps$ into $\eps/2 + \eps/2$ via the triangle inequality).

**Part (ii):** Let $\eps > 0$.
1. Since $(\lambda_n)$ converges in $\R$, it is bounded (Proposition 5.6.2 & Proposition 5.2.2): there exists $M > 0$ such that $|\lambda_n| \le M$ for all $n \in \N$.
2. Since $\lambda_n \to \mu$, there exists $N_0 \in \N$ such that for all $n \ge N_0$,
$$|\lambda_n - \mu| < \frac{\eps}{2(\|p\| + 1)}.$$
(Dividing by $\|p\| + 1$ avoids dividing by $0$ when $p = 0$.)
3. Since $a_n \to p$, there exists $N_1 \in \N$ such that for all $n \ge N_1$,
$$\|a_n - p\| < \frac{\eps}{2M}.$$
4. Choose $N := \max(N_0, N_1) \in \N$. Let $n \ge N$. Then
$$\begin{aligned}
\|\lambda_n a_n - \mu p\|
&= \|\lambda_n a_n - \lambda_n p + \lambda_n p - \mu p\| \\
&= \|\lambda_n(a_n - p) + (\lambda_n - \mu)p\| \\
&\le |\lambda_n|\|a_n - p\| + |\lambda_n - \mu|\|p\| \\
&\le M\|a_n - p\| + |\lambda_n - \mu|\|p\| \\
&< M \cdot \frac{\eps}{2M} + \frac{\eps}{2(\|p\| + 1)} \cdot \|p\| < \frac{\eps}{2} + \frac{\eps}{2} = \eps.
\end{aligned}$$`,
          examFrequency: 'core',
          tags: ['limit-laws', 'normed-vector-space', 'sum-rule', 'scalar-multiplication', 'add-and-subtract'],
        },
        {
          id: 'ch5-rem-5-7-prereq',
          number: 'Remark 5.7',
          title: 'Constant Multiples, Differences, and Existence Prerequisites',
          kind: 'remark',
          statement: String.raw`Two immediate consequences of Theorem 5.7.1 (combined with Proposition 5.4.1 for constant scalar sequences):
- **Constant multiple:** If $a_n \to p$ and $c \in \R$, then $\lim_{n \to \infty} (c a_n) = c p$ (take $\lambda_n = c$ for all $n \in \N$).
- **Difference rule:** If $a_n \to p$ and $b_n \to q$, then $\lim_{n \to \infty} (a_n - b_n) = p - q$ (combine $a_n + (-1)b_n$).

**Crucial warning:** Never apply Theorem 5.7.1 unless you have **already established** that each individual sequence converges!`,
          intuition: String.raw`Theorem 5.7.1 is an *implication* ("if the pieces converge, then the combination converges"). Knowing the combination converges tells you nothing on its own about whether the individual pieces converge.`,
          examFrequency: 'high',
          tags: ['limit-laws', 'linear-combination', 'pitfall'],
        },
      ],
    },
    {
      id: 'ch5-sec-5-8',
      number: '5.8',
      title: 'Index shift',
      summary: [
        String.raw`Shifting the index of a sequence by any fixed $k \in \N$ — replacing $(a_n)$ with $(a_{n+k})_n$ — neither creates nor destroys convergence and leaves the limit unchanged (Proposition 5.8.1).`,
        String.raw`This lets you reuse known limits like $\lim_{n \to \infty} \frac{1}{n} = 0$ to conclude immediately that $\lim_{n \to \infty} \frac{1}{n + k} = 0$ without writing a fresh $\eps$-$N$ proof.`,
      ],
      items: [
        {
          id: 'ch5-prop-5-8-1',
          number: 'Proposition 5.8.1',
          title: 'Index Shift',
          kind: 'proposition',
          statement: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ be a sequence in $X$. Let $k \in \N$ and $p \in X$. Then the sequence $(a_n)$ converges to $p$ if and only if the shifted sequence $(a_{n+k})_n$ (i.e., $n \mapsto a_{n+k}$) converges to $p$.`,
          intuition: String.raw`The sequence $(a_{n+k})_n$ is just $(a_n)$ with its first $k$ terms chopped off. Since convergence only depends on the infinite tail, dropping or prepending $k$ terms makes no difference to the limit.`,
          proofOutline: String.raw`- **("Only if" $\Rightarrow$):** Given $N_0 \in \N$ for $(a_n)$ with tolerance $\eps$, choose $N := N_0 \in \N$. If $n \ge N$, then $n + k \ge N_0$, so $\dist(a_{n+k}, p) < \eps$.
- **("If" $\Leftarrow$):** Given $N_1 \in \N$ for $(a_{n+k})_n$ with tolerance $\eps$, choose $N := N_1 + k \in \N$. If $n \ge N$, then $n - k \in \N$ and $n - k \ge N_1$, so $\dist(a_n, p) = \dist(a_{(n-k)+k}, p) < \eps$.
(Proved in full in Blue Exercise 5.9.2.)`,
          examFrequency: 'high',
          tags: ['index-shift', 'tail-property', 'equivalence'],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch5-ex-5-9-1',
      title: 'Limit of the Constant Sequence (Proposition 5.4.1)',
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Blue Exercise 5.9.1',
      difficulty: 'foundational',
      problem: String.raw`Prove Proposition 5.4.1: Let $(X, \dist)$ be a metric space, let $p \in X$, and let $(a_n)$ be the constant sequence given by $a_n = p$ for every $n \in \N$. Show that
$$\lim_{n \to \infty} a_n = p.$$`,
      hint: String.raw`Unpack Definition 5.3.1 directly. What is $\dist(a_n, p)$ for any $n \in \N$? Since $\dist(p, p) = 0$ and $\eps > 0$, any natural number $N$ (such as $N := 0$) will work.`,
      skeleton: String.raw`- **Goal:** Show $\foralltext \eps > 0, \existstext N \in \N, \foralltext n \ge N, \dist(a_n, p) < \eps$.
- Let $\eps > 0$.
- Choose $N := \underline{\quad} \in \N$.
- Let $n \ge N$.
- Compute $\dist(a_n, p) = \dist(p, p) = 0 < \eps$.`,
      solution: String.raw`We need to show that
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext N \in \N, \\
&\qquad \foralltext n \ge N, \\
&\qquad\quad \dist(a_n, p) < \eps.
\end{aligned}$$

Let $\eps > 0$.

Choose $N := 0$. (Note that $N \in \N$.)

Let $n \ge N$. Since $a_n = p$ for every $n \in \N$, by the metric axiom $\dist(p, p) = 0$ we obtain
$$\dist(a_n, p) = \dist(p, p) = 0 < \eps.$$

Therefore $\lim_{n \to \infty} a_n = p$.`,
      theoremsUsed: ['Definition 5.3.1', 'Metric axiom (non-degeneracy / zero self-distance)'],
      commonMistakes: [
        String.raw`Forgetting to explicitly introduce "Let $\eps > 0$" and "Choose $N := 0$" before evaluating $\dist(a_n, p) = 0$.`,
        String.raw`Writing $\dist(a_n, p) = 0 \le \eps$ instead of the strict inequality $0 < \eps$ required by Definition 5.3.1.`,
      ],
    },
    {
      id: 'ch5-ex-5-9-2',
      title: 'Index Shift Preserves Limits (Proposition 5.8.1)',
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Blue Exercise 5.9.2',
      difficulty: 'foundational',
      problem: String.raw`Prove Proposition 5.8.1: Let $(X, \dist)$ be a metric space, let $a: \N \to X$ be a sequence, and let $k \in \N$ and $p \in X$. Prove that $(a_n)$ converges to $p$ if and only if the shifted sequence $(a_{n+k})_n$ converges to $p$.`,
      hint: String.raw`Split into two directions ("only if" and "if"). When going from $(a_n)$ to $(a_{n+k})$, since $k \ge 0$, $n \ge N_0$ already implies $n + k \ge N_0$! In the reverse direction, to apply the assumption on $(a_{m+k})$ to $a_n$, write $a_n = a_{(n-k)+k}$ and make sure $n - k \ge N_1$ (which also ensures $n - k \in \N$).`,
      skeleton: String.raw`Define $b_n := a_{n+k}$ for all $n \in \N$. We show $a_n \to p \iff b_n \to p$.

**Direction 1 ($\Rightarrow$):** Assume $a_n \to p$.
- Let $\eps > 0$.
- By assumption, $\existstext N_0 \in \N$ such that $\foralltext m \ge N_0$, $\dist(a_m, p) < \eps$.
- Choose $N := \underline{\quad} \in \N$.
- Let $n \ge N$. Show $n + k \ge N_0$, so $\dist(b_n, p) = \dist(a_{n+k}, p) < \eps$.

**Direction 2 ($\Leftarrow$):** Assume $b_n \to p$.
- Let $\eps > 0$.
- By assumption, $\existstext N_1 \in \N$ such that $\foralltext m \ge N_1$, $\dist(a_{m+k}, p) < \eps$.
- Choose $N := \underline{\quad} \in \N$.
- Let $n \ge N$. Set $m := n - k$, verify $m \in \N$ and $m \ge N_1$, and conclude $\dist(a_n, p) = \dist(a_{m+k}, p) < \eps$.`,
      solution: String.raw`Define the shifted sequence $b: \N \to X$ by $b_n := a_{n+k}$ for all $n \in \N$. We prove the two directions of the equivalence separately.

**("Only if" $\Rightarrow$):** Assume that $\lim_{n \to \infty} a_n = p$. We show $\lim_{n \to \infty} b_n = p$.

Let $\eps > 0$. Since $\lim_{n \to \infty} a_n = p$, there exists $N_0 \in \N$ such that for all $m \ge N_0$,
$$\dist(a_m, p) < \eps.$$
Choose $N := N_0 \in \N$.

Let $n \ge N$. Since $k \in \N$, we have $k \ge 0$, and therefore $n + k \ge n \ge N = N_0$. Applying the inequality above with $m := n + k$ yields
$$\dist(b_n, p) = \dist(a_{n+k}, p) < \eps.$$
Thus $\lim_{n \to \infty} a_{n+k} = p$.

**("If" $\Leftarrow$):** Assume that $\lim_{n \to \infty} b_n = p$. We show $\lim_{n \to \infty} a_n = p$.

Let $\eps > 0$. Since $\lim_{n \to \infty} b_n = p$, there exists $N_1 \in \N$ such that for all $m \ge N_1$,
$$\dist(a_{m+k}, p) = \dist(b_m, p) < \eps.$$
Choose $N := N_1 + k$. Since $N_1, k \in \N$, we have $N \in \N$.

Let $n \ge N$. Set $m := n - k$. Because $n \ge N_1 + k$ and $N_1 \ge 0$, we have $m = n - k \ge N_1 \ge 0$, so $m \in \N$ and $m \ge N_1$. Hence
$$\dist(a_n, p) = \dist(a_{(n-k)+k}, p) = \dist(a_{m+k}, p) < \eps.$$
Thus $\lim_{n \to \infty} a_n = p$.`,
      theoremsUsed: ['Definition 5.3.1'],
      commonMistakes: [
        String.raw`Choosing $N := N_0 - k$ in the forward direction without checking whether $N_0 - k \ge 0$ (so $N$ might not belong to $\N$!). Choosing $N := N_0$ (or $\max(N_0 - k, 0)$) avoids this completely.`,
        String.raw`In the reverse direction, writing $a_n = a_{(n-k)+k}$ without checking that $n - k \in \N$ (i.e., $n \ge k$).`,
      ],
    },
    {
      id: 'ch5-ex-5-9-3',
      title: 'Sum Rule in a Normed Vector Space (Theorem 5.7.1(i))',
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Orange Exercise 5.9.3',
      difficulty: 'exam-standard',
      problem: String.raw`Prove item (i) of Theorem 5.7.1: Let $(V, \|\cdot\|)$ be a normed vector space, and let $a, b: \N \to V$ be two sequences such that $\lim_{n \to \infty} a_n = p \in V$ and $\lim_{n \to \infty} b_n = q \in V$. Show that
$$\lim_{n \to \infty} (a_n + b_n) = p + q.$$`,
      hint: String.raw`Use the induced metric $\dist(x, y) = \|x - y\|$ and regroup $(a_n + b_n) - (p + q) = (a_n - p) + (b_n - q)$. Apply the triangle inequality and split $\eps$ into $\eps/2 + \eps/2$, taking $N := \max(N_1, N_2)$.`,
      skeleton: String.raw`- Let $\eps > 0$.
- Since $a_n \to p$, apply Definition 5.3.1 with $\eps/2 > 0$ to obtain $N_1 \in \N$ such that $\|a_n - p\| < \eps/2$ for all $n \ge N_1$.
- Since $b_n \to q$, apply Definition 5.3.1 with $\eps/2 > 0$ to obtain $N_2 \in \N$ such that $\|b_n - q\| < \eps/2$ for all $n \ge N_2$.
- Choose $N := \max(N_1, N_2) \in \N$.
- Let $n \ge N$. Estimate $\|(a_n + b_n) - (p + q)\|$ using the triangle inequality to get $< \eps/2 + \eps/2 = \eps$.`,
      solution: String.raw`Recall that the metric induced by the norm on $V$ is $\dist(x, y) = \|x - y\|$. We must show that for every $\eps > 0$, there exists $N \in \N$ such that for all $n \ge N$, $\|(a_n + b_n) - (p + q)\| < \eps$.

Let $\eps > 0$. Then $\eps/2 > 0$.

Since $\lim_{n \to \infty} a_n = p$, there exists $N_1 \in \N$ such that for all $n \ge N_1$,
$$\|a_n - p\| < \frac{\eps}{2}.$$

Since $\lim_{n \to \infty} b_n = q$, there exists $N_2 \in \N$ such that for all $n \ge N_2$,
$$\|b_n - q\| < \frac{\eps}{2}.$$

Choose $N := \max(N_1, N_2)$. Since $N_1, N_2 \in \N$, we have $N \in \N$.

Let $n \ge N$. Then $n \ge N_1$ and $n \ge N_2$. By vector-space commutativity and the triangle inequality for $\|\cdot\|$,
$$\begin{aligned}
\|(a_n + b_n) - (p + q)\|
&= \|(a_n - p) + (b_n - q)\| \\
&\le \|a_n - p\| + \|b_n - q\| \\
&< \frac{\eps}{2} + \frac{\eps}{2} = \eps.
\end{aligned}$$

Hence $\lim_{n \to \infty} (a_n + b_n) = p + q$.`,
      theoremsUsed: ['Definition 5.3.1', 'Norm triangle inequality (Chapter 3)'],
      commonMistakes: [
        String.raw`Applying convergence with $\eps$ instead of $\eps/2$ and ending up with $< 2\eps$ instead of $< \eps$.`,
        String.raw`Using the same index $N$ for both $a_n \to p$ and $b_n \to q$ instead of extracting separate $N_1, N_2 \in \N$ and taking $N := \max(N_1, N_2)$.`,
      ],
    },
    {
      id: 'ch5-ex-5-9-4',
      title: 'Convergence via the Infimum of Tail Suprema',
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Orange Exercise 5.9.4',
      difficulty: 'challenging',
      problem: String.raw`Let $(X, \dist)$ be a metric space and let $a: \N \to X$ be a bounded sequence in $X$. Let $p \in X$, and define the sequence $s: \N \to \R$ by
$$s_k := \sup\{\dist(a_l, p) \mid l \in \N,\ l \ge k\}.$$
Show that $\lim_{n \to \infty} a_n = p$ if and only if
$$\inf_{k \in \N} s_k = 0,$$
where $\inf_{k \in \N} s_k := \inf\{s_k \mid k \in \N\}$.`,
      hint: String.raw`First observe why each $s_k \in \R$ exists (boundedness of $(a_n)$ + triangle inequality) and why $0$ is automatically a lower bound for $\{s_k \mid k \in \N\}$. Then use the $\eps$-characterization of the infimum (Chapter 4): since $0$ is a lower bound, $\inf_{k \in \N} s_k = 0 \iff \foralltext \eps > 0, \existstext k \in \N, s_k < \eps$. Careful in the ($\Rightarrow$) direction: use $\eps/2$ so that $s_N \le \eps/2 < \eps$ (strict inequality)!`,
      skeleton: String.raw`**Preliminary check (well-definedness & lower bound):**
- Show each set $A_k := \{\dist(a_l, p) \mid l \ge k\}$ is nonempty and bounded above (using boundedness of $a$), so $s_k = \sup A_k \in \R$ exists, and $s_k \ge \dist(a_k, p) \ge 0$ for all $k \in \N$. Thus $0$ is a lower bound of $S := \{s_k \mid k \in \N\}$.

**Direction 1 ($\Rightarrow$):** Assume $\lim_{n \to \infty} a_n = p$. Show $\inf S = 0$ via the $\eps$-characterization of infimum:
- We already know $0$ is a lower bound for $S$.
- Let $\eps > 0$. Apply $a_n \to p$ with tolerance $\eps/2 > 0$ to get $N \in \N$ such that $\dist(a_l, p) < \eps/2$ for all $l \ge N$.
- Conclude $\eps/2$ is an upper bound for $A_N$, hence $s_N = \sup A_N \le \eps/2 < \eps = 0 + \eps$.
- By the alternative characterization of the infimum, $\inf_{k \in \N} s_k = 0$.

**Direction 2 ($\Leftarrow$):** Assume $\inf_{k \in \N} s_k = 0$. Show $\lim_{n \to \infty} a_n = p$:
- Let $\eps > 0$. By the $\eps$-characterization of $\inf S = 0$, $\existstext k_0 \in \N$ such that $s_{k_0} < 0 + \eps = \eps$.
- Choose $N := k_0 \in \N$.
- Let $n \ge N$. Since $\dist(a_n, p) \in A_{k_0}$ and $s_{k_0} = \sup A_{k_0}$, conclude $\dist(a_n, p) \le s_{k_0} < \eps$.`,
      solution: String.raw`For each $k \in \N$, set $A_k := \{\dist(a_l, p) \mid l \in \N,\ l \ge k\}$, and let $S := \{s_k \mid k \in \N\}$.

**Well-definedness and lower bound:** Because $a: \N \to X$ is bounded, there exist $q \in X$ and $M > 0$ such that $\dist(a_l, q) \le M$ for all $l \in \N$. By the triangle inequality, for every $l \in \N$,
$$0 \le \dist(a_l, p) \le \dist(a_l, q) + \dist(q, p) \le M + \dist(q, p).$$
Hence each $A_k$ is nonempty (since $\dist(a_k, p) \in A_k$) and bounded above by $M + \dist(q, p)$, so $s_k = \sup A_k \in \R$ exists for every $k \in \N$. Moreover, for every $k \in \N$,
$$s_k = \sup A_k \ge \dist(a_k, p) \ge 0.$$
Thus $0$ is a lower bound for the nonempty set $S$, so $\inf_{k \in \N} s_k$ exists in $\R$.

**("Only if" $\Rightarrow$):** Assume that $\lim_{n \to \infty} a_n = p$. We prove that $\inf S = 0$ using the alternative ($\eps$-)characterization of the infimum. We already established that $0$ is a lower bound for $S$.

Let $\eps > 0$. Then $\eps/2 > 0$. Since $\lim_{n \to \infty} a_n = p$, there exists $N \in \N$ such that for all $l \ge N$,
$$\dist(a_l, p) < \frac{\eps}{2}.$$
Therefore $\eps/2$ is an upper bound for the set $A_N = \{\dist(a_l, p) \mid l \in \N,\ l \ge N\}$. Because $s_N = \sup A_N$ is the *least* upper bound of $A_N$, we obtain
$$s_N \le \frac{\eps}{2} < \eps = 0 + \eps.$$
Since $0$ is a lower bound for $S$ and for every $\eps > 0$ there exists $s_N \in S$ with $s_N < 0 + \eps$, it follows that $\inf_{k \in \N} s_k = 0$.

**("If" $\Leftarrow$):** Assume that $\inf_{k \in \N} s_k = 0$. We show that $\lim_{n \to \infty} a_n = p$.

Let $\eps > 0$. Since $\inf S = 0$, by the $\eps$-characterization of the infimum (as $0 + \eps$ is not a lower bound for $S$), there exists $k_0 \in \N$ such that
$$s_{k_0} < 0 + \eps = \eps.$$
Choose $N := k_0 \in \N$.

Let $n \ge N$. Then $n \ge k_0$, so $\dist(a_n, p) \in A_{k_0}$. Because $s_{k_0} = \sup A_{k_0}$ is an upper bound for $A_{k_0}$, we have
$$\dist(a_n, p) \le s_{k_0} < \eps.$$
Hence $\lim_{n \to \infty} a_n = p$.`,
      theoremsUsed: [
        'Definition 5.2.1',
        'Definition 5.3.1',
        'Completeness Axiom & Alternative Characterization of Infimum (Chapter 4)',
      ],
      commonMistakes: [
        String.raw`Using $\dist(a_l, p) < \eps$ instead of $\eps/2$ in the ($\Rightarrow$) direction: a strict upper bound $\eps$ on $A_N$ only implies $\sup A_N \le \eps$, NOT the strict inequality $s_N < \eps$ needed for the $\eps$-characterization of the infimum!`,
        String.raw`Forgetting to check that $0$ is a lower bound of $\{s_k \mid k \in \N\}$ (the $\eps$-condition alone only shows $\inf S \le 0$, not $= 0$).`,
      ],
    },
    {
      id: 'ch5-ex-5-9-5',
      title: String.raw`Limit of the Re-indexed Sequence $b_n = 10 \cdot a(\lceil \sqrt{n} \rceil)$`,
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Orange Exercise 5.9.5',
      difficulty: 'exam-standard',
      problem: String.raw`Let $a: \N \to \R$ be a sequence in $\R$, let $p \in \R$, and assume that $\lim_{n \to \infty} a_n = p$. Define the sequence $b: \N \to \R$ by
$$b_n := 10 \cdot a(\lceil \sqrt{n} \rceil).$$
Determine whether $\lim_{n \to \infty} b_n$ exists, and if it does, determine its value with a complete proof.`,
      hint: String.raw`As $n \to \infty$, the index $m_n := \lceil \sqrt{n} \rceil$ also grows arbitrarily large, so $a(\lceil \sqrt{n} \rceil)$ should converge to $p$ and $b_n$ should converge to $10p$. Given $N_0 \in \N$ from $a_m \to p$ (with tolerance $\eps/10$), choose $N := N_0^2 \in \N$ so that $n \ge N \implies \lceil \sqrt{n} \rceil \ge \sqrt{n} \ge N_0$. (Alternatively, prove $a(\lceil \sqrt{n} \rceil) \to p$ first and apply Theorem 5.7.1(ii) with $\lambda_n = 10$.)`,
      skeleton: String.raw`- **Answer:** The limit exists and equals $10p$.
- Let $\eps > 0$. Then $\eps/10 > 0$.
- Since $\lim_{m \to \infty} a_m = p$, $\existstext N_0 \in \N$ such that $\foralltext m \ge N_0$, $|a(m) - p| < \eps/10$.
- Choose $N := N_0^2$. Verify $N \in \N$.
- Let $n \ge N$. Show $\lceil \sqrt{n} \rceil \in \N$ and $\lceil \sqrt{n} \rceil \ge \sqrt{n} \ge N_0$.
- Conclude $|b_n - 10p| = 10 |a(\lceil \sqrt{n} \rceil) - p| < 10 \cdot \frac{\eps}{10} = \eps$.`,
      solution: String.raw`**Claim:** The limit $\lim_{n \to \infty} b_n$ exists and equals $10p$.

**Proof:** We show directly from Definition 5.3.1 (in $(\R, \dR)$) that $\lim_{n \to \infty} b_n = 10p$.

Let $\eps > 0$. Then $\eps/10 > 0$.

Since $\lim_{m \to \infty} a(m) = p$, there exists $N_0 \in \N$ such that for all $m \in \N$ with $m \ge N_0$,
$$|a(m) - p| < \frac{\eps}{10}.$$

Choose $N := N_0^2$. Because $N_0 \in \N$, we have $N \in \N$.

Let $n \ge N$. Since $n \ge N_0^2 \ge 0$ and the square root function is increasing on $[0, \infty)$, we have
$$\lceil \sqrt{n} \rceil \ge \sqrt{n} \ge \sqrt{N_0^2} = N_0.$$
Furthermore, since $\sqrt{n} \ge 0$, its ceiling $m := \lceil \sqrt{n} \rceil$ is a natural number satisfying $m \ge N_0$. Therefore
$$\begin{aligned}
|b_n - 10p|
&= \left|10 \cdot a(\lceil \sqrt{n} \rceil) - 10p\right| \\
&= 10 \left|a(\lceil \sqrt{n} \rceil) - p\right| \\
&< 10 \cdot \frac{\eps}{10} = \eps.
\end{aligned}$$

Hence $\lim_{n \to \infty} b_n = 10p$.

*(Alternative approach: prove $\lim_{n \to \infty} a(\lceil \sqrt{n} \rceil) = p$ using the same choice $N := N_0^2$ with tolerance $\eps$, and then conclude $\lim_{n \to \infty} 10 \cdot a(\lceil \sqrt{n} \rceil) = 10p$ by Proposition 5.4.1 and Theorem 5.7.1(ii).)*`,
      theoremsUsed: ['Definition 5.3.1', 'Example 5.3.2', 'Theorem 5.7.1(ii) (alternative approach)'],
      commonMistakes: [
        String.raw`Forgetting to divide $\eps$ by $10$ when applying $\lim_{m \to \infty} a_m = p$, which leaves a factor of $10\eps$ at the end.`,
        String.raw`Choosing $N := \sqrt{N_0}$ instead of $N := N_0^2$ (mixing up the direction of squaring, and getting a non-integer $N$).`,
        String.raw`Forgetting to note that $\lceil \sqrt{n} \rceil \in \N$ so that it is a valid input to the function $a: \N \to \R$.`,
      ],
    },
    {
      id: 'ch5-ex-5-6-4',
      title: 'Eventually Equal Sequences Have the Same Limit (Proposition 5.6.4)',
      chapterIds: [5],
      primaryChapter: 5,
      theme: 'sequences-general',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — §5.6 (Proof of Proposition 5.6.4)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove Proposition 5.6.4: Let $(X, \dist)$ be a metric space and let $a: \N \to X$ and $b: \N \to X$ be two sequences such that there exists $N_0 \in \N$ with
$$a_n = b_n \quad \text{for all } n \ge N_0.$$
Show that $(a_n)$ converges if and only if $(b_n)$ converges, and that if the sequences converge, they have the same limit.`,
      hint: String.raw`Follow the remark in §5.6 and use Proposition 5.6.3! First prove directly that $\lim_{n \to \infty} \dist(a_n, b_n) = 0$ (using $N := N_0$). Then apply Proposition 5.6.3 in both directions.`,
      skeleton: String.raw`1. **Show $\lim_{n \to \infty} \dist(a_n, b_n) = 0$:**
   - Let $\eps > 0$. Choose $N := N_0 \in \N$.
   - For all $n \ge N$, $a_n = b_n$, so $|\dist(a_n, b_n) - 0| = \dist(a_n, a_n) = 0 < \eps$.
2. **Forward direction ($\Rightarrow$):** Assume $(a_n)$ converges, say $\lim_{n \to \infty} a_n = p \in X$.
   - Since $\lim_{n \to \infty} a_n = p$ and $\lim_{n \to \infty} \dist(a_n, b_n) = 0$, apply Proposition 5.6.3 to conclude $\lim_{n \to \infty} b_n = p$.
3. **Reverse direction ($\Leftarrow$):** Assume $(b_n)$ converges, say $\lim_{n \to \infty} b_n = q \in X$.
   - By symmetry $\dist(b_n, a_n) = \dist(a_n, b_n) \to 0$, so Proposition 5.6.3 gives $\lim_{n \to \infty} a_n = q$.
4. **Equal limits:** Conclude both sequences have the exact same limit (unique by Proposition 5.5.1).`,
      solution: String.raw`We first prove that $\lim_{n \to \infty} \dist(a_n, b_n) = 0$ in $\R$.

Let $\eps > 0$. Choose $N := N_0 \in \N$. Let $n \ge N$. By assumption $a_n = b_n$, so
$$\dR(\dist(a_n, b_n), 0) = |\dist(a_n, b_n) - 0| = \dist(a_n, a_n) = 0 < \eps.$$
Hence $\lim_{n \to \infty} \dist(a_n, b_n) = 0$. By symmetry of the metric, we also have $\lim_{n \to \infty} \dist(b_n, a_n) = 0$.

**("Only if" $\Rightarrow$):** Suppose $(a_n)$ converges. Then there exists $p \in X$ such that $\lim_{n \to \infty} a_n = p$. Because $\lim_{n \to \infty} a_n = p$ and $\lim_{n \to \infty} \dist(a_n, b_n) = 0$, Proposition 5.6.3 implies that $(b_n)$ also converges and $\lim_{n \to \infty} b_n = p$.

**("If" $\Leftarrow$):** Suppose $(b_n)$ converges. Then there exists $q \in X$ such that $\lim_{n \to \infty} b_n = q$. Because $\lim_{n \to \infty} b_n = q$ and $\lim_{n \to \infty} \dist(b_n, a_n) = 0$, Proposition 5.6.3 (with the roles of $a$ and $b$ interchanged) implies that $(a_n)$ also converges and $\lim_{n \to \infty} a_n = q$.

In particular, $(a_n)$ converges if and only if $(b_n)$ converges, and whenever they converge, their limits are equal (and unique by Proposition 5.5.1).`,
      theoremsUsed: ['Definition 5.3.1', 'Proposition 5.5.1', 'Proposition 5.6.3'],
      commonMistakes: [
        String.raw`Proving only "if $a_n \to p$ then $b_n \to p$" and forgetting to state the reverse implication (or explain the symmetry between $a$ and $b$).`,
        String.raw`In a direct $\eps$-$N$ proof (without Proposition 5.6.3), forgetting to take $N := \max(N_0, N_1)$ so that both $a_n = b_n$ AND $\dist(a_n, p) < \eps$ hold simultaneously.`,
      ],
    },
  ],
};
