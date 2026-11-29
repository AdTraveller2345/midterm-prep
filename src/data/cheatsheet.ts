import type { CheatsheetTab } from '../types/content';

export const cheatsheetTabs: CheatsheetTab[] = [
  // =========================================================================
  // TAB 1: Proof Boilerplate & Quantifiers
  // =========================================================================
  {
    id: 'proofs',
    label: 'Proof Boilerplate & Quantifiers',
    subtitle:
      'Block-by-block course proof style, quantifier rules, negation, and exam-ready templates (Ch. 2 & App. A)',
    tables: [
      {
        id: 'forall-exists-square',
        title: String.raw`The $\forall / \exists$ Square: Proving vs. Using Quantifiers (Sec. 2.3.5 & App. A.6)`,
        description:
          'Peel outer quantifiers layer-by-layer. Always verify domain membership immediately after Choose or Use.',
        headers: [
          'Statement',
          'When You Want to PROVE It',
          'When You Know It & Want to USE It',
          'Key Pitfall',
        ],
        rows: [
          [
            String.raw`$\forall a \in A,\ P(a)$`,
            String.raw`**Introduce arbitrary variable:**

Let $a \in A$.
*(continue proving $P(a)$)*
We conclude that $P(a)$ holds.`,
            String.raw`**Instantiate with a specific value:**

Use $a := \text{val}$ in $(\ast)$.
Indeed, $\text{val} \in A$.
It holds that $P(\text{val})$.`,
            String.raw`Do **not** pick a specific number when *proving* $\forall$; do **not** forget to verify $\text{val} \in A$ when *using* $\forall$.`,
          ],
          [
            String.raw`$\exists a \in A,\ P(a)$`,
            String.raw`**Witness & verify:**

Choose $a := \text{expr}$.
Indeed, $a \in A$.
*(continue proving $P(a)$)*
We conclude that $P(a)$ holds.`,
            String.raw`**Extract / eliminate:**

Obtain such an $a \in A$.
*(or: Obtain $a \in A$ according to $(\ast)$.)*`,
            String.raw`After knowing $\exists a \in A, P(a)$, the variable $a$ is **not yet in scope** until you write *Obtain such an $a \in A$*.`,
          ],
        ],
      },
    ],
    cards: [
      {
        id: 'proof-implication',
        title: String.raw`Implication ($A \implies B$)`,
        badge: 'Boilerplate',
        chapterRef: 'App. A.7 & A.18',
        content: String.raw`**Goal:** Prove $A \implies B$.

- **Assume** $A$.
- **We need to show that** $B$.
- *(derive $B$ using $A$ and known facts)*
- **We conclude that** $B$.

**Critical symbol warning (App. A.18):**
- $A \implies B$ means *"if $A$, then $B$"* — it is a logical statement, **not** a connective meaning *"therefore"*.
- When chaining deductions, write *"It holds that ..."*, *"Hence ..."*, or *"Therefore ..."* instead of stringing $\implies$ arrows between sentences.`,
      },
      {
        id: 'proof-iff-conjunction',
        title: String.raw`If-and-Only-If ($A \iff B$) & Conjunction ($A \land B$)`,
        badge: 'Boilerplate',
        chapterRef: 'App. A.16',
        content: String.raw`**Goal:** Prove $A \iff B$ (*both directions must be proved separately*).

- **We show both directions.**
- **First, we show** $A \implies B$: Assume $A$. *(...)* We conclude that $B$.
- **Next, we show** $B \implies A$: Assume $B$. *(...)* We conclude that $A$.
- **This concludes the proof that** $A \iff B$.

**Goal:** Prove $A \land B$ (e.g., the two conditions for $\sup A = M$).

- **We show both statements.**
- First, we show $A$. *(...)* We conclude that $A$.
- Next, we show $B$. *(...)* We conclude that $B$.`,
      },
      {
        id: 'proof-contradiction',
        title: 'Proof by Contradiction',
        badge: 'Boilerplate',
        chapterRef: 'Sec. 2.9 & App. A.12',
        content: String.raw`**Goal:** Prove $P$.

- **We argue by contradiction. Suppose** $\neg P$.
- *(push the negation through all quantifiers using De Morgan's laws, then derive a statement contradicting an axiom, hypothesis, or theorem)*
- **Contradiction. We conclude that** $P$ **holds.**

**High-frequency midterm uses:**
- Uniqueness of limits (**Prop. 5.5.1**): suppose $p \neq q$, set $\eps := \dist(p, q)/2 > 0$.
- Irrationality of $\sqrt{2}$ (**Prop. 4.5.4**) & Archimedean property (**Prop. 4.5.1**).
- Proving non-convergence of oscillating sequences (e.g., $(-1)^n$).
- Proving $x \geq c$ from $\forall \eps > 0,\ x > c - \eps$ (suppose $x < c$, use $\eps := c - x > 0$).`,
      },
      {
        id: 'proof-induction',
        title: String.raw`Natural Induction on $\N$`,
        badge: 'Boilerplate',
        chapterRef: 'Sec. 2.7 & App. A.14',
        content: String.raw`**Goal:** Prove $\forall n \in \N,\ P(n)$. *(Course convention: $0 \in \N$!)*

- **We use induction on** $n \in \N$.
- **Base case:** We first show $P(0)$ holds *(or $P(n_0)$ if the statement is for all $n \geq n_0$)*. *(...)* We conclude that $P(0)$ holds.
- **Induction step:** Let $k \in \N$ and **assume that** $P(k)$ **holds** *(induction hypothesis)*. We need to show that $P(k+1)$ holds. *(...)* We conclude that $P(k+1)$ holds.
- **By induction, we conclude that for all** $n \in \N$, $P(n)$ **holds.**

**Exam tip:** Essential for Bernoulli's inequality (**Prop. 4.8.1**) and for proving boundedness/monotonicity of recursively defined sequences.`,
      },
      {
        id: 'proof-negation-quantifiers',
        title: 'Quantifier Negation Rules (De Morgan)',
        badge: 'Exam Core',
        chapterRef: 'Sec. 2.8',
        content: String.raw`**Flip every quantifier and negate the inner predicate:**
$$\neg\bigl(\forall a \in A,\ P(a)\bigr) \iff \exists a \in A,\ \neg P(a)$$
$$\neg\bigl(\exists a \in A,\ P(a)\bigr) \iff \forall a \in A,\ \neg P(a)$$
$$\neg(A \implies B) \iff A \land (\neg B)$$

**Must-know analysis negations:**
- **Not converging to $p$** ($\lim_{n\to\infty} a_n \neq p$):
  $$\exists \eps > 0,\ \forall N \in \N,\ \exists n \geq N,\ \dist(a_n, p) \geq \eps$$
- **Divergent** ($(a_n)$ does not converge to *any* $p \in X$):
  $$\forall p \in X,\ \exists \eps > 0,\ \forall N \in \N,\ \exists n \geq N,\ \dist(a_n, p) \geq \eps$$
- **Unbounded in $(X, \dist)$:**
  $$\forall q \in X,\ \forall M > 0,\ \exists n \in \N,\ \dist(a_n, q) > M$$
- **Unbounded in a normed space $(V, \|\cdot\|)$:** $\forall M > 0,\ \exists n \in \N,\ \|a_n\| > M$.
- **$M$ is not an upper bound of $A$:** $\exists a \in A,\ a > M$.`,
      },
      {
        id: 'proof-pick-roll-leave-open',
        title: 'Making Hard Choices: Pick-and-Roll & Leave-It-Open',
        badge: 'Strategy',
        chapterRef: 'Sec. 2.5',
        content: String.raw`Choosing a witness for $\exists$ (like $N$ or $a \in A$) or instantiating a $\forall$ is the hardest step. Two course workflows:

- **Pick and Roll (Sec. 2.5.1):** Pick a concrete test value (e.g., $N := 10$), push the proof to the final inequality, see why it fails (e.g., $1/10 < \eps$ fails for small $\eps$), and reverse-engineer a choice depending on $\eps$.
- **Leave It Open (Sec. 2.5.2):** Write a placeholder ($?N?$) in the proof framework, reach the target inequality at the end (e.g., $1/?N? < \eps \iff ?N? > 1/\eps$), and then backfill the choice *before* it is used.

**Scope rule (App. A.17):** A variable can only depend on variables introduced *earlier* in the proof (e.g., $N$ may depend on $\eps$, never on $n$). Do scratchwork separately, then present the clean forward proof.`,
      },
      {
        id: 'template-sup-inf',
        title: String.raw`Template: Proving $\sup A = M$ or $\inf A = m$`,
        badge: 'Template',
        chapterRef: 'Props. 4.3.1–4.3.2',
        content: String.raw`**To prove $\sup A = M$ via Prop. 4.3.1:**
1. *Upper bound:* Let $a \in A$. *(...)* We conclude that $a \leq M$.
2. *Arbitrarily close element:* Let $\eps > 0$. Choose $a := \dots$ Indeed, $a \in A$. We conclude that $a > M - \eps$.
3. *Close:* By Proposition 4.3.1, $\sup A = M$.

**To prove $\inf A = m$ via Prop. 4.3.2:**
1. *Lower bound:* Let $a \in A$. *(...)* We conclude that $m \leq a$.
2. *Arbitrarily close element:* Let $\eps > 0$. Choose $a := \dots$ Indeed, $a \in A$. We conclude that $a < m + \eps$.
3. *Close:* By Proposition 4.3.2, $\inf A = m$.

**Large-$\eps$ safeguard:** Remember $\eps$ can be huge (e.g., $\eps = 1000$)! Clamp interval witnesses with $\max$/$\min$, e.g., $a := \min(1 + \eps/2,\ 2)$ so $a \in (1, 4)$ for *all* $\eps > 0$.`,
      },
      {
        id: 'template-seq-limit',
        title: String.raw`Template: Proving $\lim_{n\to\infty} a_n = L$ (Definition)`,
        badge: 'Template',
        chapterRef: 'Def. 5.3.1',
        content: String.raw`**Goal:** Prove $\forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ \dist(a_n, L) < \eps$.

- Let $\eps > 0$.
- *(If needed, invoke Archimedean property Prop. 4.5.1 or ceiling Def. 4.5.2)*
- Choose $N := \max\bigl(1,\ \lceil \dots \rceil + 1\bigr)$ *(or an explicit $k \in \N$ obtained from Prop. 4.5.1)*.
- Indeed, $N \in \N$.
- Let $n \geq N$.
- We conclude that
$$\dist(a_n, L) = \dots \leq \dots < \eps.$$
- This concludes the proof that $\lim_{n \to \infty} a_n = L$.

**Check:** Make sure $N \geq 0$ (so $N \in \N$!) and that any division by $n$ has $n \geq N \geq 1$.`,
      },
      {
        id: 'template-divergence',
        title: String.raw`Template: Proving $\lim_{n\to\infty} a_n = \pm\infty$`,
        badge: 'Template',
        chapterRef: 'Def. 6.5.1',
        content: String.raw`**Goal for $+\infty$:** $\forall M \in \R,\ \exists N \in \N,\ \forall n \geq N,\ a_n > M$.

- Let $M \in \R$.
- Choose $N := \max\bigl(1,\ \lceil \dots \rceil + 1\bigr)$ *(using $\max$ guarantees $N \in \N$ even when $M \leq 0$!)*.
- Indeed, $N \in \N$.
- Let $n \geq N$.
- We conclude that $a_n \geq \dots > M$.
- This concludes the proof that $\lim_{n\to\infty} a_n = \infty$.

**For $-\infty$:** Same structure, ending with $a_n \leq \dots < M$. Often faster: show $-a_n \to \infty$ and cite **Proposition 6.6.2(1)**.`,
      },
      {
        id: 'template-metric',
        title: 'Template: Verifying (or Disproving) a Metric',
        badge: 'Template',
        chapterRef: 'Def. 3.4.1',
        content: String.raw`**To prove $d : X \times X \to \R$ is a distance, verify all 5 blocks:**
1. **Positivity:** Let $a, b \in X$. Show $d(a, b) \geq 0$.
2. **Non-degeneracy:** Let $a, b \in X$. Assume $d(a, b) = 0$. Show $a = b$.
3. **Symmetry:** Let $a, b \in X$. Show $d(a, b) = d(b, a)$.
4. **Triangle inequality:** Let $a, b, c \in X$. Show $d(a, c) \leq d(a, b) + d(b, c)$.
5. **Reflexivity:** Let $a \in X$. Show $d(a, a) = 0$.

**To disprove $d$ is a distance:** Exhibit one concrete counterexample violating a single axiom (state which axiom fails and plug in explicit points $a, b$ or $a, b, c$).`,
      },
    ],
  },

  // =========================================================================
  // TAB 2: Metrics, Norms & Real Numbers (Ch. 3-4)
  // =========================================================================
  {
    id: 'metrics-reals',
    label: 'Metrics, Norms & Real Numbers (Ch. 3–4)',
    subtitle:
      'Metric & norm axioms, standard norms, reverse triangle inequality, completeness, sup/inf characterizations, Archimedean property, and Bernoulli',
    tables: [
      {
        id: 'metric-vs-norm-axioms',
        title: String.raw`Metric Axioms (Def. 3.4.1) vs. Norm Axioms (Def. 3.5.2)`,
        description:
          'Every norm on a vector space V induces a distance d(x, y) := ||x - y|| (Proposition 3.5.6). Note that metrics have 5 axioms while norms have 4 (||0|| = 0 follows from absolute homogeneity with lambda = 0).',
        headers: [
          'Property',
          String.raw`Distance / Metric $d : X \times X \to \R$ (Def. 3.4.1)`,
          String.raw`Norm $\|\cdot\| : V \to \R$ (Def. 3.5.2)`,
        ],
        rows: [
          [
            '**1. Positivity**',
            String.raw`$\forall a, b \in X,\ d(a, b) \geq 0$`,
            String.raw`$\forall v \in V,\ \|v\| \geq 0$`,
          ],
          [
            '**2. Non-degeneracy**',
            String.raw`$\forall a, b \in X,\ d(a, b) = 0 \implies a = b$`,
            String.raw`$\forall v \in V,\ \|v\| = 0 \implies v = 0$`,
          ],
          [
            '**3. Symmetry / Homogeneity**',
            String.raw`**Symmetry:** $\forall a, b \in X,\ d(a, b) = d(b, a)$`,
            String.raw`**Absolute homogeneity:** $\forall \lambda \in \R,\ \forall v \in V,\ \|\lambda v\| = |\lambda|\,\|v\|$`,
          ],
          [
            '**4. Triangle inequality**',
            String.raw`$\forall a, b, c \in X,\ d(a, c) \leq d(a, b) + d(b, c)$`,
            String.raw`$\forall v, w \in V,\ \|v + w\| \leq \|v\| + \|w\|$`,
          ],
          [
            '**5. Reflexivity**',
            String.raw`$\forall a \in X,\ d(a, a) = 0$`,
            String.raw`*(Automatic from #3: $\|0\| = \|0 \cdot v\| = 0 \cdot \|v\| = 0$)*`,
          ],
        ],
      },
      {
        id: 'standard-norms-rd',
        title: String.raw`Standard Norms on $\R^d$ & Induced Metric (Sec. 3.5)`,
        description: String.raw`For $x = (x_1, \dots, x_d) \in \R^d$. Every norm induces a metric via Proposition 3.5.6.`,
        headers: ['Name', 'Formula', 'Induced Metric / Notes', 'Reference'],
        rows: [
          [
            String.raw`Absolute value on $\R$ ($d=1$)`,
            String.raw`$|x| = \sqrt{x^2}$`,
            String.raw`$\dR(x, y) = |x - y|$`,
            'Ex. 3.5.4, Rem. 3.5.7',
          ],
          [
            String.raw`$1$-norm (Manhattan)`,
            String.raw`$\|x\|_1 := \sum_{i=1}^d |x_i|$`,
            String.raw`$d_1(x, y) = \sum_{i=1}^d |x_i - y_i|$`,
            String.raw`Ex. 3.5.5 ($p = 1$)`,
          ],
          [
            String.raw`$2$-norm (Euclidean)`,
            String.raw`$\|x\|_2 := \sqrt{\sum_{i=1}^d x_i^2}$`,
            String.raw`$\dist_{\R^d}(x, y) = \|x - y\|_2$; uses Cauchy–Schwarz`,
            'Ex. 3.5.3, Rem. 3.5.7',
          ],
          [
            String.raw`$p$-norm ($p \in [1, \infty)$)`,
            String.raw`$\|x\|_p := \left(\sum_{i=1}^d |x_i|^p\right)^{1/p}$`,
            String.raw`Not a norm for $0 < p < 1$ (triangle ineq. fails!)`,
            'Ex. 3.5.5',
          ],
          [
            String.raw`$\infty$-norm (Max norm)`,
            String.raw`$\|x\|_\infty := \max_{1 \leq i \leq d} |x_i|$`,
            String.raw`$d_\infty(x, y) = \max_{1 \leq i \leq d} |x_i - y_i|$`,
            String.raw`Standard on $\R^d$`,
          ],
          [
            String.raw`Induced metric on $(V, \|\cdot\|)$`,
            String.raw`$d_{\|\cdot\|}(x, y) := \|x - y\|$`,
            String.raw`Turns any normed vector space into a metric space`,
            'Proposition 3.5.6',
          ],
        ],
      },
    ],
    cards: [
      {
        id: 'reverse-triangle',
        title: 'Reverse Triangle Inequality',
        badge: 'Lemma 3.6.1',
        chapterRef: 'Sec. 3.6',
        content: String.raw`**Normed vector space form (Lemma 3.6.1):** For all $v, w \in V$,
$$\bigl|\,\|v\| - \|w\|\,\bigr| \leq \|v - w\|.$$
*Proof trick:* Write $v = (v - w) + w$, apply $\|v\| \leq \|v - w\| + \|w\|$, then swap $v$ and $w$.

**Metric space form** *(from Def. 3.4.1(3) & (4))*: For all $x, y, z \in X$,
$$\bigl|\dist(x, z) - \dist(y, z)\bigr| \leq \dist(x, y).$$

**Real numbers special case:** $\bigl||a| - |b|\bigr| \leq |a - b|$. Useful whenever bounding $|a_n| - |L|$ or showing $a_n \to L \implies \|a_n\| \to \|L\|$.`,
      },
      {
        id: 'open-ball',
        title: 'Open Ball in a Metric Space',
        badge: 'Def. 3.4.4',
        chapterRef: 'Sec. 3.4',
        content: String.raw`Let $(X, \dist)$ be a metric space, $p \in X$, and $r > 0$. The **(open) ball** around $p$ with radius $r$ is
$$B(p, r) := \{ q \in X \mid \dist(q, p) < r \}.$$

- **Strict inequality** ($< r$, never $\leq r$) and **strictly positive radius** ($r > 0$).
- In $(\R, \dR)$: $B(p, r) = (p - r,\ p + r)$.
- In a normed space $(V, \|\cdot\|)$: every open ball $B(z, r)$ is convex (**Ex. 3.7.5**).
- Convergence rephrased: $a_n \to p \iff \forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ a_n \in B(p, \eps)$.`,
      },
      {
        id: 'completeness-axiom',
        title: 'Completeness Axiom, Bounds & Max/Min',
        badge: 'Axiom 4.2.7',
        chapterRef: 'Sec. 4.2 & 4.4',
        content: String.raw`**Bounds (Defs. 4.2.1 & 4.2.3):** $M$ is an upper bound of $A \subset \R$ if $\forall a \in A,\ a \leq M$ (lower bound: $m \leq a$). $A$ is **bounded** iff bounded both above and below.

**Supremum (Def. 4.2.4, Prop. 4.2.5):** $M = \sup A$ iff (1) $M$ is an upper bound of $A$, and (2) $M \leq L$ for every upper bound $L$ of $A$. If it exists, $\sup A$ is **unique**.

**Completeness Axiom (Axiom 4.2.7):** Every **non-empty** subset $A \subset \R$ that is **bounded from above** has a least upper bound $\sup A \in \R$.

**Infimum existence (Lemma 4.2.8, Def. 4.2.9):** Every **non-empty** $A \subset \R$ **bounded from below** has a greatest lower bound $\inf A = -\sup(-A) \in \R$.

**Max & Min (Def. 4.4.1, Props. 4.4.2–4.4.4):** $\max A$ must satisfy $\max A \in A$.
- If $\max A$ exists $\implies \sup A = \max A$.
- If $\sup A \in A \implies \max A = \sup A$ *(analogous for $\min$/$\inf$)*.`,
      },
      {
        id: 'alt-char-sup-inf',
        title: String.raw`Alternative Characterizations of $\sup$ & $\inf$`,
        badge: 'Exam Workhorse',
        chapterRef: 'Props. 4.3.1–4.3.2',
        content: String.raw`**Proposition 4.3.1 (Supremum):** Let $A \subset \R$ and $M \in \R$. Then ($A$ is non-empty, bounded from above, and $M = \sup A$) if and only if:
1. $M$ is an upper bound for $A$ ($\forall a \in A,\ a \leq M$), and
2. $\forall \eps > 0,\ \exists a \in A,\ a > M - \eps$.

**Proposition 4.3.2 (Infimum):** Let $A \subset \R$ and $m \in \R$. Then ($A$ is non-empty, bounded from below, and $m = \inf A$) if and only if:
1. $m$ is a lower bound for $A$ ($\forall a \in A,\ m \leq a$), and
2. $\forall \eps > 0,\ \exists a \in A,\ a < m + \eps$.

**Why exam gold:** Condition (2) automatically proves $A$ is non-empty! Remember: you **must** verify $a \in A$ for your witness, even when $\eps$ is very large.`,
      },
      {
        id: 'archimedean-density',
        title: String.raw`Archimedean Property & Density of $\Q$`,
        badge: 'Sec. 4.5',
        chapterRef: 'Props. 4.5.1–4.5.6',
        content: String.raw`- **Archimedean Property (Prop. 4.5.1):**
  $$\forall x \in \R,\ \exists m \in \N,\ x < m.$$
- **Ceiling function (Def. 4.5.2):** $\lceil x \rceil$ is the smallest $z \in \Z$ with $x \leq z$.
- **Density of $\Q$ (Prop. 4.5.3):** For all $a, b \in \R$ with $a < b$, there exists $q \in \Q$ with $a < q < b$.
- **$\sqrt{2}$ exists & is irrational (Props. 4.5.4–4.5.5):** $\nexists r \in \Q$ with $r^2 = 2$; $\sqrt{2} := \sup\{a \in \Q \mid a^2 \leq 2 \text{ and } a > 0\}$.
- **Density of irrationals (Cor. 4.5.6):** For all $a, b \in \R$ with $a < b$, there exists $r \in \R \setminus \Q$ with $a < r < b$.`,
      },
      {
        id: 'sup-inf-computation-rules',
        title: 'Computation Rules for Suprema & Infima',
        badge: 'Prop. 4.7.1',
        chapterRef: 'Sec. 4.7',
        content: String.raw`Let $A, B, C, D \subset \R$ be **non-empty**, with $A, B$ bounded from above and $C, D$ bounded from below. Define $A + B := \{a + b \mid a \in A, b \in B\}$ and $\lambda A := \{\lambda a \mid a \in A\}$. Then:
1. $\sup(A + B) = \sup A + \sup B$
2. $\inf(C + D) = \inf C + \inf D$
3. For all $\lambda \geq 0$: $\sup(\lambda A) = \lambda \sup A$
4. For all $\lambda \geq 0$: $\inf(\lambda C) = \lambda \inf C$
5. $\sup(-C) = -\inf C$
6. $\inf(-A) = -\sup A$

**Negative scalar trick:** For $\lambda < 0$, write $\lambda = -|\lambda|$ and combine (3)/(4) with (5)/(6): $\sup(\lambda C) = \lambda \inf C$ and $\inf(\lambda A) = \lambda \sup A$.`,
      },
      {
        id: 'bernoulli-inequality',
        title: "Bernoulli's Inequality & Binomial Truncation",
        badge: 'Prop. 4.8.1',
        chapterRef: 'Sec. 4.8',
        content: String.raw`**Proposition 4.8.1 (Bernoulli's inequality):** For all $a \geq -1$ and all $n \in \N$,
$$(1 + a)^n \geq 1 + n a.$$
*(Proved by induction on $n \in \N$; check $a \geq -1$ so $1 + a \geq 0$ preserves the inequality!)*

**Higher-order binomial truncation (for $b > 0$):** Since all terms in $(1 + b)^n = \sum_{k=0}^n \binom{n}{k} b^k$ are positive, keep any single term you need:
- $k = 2$: $(1 + b)^n \geq 1 + \binom{n}{2} b^2$ *(used to prove $\sqrt[n]{n} \to 1$, Prop. 6.7.2)*.
- $k = M$: $(1 + b)^n \geq \binom{n}{M} b^M$ *(used to prove $n^p / a^n \to 0$, Prop. 6.7.7)*.`,
      },
    ],
  },

  // =========================================================================
  // TAB 3: Sequences & Standard Limits (Ch. 5-6)
  // =========================================================================
  {
    id: 'sequences-limits',
    label: 'Sequences & Standard Limits (Ch. 5–6)',
    subtitle:
      'Metric & normed convergence, monotone convergence, real limit laws, squeeze theorem, improper limits, and exact citations for every standard sequence',
    tables: [
      {
        id: 'standard-sequences-table',
        title: 'Standard Sequences Quick Reference (Exact Lecture Citations)',
        description:
          'Never attribute these to Theorem 6.3.1! Cite the exact Proposition, Example, Corollary, or Definition below.',
        headers: ['Sequence $a_n$', 'Parameter Condition', 'Limit / Behavior', 'Exact Reference'],
        rows: [
          [
            String.raw`$a_n = c$`,
            String.raw`$c \in X$ (any metric space)`,
            String.raw`$\lim_{n\to\infty} c = c$`,
            '**Proposition 5.4.1**',
          ],
          [
            String.raw`$a_n = \dfrac{1}{n}$`,
            String.raw`$n \geq 1$`,
            String.raw`$\lim_{n\to\infty} \dfrac{1}{n} = 0$`,
            '**Example 5.4.2**',
          ],
          [
            String.raw`$a_n = q^n$`,
            String.raw`$q \in (-1, 1)$`,
            String.raw`$\lim_{n\to\infty} q^n = 0$`,
            '**Proposition 6.7.1**',
          ],
          [
            String.raw`$a_n = q^n$`,
            String.raw`$q = 1$`,
            String.raw`$\lim_{n\to\infty} 1^n = 1$`,
            '**Proposition 6.7.1**',
          ],
          [
            String.raw`$a_n = q^n$`,
            String.raw`$q > 1$`,
            String.raw`$\lim_{n\to\infty} q^n = \infty$ (diverges to $\infty$)`,
            '**Proposition 6.7.1**',
          ],
          [
            String.raw`$a_n = q^n$`,
            String.raw`$q \leq -1$`,
            String.raw`Diverges, **not** to $\infty$ or $-\infty$`,
            '**Proposition 6.7.1**',
          ],
          [
            String.raw`$a_n = \sqrt[n]{n}$`,
            String.raw`$n \geq 1$`,
            String.raw`$\lim_{n\to\infty} \sqrt[n]{n} = 1$`,
            '**Proposition 6.7.2**',
          ],
          [
            String.raw`$a_n = \sqrt[n]{c}$`,
            String.raw`$c > 0,\ n \geq 1$`,
            String.raw`$\lim_{n\to\infty} \sqrt[n]{c} = 1$`,
            '**Corollary 6.7.3**',
          ],
          [
            String.raw`$a_n = \left(1 + \dfrac{1}{n}\right)^n$`,
            String.raw`$n \geq 1$ (strictly inc., $\leq 3$)`,
            String.raw`$\lim_{n\to\infty} \left(1 + \dfrac{1}{n}\right)^n = e$`,
            '**Lemmas 6.7.4–6.7.5, Def. 6.7.6**',
          ],
          [
            String.raw`$a_n = \dfrac{n^p}{a^n}$`,
            String.raw`$a > 1,\ p > 0$`,
            String.raw`$\lim_{n\to\infty} \dfrac{n^p}{a^n} = 0$`,
            '**Proposition 6.7.7**',
          ],
        ],
      },
    ],
    cards: [
      {
        id: 'metric-conv-uniqueness',
        title: 'Metric Convergence, Uniqueness & Tail Equivalence',
        badge: 'Ch. 5 Core',
        chapterRef: 'Defs. 5.3.1, 5.3.3; Props. 5.5.1–5.6.4',
        content: String.raw`**Convergence (Def. 5.3.1):** In a metric space $(X, \dist)$, $\lim_{n\to\infty} a_n = p$ iff
$$\forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ \dist(a_n, p) < \eps.$$
A sequence is **divergent** (Def. 5.3.3) if it is not convergent.

**Key structural propositions:**
- **Uniqueness of limits (Prop. 5.5.1):** If $a_n \to p$ and $a_n \to q$, then $p = q$.
- **Distance to $0$ (Prop. 5.6.1):** $a_n \to p$ in $(X, \dist) \iff \dist(a_n, p) \to 0$ in $\R$.
- **Same limit criterion (Prop. 5.6.3):** If $a_n \to p$, then $b_n \to p \iff \dist(a_n, b_n) \to 0$.
- **Eventually equal (Prop. 5.6.4):** If $\exists N \in \N$ s.t. $\forall n \geq N,\ a_n = b_n$, then $(a_n)$ and $(b_n)$ share convergence and limit.`,
      },
      {
        id: 'conv-implies-bounded',
        title: String.raw`Convergent $\implies$ Bounded`,
        badge: 'Prop. 5.6.2',
        chapterRef: 'Sec. 5.2, 5.6 & 6.1',
        content: String.raw`**Boundedness:**
- *Metric space (Def. 5.2.1):* $\exists q \in X,\ \exists M > 0,\ \forall n \in \N,\ \dist(a_n, q) \leq M$.
- *Normed space (Prop. 5.2.2):* Bounded $\iff \exists M > 0,\ \forall n \in \N,\ \|a_n\| \leq M$.
- *Real sequence (Prop. 6.1.4):* Bounded $\iff$ bounded above and bounded below.

**Proposition 5.6.2:** Every convergent sequence in $(X, \dist)$ is bounded.
- *Proof key:* Take $\eps := 1$, obtain $N$, set $M := \max\bigl(\dist(a_0, p), \dots, \dist(a_{N-1}, p), 1\bigr)$.
- **Contrapositive (divergence test):** Unbounded $\implies$ divergent.
- **Converse is FALSE:** $a_n = (-1)^n$ is bounded, yet divergent.`,
      },
      {
        id: 'normed-limit-laws-shift',
        title: String.raw`Normed Limit Laws, Index Shift & $\R^d$`,
        badge: 'Thm. 5.7.1 & Prop. 5.8.1',
        chapterRef: 'Sec. 5.7–5.8 & 6.7',
        content: String.raw`**Theorem 5.7.1 (Normed space $(V, \|\cdot\|)$):** If $a_n \to p$, $b_n \to q$ in $V$ and $\lambda_n \to \mu$ in $\R$, then:
1. $\lim_{n\to\infty}(a_n + b_n) = p + q$
2. $\lim_{n\to\infty}(\lambda_n a_n) = \mu p$

**Proposition 5.8.1 (Index shift):** For any metric space $(X, \dist)$ and $k \in \N$,
$$\lim_{n\to\infty} a_n = p \iff \lim_{n\to\infty} a_{n+k} = p.$$
*(Crucial for recursive sequences $x_{n+1} = f(x_n)$ and for shifting $(1 + \frac{1}{n-1})^{n-1} \to e$!)*

**Proposition 6.7.8 (Componentwise in $(\R^d, \|\cdot\|_2)$):** $x^{(n)} \to z \iff \forall i \in \{1, \dots, d\},\ x^{(n)}_i \to z_i$.`,
      },
      {
        id: 'monotone-convergence',
        title: 'Monotone Convergence Theorem',
        badge: 'Thms. 6.2.1–6.2.2',
        chapterRef: 'Sec. 6.1–6.2',
        content: String.raw`**Monotonicity (Def. 6.1.1):** $(a_n)$ is **increasing** if $\forall n \in \N,\ a_{n+1} \geq a_n$, and **decreasing** if $\forall n \in \N,\ a_{n+1} \leq a_n$.

- **Theorem 6.2.1:** If $(a_n)$ is **increasing** and **bounded from above**, then $(a_n)$ converges and
  $$\lim_{n\to\infty} a_n = \sup_{n \in \N} a_n.$$
- **Theorem 6.2.2:** If $(a_n)$ is **decreasing** and **bounded from below**, then $(a_n)$ converges and
  $$\lim_{n\to\infty} a_n = \inf_{n \in \N} a_n.$$

**Exam tip:** Primary tool for recursive sequences — proves the limit *exists* before you solve $L = f(L)$.`,
      },
      {
        id: 'real-limit-theorems',
        title: 'Real Limit Theorems & Order Preservation',
        badge: 'Theorem 6.3.1',
        chapterRef: 'Sec. 6.3',
        content: String.raw`**Theorem 6.3.1:** Assume $a_n \to c$ and $b_n \to d$ in $\R$. Then:
1. **Sum:** $\lim_{n\to\infty}(a_n + b_n) = c + d$
2. **Product:** $\lim_{n\to\infty}(a_n b_n) = c \cdot d$
3. **Quotient:** If $d \neq 0$, then $\lim_{n\to\infty}(a_n / b_n) = c / d$
4. **Powers:** $\forall m \in \N$, $\lim_{n\to\infty} (a_n)^m = c^m$
5. **Roots:** If $a_n \geq 0$ for all $n \in \N$, then $\forall k \in \N \setminus \{0\}$, $\lim_{n\to\infty} (a_n)^{1/k} = c^{1/k}$

**Order preservation** *(direct consequence)*: If $a_n \leq b_n$ for all $n \geq N$ and both converge, then $c \leq d$. *(Strict $a_n < b_n$ only gives $c \leq d$, e.g., $0 < 1/n$!)*

**Exam pitfalls (Ex. 6.3.3):**
- Theorem 6.3.1 has **only items (1)–(5)** — standard limits are in Ch. 5 & Sec. 6.7!
- **Never** split a limit before verifying all component limits exist and denominator limit $d \neq 0$ (or explicitly state the chain is read backwards).`,
      },
      {
        id: 'squeeze-theorem',
        title: 'Squeeze Theorem',
        badge: 'Theorem 6.4.1',
        chapterRef: 'Sec. 6.4',
        content: String.raw`**Theorem 6.4.1:** Let $a, b, c : \N \to \R$. Suppose $\exists N \in \N$ such that for all $n \geq N$,
$$a_n \leq b_n \leq c_n,$$
and $\lim_{n\to\infty} a_n = \lim_{n\to\infty} c_n = L \in \R$. Then $\lim_{n\to\infty} b_n$ exists and equals $L$.

**Classic exam squeezes:**
- Oscillating factors: $-\frac{1}{n^2} \leq \frac{(-1)^n}{n^2} \leq \frac{1}{n^2}$ and $-\frac{1}{n+1} \leq \frac{\sin n}{n+1} \leq \frac{1}{n+1}$.
- $n$-th root of sums (e.g., $\sqrt[n]{5^n + n^2}$): for $n \geq N$, $5 = \sqrt[n]{5^n} \leq \sqrt[n]{5^n + n^2} \leq \sqrt[n]{2 \cdot 5^n} = 5\sqrt[n]{2} \to 5$ (by **Cor. 6.7.3**).

**Pitfall:** State the pointwise inequality for $n \geq N$ **without** $\lim$ signs first! Never write $\lim a_n \leq \lim b_n \leq \lim c_n$ before convergence of $(b_n)$ is proved.`,
      },
      {
        id: 'improper-limits-indeterminate',
        title: String.raw`Divergence to $\pm\infty$, Improper Laws & Indeterminate Forms`,
        badge: 'Sec. 6.5–6.6',
        chapterRef: 'Def. 6.5.1, Prop. 6.5.2, Thm. 6.6.1, Prop. 6.6.2',
        content: String.raw`**Definitions (Def. 6.5.1):**
- $a_n \to \infty \iff \forall M \in \R,\ \exists N \in \N,\ \forall n \geq N,\ a_n > M$.
- $a_n \to -\infty \iff \forall M \in \R,\ \exists N \in \N,\ \forall n \geq N,\ a_n < M$.
- **Prop. 6.5.2:** $a_n \to \infty \implies$ bounded below; $c_n \to -\infty \implies$ bounded above.

**Theorem 6.6.1 (Improper limit laws):** Assume $a_n \to \infty$, $c_n \to -\infty$, $(b_n)$ bounded below, $(d_n)$ bounded above, and $\lambda_n \geq \mu > 0$ for all $n \in \N$. Then:
1. $a_n + b_n \to \infty$
2. $c_n + d_n \to -\infty$
3. $\lambda_n a_n \to \infty$
4. $\lambda_n c_n \to -\infty$

**Proposition 6.6.2:** For $a : \N \to \R$ and $b : \N \to (0, \infty)$:
1. $\lim_{n\to\infty} a_n = \infty \iff \lim_{n\to\infty} (-a_n) = -\infty$
2. $\lim_{n\to\infty} b_n = \infty \iff \lim_{n\to\infty} \frac{1}{b_n} = 0$

**Indeterminate forms WARNING:** $\infty - \infty$, $0 \cdot \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$, $1^\infty$ have **NO** automatic limit law! Never plug $\infty$ or a diverging factor like $(-1)^n$ into **Theorem 6.3.1** — rewrite algebraically first.`,
      },
    ],
  },

  // =========================================================================
  // TAB 4: Exam Strategy Decision Trees
  // =========================================================================
  {
    id: 'decision-trees',
    label: 'Exam Strategy Decision Trees',
    subtitle:
      'Step-by-step playbooks for the 5 core Analysis 1 Midterm question archetypes',
    decisionTrees: [
      {
        id: 'dt-sup-inf',
        title: String.raw`1. How to find and prove $\sup A = M$ or $\inf A = m$?`,
        goal: String.raw`Identify the exact supremum or infimum of $A \subset \R$ and write a watertight course-style proof.`,
        steps: [
          {
            condition: String.raw`First, spot the candidate $M$ (or $m$)`,
            action: String.raw`Test boundary points, extreme indices ($n = 0, 1, 2, \dots, n \to \infty$), or rewrite algebraically (e.g., complete the square for $2\sqrt{2}\,x + x^2 = (x + \sqrt{2})^2 - 2$).`,
            tip: String.raw`Check whether $A$ is even bounded above/below first — if not, no finite $\sup$/$\inf$ exists!`,
          },
          {
            condition: String.raw`Shortcut: Is $A$ built via $B + C$, $\lambda B$, or $-B$?`,
            action: String.raw`Compute $\sup$/$\inf$ of the pieces and apply **Proposition 4.7.1** (checking non-empty, boundedness, and sign of $\lambda$).`,
            tip: String.raw`If $\lambda < 0$, combine items (3)–(4) with (5)–(6): $\sup(\lambda C) = \lambda \inf C$.`,
          },
          {
            condition: String.raw`Shortcut: Does your candidate $M$ actually belong to $A$?`,
            action: String.raw`Prove $\forall a \in A,\ a \leq M$ and explicitly verify $M \in A$. Then $M = \max A = \sup A$ immediately by **Proposition 4.4.2** (no $\eps$ argument needed!).`,
            tip: String.raw`Same for $\inf A$: if $m \in A$ and $m$ is a lower bound, then $m = \min A = \inf A$.`,
          },
          {
            condition: String.raw`Standard exam case: $M \notin A$ (so $\max A$ does not exist)`,
            action: String.raw`Invoke the **Alternative Characterization** (**Prop. 4.3.1** for $\sup$, **Prop. 4.3.2** for $\inf$). **Part 1:** Let $a \in A$ and prove $a \leq M$ (or $m \leq a$).`,
          },
          {
            condition: String.raw`Part 2 of Prop. 4.3.1 / 4.3.2: Prove $\forall \eps > 0,\ \exists a \in A,\ a > M - \eps$ (or $a < m + \eps$)`,
            action: String.raw`Let $\eps > 0$, then pick a witness $a \in A$ depending on the set type:
- **Open interval $(c, d)$:** clamp for large $\eps$, e.g., $a := \max(d - \eps/2,\ (c+d)/2)$ so $a \in (c, d)$ for *all* $\eps > 0$.
- **Indexed by $n \in \N$:** solve $a_n > M - \eps$ on scratch paper, use Archimedean property (**Prop. 4.5.1**) or ceiling (**Def. 4.5.2**) to pick $n \in \N$.
- **Restricted to $x \in \Q$ (or $\R \setminus \Q$):** pick a rational (or irrational) strictly inside the target interval via **Prop. 4.5.3** (or **Cor. 4.5.6**).`,
            tip: String.raw`Always include the line *"Indeed, $a \in A$."* — forgetting to verify membership for large $\eps$ is the #1 point deduction on sup/inf questions!`,
          },
        ],
      },
      {
        id: 'dt-metric-norm',
        title: String.raw`2. How to prove or disprove $d$ is a metric (or $\|\cdot\|$ is a norm)?`,
        goal: String.raw`Quickly detect failing axioms or systematically verify all axioms of Def. 3.4.1 / Def. 3.5.2.`,
        steps: [
          {
            condition: 'Before proving anything: probe for counterexamples!',
            action: String.raw`Run a 30-second stress test:
- **Non-degeneracy:** can $d(x, y) = 0$ with $x \neq y$ (e.g., $d((x_1, x_2), (y_1, y_2)) = |x_1 - y_1|$)?
- **Homogeneity (norms):** test $\lambda = -1$ and $\lambda = 2$ (e.g., $\sqrt{|x|}$ or $|x|^2$ fails $|\lambda|\,\|v\|$).
- **Triangle inequality:** test collinear points $a = 0, b = 1, c = 2$ (catches $(x-y)^2$, $e^{|x-y|}-1$) or orthogonal vectors $e_1, e_2$ (catches $\min(d_1, d_2)$ and $p < 1$).`,
            tip: String.raw`For a **disproof**, one explicit numerical counterexample + naming the violated axiom is a complete proof!`,
          },
          {
            condition: 'If no counterexample exists: check structural shortcuts',
            action: String.raw`Does $d$ come from a norm via $d(x, y) = \|x - y\|$ (**Prop. 3.5.6**), a pullback $d(x, z) = \dist_Y(f(x), f(z))$ with injective $f$ (**Ex. 3.7.1**), or a restriction $\dist|_A$ (**Ex. 3.7.2**)? If yes, reuse the known metric/norm axioms.`,
          },
          {
            condition: 'Standard verification: check every axiom in its own labeled block',
            action: String.raw`For a **metric** (**Def. 3.4.1**), prove all 5: (1) Positivity, (2) Non-degeneracy, (3) Symmetry, (4) Triangle inequality, (5) Reflexivity. For a **norm** (**Def. 3.5.2**), prove all 4: (1) Positivity, (2) Non-degeneracy, (3) Absolute homogeneity, (4) Triangle inequality.`,
            tip: String.raw`Introduce fresh arbitrary variables (*Let $a, b, c \in X$*) at the start of every single axiom block.`,
          },
          {
            condition: 'Stuck on the Triangle Inequality?',
            action: String.raw`Try the standard Ch. 3 algebraic toolkits:
- **Normed difference:** $u - w = (u - v) + (v - w)$.
- **Square-root metric** ($\sqrt{\dist}$): square both sides and use $\sqrt{s}\sqrt{t} \geq 0$ (**Ex. 3.7.4**).
- **Max metric** ($\max(d_1, d_2)$): prove $\max(a+c, b+d) \leq \max(a,b) + \max(c,d)$ (**Ex. 3.7.6**).
- **Bounded metric** ($\frac{d}{1+d}$): use that $t \mapsto \frac{t}{1+t} = 1 - \frac{1}{1+t}$ is increasing on $[0, \infty)$ and $\frac{s+t}{1+s+t} \leq \frac{s}{1+s} + \frac{t}{1+t}$.`,
          },
        ],
      },
      {
        id: 'dt-eval-limit',
        title: String.raw`3. How to evaluate $\lim_{n\to\infty} a_n$ rigorously (no L'Hôpital!)?`,
        goal: String.raw`Rewrite $a_n$ into Ch. 5–6 standard limits and justify existence and value using only permitted theorems.`,
        steps: [
          {
            condition: 'First check: Is the expression a quotient of polynomials, powers, or exponentials?',
            action: String.raw`Divide numerator and denominator by the **fastest-growing term** (for $n \geq 1$). Growth hierarchy:
$$a^n\ (a > 1) \;\gg\; n^p\ (p > 0) \;\gg\; \sqrt[n]{n},\ \sqrt[n]{c},\ 1.$$
Rewrite ratios into $\frac{1}{n}$ (**Ex. 5.4.2**), $q^n$ (**Prop. 6.7.1**), $\sqrt[n]{n}$ (**Prop. 6.7.2**), and $\frac{n^p}{a^n}$ (**Prop. 6.7.7**).`,
            tip: String.raw`Example: for $\frac{3^n + 7^n}{7^n + 5n^4}$, divide by $7^n$ to get $\frac{(3/7)^n + 1}{1 + 5(n^4/7^n)} \to \frac{0+1}{1+0} = 1$.`,
          },
          {
            condition: String.raw`Difference of square roots (e.g., $\sqrt{n^2 + n} - n$ or $n - \sqrt{n^2 - n}$)`,
            action: String.raw`Multiply numerator and denominator by the **conjugate** ($\frac{A - B}{1} \cdot \frac{A + B}{A + B}$), simplify $A^2 - B^2$, then divide top and bottom by $n = \sqrt{n^2}$ (valid for $n \geq 1$).`,
            tip: String.raw`Watch the sign in the denominator ($+$ stays $+$) and verify the expression under $\sqrt{\cdot}$ is $\geq 0$ before using **Thm. 6.3.1(5)**!`,
          },
          {
            condition: String.raw`Oscillating factor ($\sin n$, $(-1)^n$) or $n$-th root of a sum ($\sqrt[n]{5^n + n^2}$, $\sqrt[3n]{2 + n^2}$)`,
            action: String.raw`Build a pointwise inequality $u_n \leq a_n \leq v_n$ valid for **all $n \geq N$** (check small $n$ carefully!), evaluate $\lim u_n = \lim v_n = L$ separately, and invoke the **Squeeze Theorem (Thm. 6.4.1)**.`,
            tip: String.raw`For $\sqrt[n]{A_n + B_n}$ with $0 \leq B_n \leq A_n$ (for $n \geq N$), squeeze: $\sqrt[n]{A_n} \leq \sqrt[n]{A_n + B_n} \leq \sqrt[n]{2}\,\sqrt[n]{A_n}$ and use **Cor. 6.7.3** ($\sqrt[n]{2} \to 1$).`,
          },
          {
            condition: String.raw`Form $(1 \pm \frac{1}{n})^n$ or $(1 + \frac{1}{n+k})^n$ ($1^\infty$ indeterminate form)`,
            action: String.raw`Algebraically rewrite to isolate $\left(1 + \frac{1}{m}\right)^m$ and apply **Index Shift (Prop. 5.8.1)** + **Definition 6.7.6** ($e$).
- Example: for $n \geq 2$, $\left(1 - \frac{1}{n}\right)^n = \dfrac{1}{\left(1 + \frac{1}{n-1}\right)^{n-1}\left(1 + \frac{1}{n-1}\right)} \to \dfrac{1}{e \cdot 1} = \dfrac{1}{e}$.`,
            tip: String.raw`Never claim $(1 - 1/n)^n \to e$! Only $(1 + 1/n)^n \to e$ is Definition 6.7.6.`,
          },
          {
            condition: 'Final rigor check before writing down Theorem 6.3.1',
            action: String.raw`Verify **before** applying **Theorem 6.3.1**:
1. Every component limit exists individually (never split a divergent factor like $(-1)^n$!).
2. For quotients (**Thm. 6.3.1(3)**), explicitly show the denominator converges to $d \neq 0$.
3. For roots (**Thm. 6.3.1(5)**), explicitly note the radicand is $\geq 0$ (for $n \geq N$).
4. Conclude with a clear classification sentence.`,
            tip: String.raw`No L'Hôpital's rule and no unproved continuity of $a^x$ or $\ln x$ in Chapters 1–6!`,
          },
        ],
      },
      {
        id: 'dt-recursive-seq',
        title: '4. How to prove a recursively defined sequence converges?',
        goal: String.raw`Given $x_0$ and $x_{n+1} = f(x_n)$, prove $(x_n)$ converges via Monotone Convergence and compute $L = \lim_{n\to\infty} x_n$.`,
        steps: [
          {
            condition: 'Step 1 (Scratchwork): Compute $x_0, x_1, x_2, x_3$ and candidate fixed points',
            action: String.raw`Compute the first 3–4 terms to guess whether $(x_n)$ is **increasing** or **decreasing**. Solve $L = f(L)$ on scratch paper to identify candidate limit(s) — they almost always give you the sharpest upper/lower bound!`,
          },
          {
            condition: 'Step 2: Prove boundedness (and well-definedness) by induction',
            action: String.raw`Use **natural induction** (Sec. 2.7) to prove $\forall n \in \N,\ x_n \leq M$ (if increasing) or $\forall n \in \N,\ x_n \geq m$ (if decreasing). If $f(x_n)$ has a denominator or root, include positivity (e.g., $x_n > 0$) in the induction statement.`,
            tip: String.raw`Example (**Ex. 6.8.5**): for $x_{n+1} = \frac{2 + x_n^2}{2x_n}$, $x_0 = 2$, prove $x_n \geq \sqrt{2}$ (using $x_n^2 - 2\sqrt{2}x_n + 2 = (x_n - \sqrt{2})^2 \geq 0$).`,
          },
          {
            condition: 'Step 3: Prove monotonicity (Def. 6.1.1)',
            action: String.raw`For all $n \in \N$, simplify $x_{n+1} - x_n$ and determine its sign using the bound from Step 2 (or prove $x_{n+1} \leq x_n$ directly by induction if $f$ is increasing).`,
            tip: String.raw`If $x_n > 0$ for all $n$, checking $\frac{x_{n+1}}{x_n} \leq 1$ (or $\geq 1$) is often cleaner than $x_{n+1} - x_n$ (e.g., $b_{n+1} = \sin^2(a_n) b_n \implies 0 \leq b_{n+1} \leq b_n$).`,
          },
          {
            condition: 'Step 4: Invoke the Monotone Convergence Theorem',
            action: String.raw`State clearly: since $(x_n)$ is increasing and bounded above (**Theorem 6.2.1**) [or decreasing and bounded below (**Theorem 6.2.2**)], $(x_n)$ converges to some limit $L := \lim_{n\to\infty} x_n \in \R$.`,
            tip: String.raw`**NEVER** take $\lim_{n\to\infty}$ of both sides of $x_{n+1} = f(x_n)$ before this step — you cannot use limit laws on a limit not yet known to exist!`,
          },
          {
            condition: 'Step 5: Solve for $L$ using Index Shift + Limit Laws',
            action: String.raw`By **Index Shift (Prop. 5.8.1)**, $\lim_{n\to\infty} x_{n+1} = L$. Apply **Theorem 6.3.1** to $x_{n+1} = f(x_n)$ (verify any denominator limit $\neq 0$ using your bound from Step 2!) to obtain $L = f(L)$, solve for $L$, and discard impossible roots using order preservation (e.g., $x_n \geq \sqrt{2} \implies L \geq \sqrt{2} > 0$, ruling out $-\sqrt{2}$).`,
          },
        ],
      },
      {
        id: 'dt-divergence',
        title: String.raw`5. How to prove a sequence does NOT converge (or diverges to $\pm\infty$)?`,
        goal: String.raw`Choose the sharpest course theorem or contradiction argument for improper divergence or oscillation.`,
        steps: [
          {
            condition: String.raw`Case A: Sequence blows up to $+\infty$ (e.g., $n^4 - (-1)^n n^2$, $\frac{2^n}{n^{100}}$, $n - \sqrt{n}$)`,
            action: String.raw`Pick the fastest valid route:
- **Factorization + Thm. 6.6.1(3):** Factor out the dominant positive term: $a_n = \lambda_n b_n$ with $b_n \to \infty$ and $\lambda_n \geq \mu > 0$ (for $n \geq N$).
- **Reciprocal + Prop. 6.6.2(2):** Show $a_n > 0$ (for $n \geq N$) and $\lim_{n\to\infty} \frac{1}{a_n} = 0$ (e.g., $\frac{1}{2^n/n^{100}} = \frac{n^{100}}{2^n} \to 0$ by **Prop. 6.7.7**!).
- **Sum + Thm. 6.6.1(1):** Split $a_n = b_n + c_n$ with $b_n \to \infty$ and $(c_n)$ bounded below.
- **Direct Def. 6.5.1:** Let $M \in \R$, choose $N \in \N$ (often via **Prop. 4.5.1** or Bernoulli **Prop. 4.8.1**), show $a_n > M$.`,
            tip: String.raw`Never divide by a sequence converging to $0$ inside **Theorem 6.3.1(3)**! Use **Prop. 6.6.2(2)** or **Thm. 6.6.1(3)** instead.`,
          },
          {
            condition: String.raw`Case B: Sequence blows up to $-\infty$`,
            action: String.raw`Prove $-a_n \to \infty$ via Case A, then conclude $a_n \to -\infty$ by **Proposition 6.6.2(1)** (or apply **Theorem 6.6.1(2),(4)** directly).`,
          },
          {
            condition: String.raw`Case C: Sequence is a geometric sequence $q^n$ with $q \leq -1$ (e.g., $(-1)^n 7^n = (-7)^n$)`,
            action: String.raw`Combine powers into $q^n$ and cite **Proposition 6.7.1** directly: for $q \leq -1$, $(q^n)$ diverges, and not to $\infty$ or $-\infty$.`,
            tip: String.raw`Never split $(-1)^n 7^n$ with the product limit law — neither factor converges!`,
          },
          {
            condition: 'Case D: Only asked to prove divergence (not full classification) and $(a_n)$ is unbounded',
            action: String.raw`Show $(a_n)$ is unbounded ($\forall M > 0,\ \exists n \in \N,\ |a_n| > M$), then invoke the contrapositive of **Proposition 5.6.2** (convergent $\implies$ bounded).`,
          },
          {
            condition: String.raw`Case E: Oscillating sequence (e.g., $(-1)^n$, $\cos(\pi n)$, alternating terms) — prove no limit and not $\pm\infty$`,
            action: String.raw`1. **Rule out convergence by contradiction:** Assume $a_n \to L \in \R$. Pick $\eps$ smaller than half the gap between two recurring values (e.g., $\eps := \frac{1}{2}$ for $(-1)^n$). Obtain $N \in \N$ so $\forall n \geq N,\ |a_n - L| < \eps$. Compare $n = 2N$ and $n = 2N + 1$ via the triangle inequality: $|a_{2N} - a_{2N+1}| \leq |a_{2N} - L| + |L - a_{2N+1}| < 2\eps$ — contradiction!
2. **Rule out $\pm\infty$:** By **Prop. 6.5.2** (or directly negating **Def. 6.5.1**), show infinitely many terms stay $\leq C$ (rules out $+\infty$) and infinitely many stay $\geq c$ (rules out $-\infty$).`,
            tip: String.raw`Always remember to rule out **both** finite limits AND $\pm\infty$ when asked to classify divergence ("diverges, not to $\infty$ or $-\infty$")!`,
          },
        ],
      },
    ],
  },
];
