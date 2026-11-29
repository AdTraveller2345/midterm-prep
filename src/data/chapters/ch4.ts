import type { ChapterContent } from '../../types/content';

export const chapter4: ChapterContent = {
  id: 4,
  number: 4,
  title: 'Real numbers',
  subtitle: 'Completeness, Suprema & Infima, Archimedean Property, and Computation Rules',
  sourceFile: 'real-numbers.tex',
  examWeight: 'Very High',
  overview: String.raw`Chapter 4 builds the analytical engine of the entire course: the **Completeness Axiom** of $\R$. Every major convergence theorem in Chapters 5–6 rests on it. On the midterm, you are almost guaranteed at least one full proof using the **$\eps$-characterization of $\sup$ or $\inf$** (Propositions 4.3.1–4.3.2), often combined with the Archimedean property, density of $\Q$, or computation rules like $\sup(A+B) = \sup A + \sup B$.`,
  keyTakeaways: [
    String.raw`The **Completeness Axiom (Axiom 4.2.7)** says every **non-empty**, **bounded-from-above** subset of $\R$ has a least upper bound $\sup A$; by reflection ($-A$), every non-empty, bounded-from-below subset has an infimum $\inf A$ (Lemma 4.2.8).`,
    String.raw`**Propositions 4.3.1 & 4.3.2 ($\eps$-characterizations)** are the #1 midterm workhorse: to prove $\sup A = M$, show (i) $\foralltext a \in A, \, a \le M$ and (ii) $\foralltext \eps > 0, \, \existstext a \in A, \, a > M - \eps$ (and symmetrically $a < m + \eps$ for $\inf A = m$).`,
    String.raw`A **maximum** must belong to $A$, whereas a **supremum** need not. If $\sup A \in A$, then $\max A = \sup A$ (Proposition 4.4.3); conversely, if $\max A$ exists, then $\sup A = \max A$ (Proposition 4.4.2).`,
    String.raw`The **Archimedean property** (Proposition 4.5.1: $\forall x \in \R, \, \exists m \in \N, \, x < m$) yields the ceiling function $\lceil x \rceil$, the limit behavior $\inf\{1/n \mid n \ge 1\} = 0$, and the **density of both $\Q$ and $\R \setminus \Q$ in $\R$** (Proposition 4.5.3 & Corollary 4.5.6).`,
    String.raw`Master the **computation rules** (Proposition 4.7.1): $\sup(A+B) = \sup A + \sup B$, $\sup(\lambda A) = \lambda \sup A$ for $\lambda \ge 0$, and $\sup(-C) = -\inf C$, $\inf(-A) = -\sup A$. Negative scalars flip $\sup$ and $\inf$!`,
    String.raw`**Bernoulli's inequality** (Proposition 4.8.1): $(1+a)^n \ge 1 + na$ for all $a \ge -1$ and $n \in \N$. Proved by induction; essential for bounding powers and proving $r^n \to \infty$ or $r^n \to 0$ in Chapters 5–6.`,
  ],
  commonPitfalls: [
    {
      title: 'Forgetting to verify that your witness a actually lies in A',
      mistake: String.raw`To prove $\inf (1,4) = 1$, choosing $a := 1 + \eps/2$ without checking $a \in (1,4)$. When $\eps = 1000$, $1 + \eps/2 = 501 \notin (1,4)$!`,
      fix: String.raw`Always cap or clamp your witness so it stays inside $A$ for **every** $\eps > 0$ (even huge $\eps$). For $A = (1,4)$, choose $a := \min(1 + \eps/2, 2)$, which guarantees $1 < a \le 2 < 4$ (so $a \in A$) and $a \le 1 + \eps/2 < 1 + \eps$.`,
    },
    {
      title: 'Invoking Completeness without checking non-empty and bounded',
      mistake: String.raw`Writing "Therefore $\sup A$ exists by the Completeness Axiom" without first proving $A \neq \emptyset$ and $A$ is bounded from above.`,
      fix: String.raw`Before applying Axiom 4.2.7, explicitly exhibit one element $a_0 \in A$ (proving $A \neq \emptyset$) and one upper bound $M \in \R$ (proving $A$ is bounded from above). Do the symmetric check for Lemma 4.2.8 ($\inf A$).`,
    },
    {
      title: 'Trying to prove sup A ∈ A (confusing supremum with maximum)',
      mistake: String.raw`Assuming there exists $a \in A$ with $a = \sup A$, or trying to find $a \in A$ achieving $a = \sup A$ in proofs like $\sup(A+B) = \sup A + \sup B$.`,
      fix: String.raw`A supremum need not belong to $A$ (e.g., $\sup(0,1) = 1 \notin (0,1)$). Never pick $a = \sup A$; instead, for any $\eps > 0$, use Proposition 4.3.1 to obtain $a \in A$ with $a > \sup A - \eps$.`,
    },
    {
      title: 'Strict vs. non-strict inequalities and sign flips in ε-characterizations',
      mistake: String.raw`Writing $a \ge M - \eps$ instead of $a > M - \eps$, or confusing $M - \eps < a$ (for $\sup$) with $a < m + \eps$ (for $\inf$).`,
      fix: String.raw`Keep the signs and strictness straight: upper/lower bound uses $\le$ ($a \le M$ or $m \le a$); the $\eps$-witness uses **strict** inequality moving *inward* toward the set: $a > M - \eps$ for $\sup$, and $a < m + \eps$ for $\inf$.`,
    },
    {
      title: 'Dividing by λ = 0 or mishandling negative scalars in sup(λA)',
      mistake: String.raw`In proving $\sup(\lambda A) = \lambda \sup A$ for $\lambda \ge 0$, immediately invoking Proposition 4.3.1 on $A$ with $\eps / \lambda$ without splitting off $\lambda = 0$ — or claiming $\sup(\lambda A) = \lambda \sup A$ when $\lambda < 0$.`,
      fix: String.raw`Always split $\lambda \ge 0$ into two cases: $\lambda = 0$ (then $\lambda A = \{0\}$, so $\sup(\lambda A) = 0 = 0 \cdot \sup A$) and $\lambda > 0$ (now $\eps / \lambda > 0$ is valid!). For $\lambda < 0$, combine $\lambda A = (-\lambda)(-A)$ with reflection: $\sup(\lambda A) = \lambda \inf A$.`,
    },
    {
      title: 'Over-relying on simple interval pictures for arbitrary sets',
      mistake: String.raw`Assuming an arbitrary bounded set $A \subset \R$ contains an interval around $\sup A$ or looks like $[a,b]$ when proving a general statement (Section 4.6).`,
      fix: String.raw`Test your intuition on "ugly" sets like $\Q \cap (0,1)$ or $\{1 - 1/n \mid n \ge 1\}$. Write general proofs using only the definitions, Axiom 4.2.7, and Propositions 4.3.1–4.3.2.`,
    },
  ],
  sections: [
    {
      id: 'ch4-sec-4-1',
      number: '4.1',
      title: 'What are the real numbers?',
      summary: [
        String.raw`The real numbers $\R$ are defined axiomatically as a **complete, totally ordered field** $(\R, +, \times, \le)$.`,
        String.raw`The rational numbers $\Q$ form a totally ordered field, but $\Q$ fails completeness (e.g., $\{a \in \Q \mid a^2 \le 2\}$ has no least upper bound in $\Q$).`,
        String.raw`Any two complete totally ordered fields are isomorphic as totally ordered fields, so $\R$ is essentially unique.`,
      ],
      items: [
        {
          id: 'ch4-def-4-1-1',
          number: 'Section 4.1',
          title: 'The real numbers as a complete, totally ordered field',
          kind: 'definition',
          statement: String.raw`The real numbers $\R$ are a set equipped with addition $(+)$, multiplication $(\times)$, and a total order $(\le)$ satisfying three groups of axioms:
1. **Field axioms**: $(\R, +, \times)$ is a field (associativity, commutativity, distributivity, identities $0 \neq 1$, additive and multiplicative inverses).
2. **Order axioms**: $\le$ is a total order compatible with $+$ and $\times$ (e.g., $x \le y \implies x + z \le y + z$, and $0 \le x, 0 \le y \implies 0 \le xy$).
3. **Completeness axiom**: every non-empty subset of $\R$ that is bounded from above has a least upper bound in $\R$.`,
          intuition: String.raw`Think of $\Q$ as a ruler full of microscopic holes (like $\sqrt{2}$ and $\pi$). The field and order axioms govern arithmetic and inequalities; the Completeness Axiom fills every single hole on the number line without adding infinitesimals.`,
          examFrequency: 'core',
          tags: ['real-numbers', 'ordered-field', 'axioms'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-2',
      number: '4.2',
      title: 'The completeness axiom',
      summary: [
        String.raw`Upper bounds, lower bounds, boundedness, suprema, and infima make sense in any totally ordered field $\mathbf{R}$.`,
        String.raw`The least upper bound (supremum) is **unique** whenever it exists (Proposition 4.2.5).`,
        String.raw`**Axiom 4.2.7 (Completeness Axiom)**: every non-empty subset of $\R$ bounded from above has a supremum.`,
        String.raw`**Lemma 4.2.8**: by reflecting $B := -A$, Completeness immediately implies that every non-empty subset of $\R$ bounded from below has an infimum $\inf A = -\sup(-A)$.`,
      ],
      items: [
        {
          id: 'ch4-def-4-2-1',
          number: 'Definition 4.2.1',
          title: 'Upper bound and lower bound',
          kind: 'definition',
          statement: String.raw`Let $\mathbf{R}$ be a totally ordered field and $A \subset \mathbf{R}$.
- A number $M \in \mathbf{R}$ is an **upper bound** for $A$ if
$$\begin{aligned} &\foralltext a \in A, \\ &\quad a \le M. \end{aligned}$$
- A number $m \in \mathbf{R}$ is a **lower bound** for $A$ if
$$\begin{aligned} &\foralltext a \in A, \\ &\quad m \le a. \end{aligned}$$`,
          intuition: String.raw`An upper bound sits at or to the right of every point of $A$; a lower bound sits at or to the left of every point of $A$. Note that a set usually has infinitely many upper bounds (if $M$ works, so does $M + 100$).`,
          examFrequency: 'core',
          tags: ['upper-bound', 'lower-bound', 'definition'],
        },
        {
          id: 'ch4-ex-4-2-2',
          number: 'Example 4.2.2',
          title: 'Proving an upper bound according to best practices',
          kind: 'example',
          statement: String.raw`Let $A := (0, 2) \cup (3, 6) \subset \R$. Then $8$ is an upper bound for $A$.`,
          intuition: String.raw`To prove a "for all" statement ($a \le 8$ for all $a \in A$), always begin by introducing an arbitrary element: "Let $a \in A$."`,
          proofOutline: String.raw`We need to show that $\foralltext a \in A, \, a \le 8$.
1. Let $a \in A$.
2. We need to show that $a \le 8$.
3. Since $a \in (0, 2) \cup (3, 6)$, either $a < 2 < 8$ or $a < 6 < 8$; in both cases $a \le 8$.`,
          examFrequency: 'medium',
          tags: ['upper-bound', 'proof-structure', 'example'],
        },
        {
          id: 'ch4-def-4-2-3',
          number: 'Definition 4.2.3',
          title: 'Bounded from above, bounded from below, bounded',
          kind: 'definition',
          statement: String.raw`Let $A \subset \mathbf{R}$ be a subset of a totally ordered field.
- $A$ is **bounded from above** if $\existstext M \in \mathbf{R}$ such that $M$ is an upper bound for $A$.
- $A$ is **bounded from below** if $\existstext m \in \mathbf{R}$ such that $m$ is a lower bound for $A$.
- $A$ is **bounded** if $A$ is both bounded from above and bounded from below.`,
          intuition: String.raw`Equivalently in $\R$, $A$ is bounded if and only if there exists $C \ge 0$ such that $|a| \le C$ for all $a \in A$ (i.e., $A \subseteq [-C, C]$).`,
          examFrequency: 'core',
          tags: ['bounded', 'bounded-above', 'bounded-below'],
        },
        {
          id: 'ch4-def-4-2-4',
          number: 'Definition 4.2.4',
          title: 'Least upper bound (supremum)',
          kind: 'definition',
          statement: String.raw`A number $M \in \mathbf{R}$ is a **least upper bound** of a subset $A \subset \mathbf{R}$ if both:
1. $M$ is an upper bound for $A$, and
2. for every upper bound $L \in \mathbf{R}$ of $A$, it holds that $M \le L$.`,
          intuition: String.raw`Among all upper bounds of $A$, the least upper bound is the tightest ceiling — you cannot push it down even slightly without letting some element of $A$ poke above it.`,
          examFrequency: 'high',
          tags: ['supremum', 'least-upper-bound', 'definition'],
        },
        {
          id: 'ch4-prop-4-2-5',
          number: 'Proposition 4.2.5',
          title: 'Uniqueness of the least upper bound',
          kind: 'proposition',
          statement: String.raw`Suppose both $M$ and $W$ are least upper bounds of a subset $A \subset \mathbf{R}$. Then $M = W$. In other words, the least upper bound is unique.`,
          intuition: String.raw`Antisymmetry of $\le$: if two numbers are each smaller than or equal to the other, they must be equal.`,
          proofOutline: String.raw`1. Since $M$ is a least upper bound of $A$ and $W$ is an upper bound of $A$, Condition (2) of Definition 4.2.4 gives $M \le W$.
2. Symmetrically, since $W$ is a least upper bound of $A$ and $M$ is an upper bound of $A$, Condition (2) gives $W \le M$.
3. By antisymmetry of $\le$, $M = W$.`,
          examFrequency: 'medium',
          tags: ['supremum', 'uniqueness'],
        },
        {
          id: 'ch4-def-4-2-6',
          number: 'Definition 4.2.6',
          title: 'The supremum',
          kind: 'definition',
          statement: String.raw`A different name for the least upper bound of a set $A \subset \mathbf{R}$ is the **supremum** of $A$, denoted by $\sup A$.`,
          intuition: String.raw`Because Proposition 4.2.5 guarantees uniqueness, we are justified in saying *the* supremum and writing the function-like notation $\sup A$.`,
          examFrequency: 'core',
          tags: ['supremum', 'notation'],
        },
        {
          id: 'ch4-ax-4-2-7',
          number: 'Axiom 4.2.7',
          title: 'Completeness axiom',
          kind: 'axiom',
          statement: String.raw`A totally ordered field $\mathbf{R}$ satisfies the **completeness axiom** if every **non-empty** subset of $\mathbf{R}$ that is **bounded from above** has a **least upper bound** (supremum) in $\mathbf{R}$.`,
          intuition: String.raw`This is the "motor of analysis." Whenever you need to prove a real number exists (like $\sqrt{2}$ or the limit of a monotone bounded sequence in Ch. 6), construct a non-empty bounded-above set and take its supremum.`,
          examFrequency: 'high',
          tags: ['completeness', 'axiom', 'supremum'],
        },
        {
          id: 'ch4-lem-4-2-8',
          number: 'Lemma 4.2.8',
          title: 'Existence of the largest lower bound (infimum)',
          kind: 'lemma',
          statement: String.raw`Every **non-empty** subset $A \subset \R$ that is **bounded from below** has a **largest lower bound**, i.e., there exists $m \in \R$ such that:
1. $m$ is a lower bound for $A$, and
2. for every lower bound $l$ of $A$, it holds that $l \le m$.`,
          intuition: String.raw`Flip the number line through $0$: multiplying $A$ by $-1$ turns lower bounds into upper bounds, lets us invoke the Completeness Axiom on $-A$, and then flips the supremum back.`,
          proofOutline: String.raw`1. Let $A \subset \R$ be non-empty and bounded from below. Define $B := -A = \{-a \mid a \in A\}$.
2. Since $A \neq \emptyset$, $B \neq \emptyset$. If $l_0$ is a lower bound of $A$, then for all $b = -a \in B$ we have $l_0 \le a \implies b = -a \le -l_0$, so $B$ is bounded from above.
3. By Axiom 4.2.7, $M := \sup B$ exists. Choose $m := -M$.
4. **(Lower bound)** Let $a \in A$. Then $-a \in B$, so $-a \le M = -m$, hence $m \le a$.
5. **(Largest)** Let $l$ be any lower bound for $A$. Then $-l$ is an upper bound for $B = -A$, so $M \le -l$. Since $M = -m$, we get $-m \le -l$, i.e., $l \le m$.`,
          examFrequency: 'high',
          tags: ['infimum', 'completeness', 'reflection'],
        },
        {
          id: 'ch4-def-4-2-9',
          number: 'Definition 4.2.9',
          title: 'The infimum',
          kind: 'definition',
          statement: String.raw`The largest lower bound of a non-empty subset $A \subset \mathbf{R}$ that is bounded from below is called the **infimum** of $A$, and is denoted by $\inf A$.`,
          intuition: String.raw`Just like $\sup A$, the infimum is unique (by antisymmetry) and represents the tightest possible floor under $A$.`,
          examFrequency: 'core',
          tags: ['infimum', 'notation'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-3',
      number: '4.3',
      title: 'Alternative characterizations of suprema and infima',
      summary: [
        String.raw`Checking "for every upper bound $L$, $M \le L$" directly from Definition 4.2.4 is awkward; **Propositions 4.3.1 & 4.3.2** replace it with an $\eps$-witness condition.`,
        String.raw`To **prove** $\sup A = M$: show (i) $\forall a \in A, \, a \le M$ and (ii) $\forall \eps > 0, \, \exists a \in A, \, a > M - \eps$. (Condition (ii) automatically forces $A \neq \emptyset$!)`,
        String.raw`To **use** $\sup A$: for any positive number $\eps_1 > 0$ you pick (e.g., $\eps/2$ or $\eps/\lambda$), there exists $a \in A$ with $a > \sup A - \eps_1$.`,
        String.raw`When constructing $a \in A$ for an arbitrary $\eps > 0$, remember that $\eps$ can be arbitrarily **large** — clamp your choice with $\min$ or $\max$ so $a$ never escapes $A$ (Example 4.3.3).`,
      ],
      items: [
        {
          id: 'ch4-prop-4-3-1',
          number: 'Proposition 4.3.1',
          title: 'Alternative characterization of supremum',
          kind: 'proposition',
          statement: String.raw`Let $A \subset \R$ and $M \in \R$. Then ($A$ is non-empty and bounded from above and $M = \sup A$) if and only if:
1. $M$ is an upper bound for $A$, and
2. $$\begin{aligned} &\foralltext \eps > 0, \\ &\quad \existstext a \in A, \\ &\qquad a > M - \eps. \end{aligned}$$`,
          intuition: String.raw`If you lower the ceiling $M$ by any tiny amount $\eps > 0$, it stops being an upper bound — meaning at least one element $a \in A$ must poke above $M - \eps$.`,
          proofOutline: String.raw`**($\implies$)** Assume $A \neq \emptyset$ is bounded above and $M = \sup A$.
- Condition (1) holds by Definition 4.2.4.
- For (2), let $\eps > 0$. Argue by contradiction: suppose $\forall a \in A, \, a \le M - \eps$. Then $M - \eps$ is an upper bound for $A$. Since $M = \sup A$, Definition 4.2.4(2) gives $M \le M - \eps$, so $\eps \le 0$, contradicting $\eps > 0$. Thus $\exists a \in A$ with $a > M - \eps$.

**($\Longleftarrow$)** Assume (1) and (2) hold.
- Since $M$ is an upper bound, $A$ is bounded above. Applying (2) with $\eps = 1 > 0$ yields some $a \in A$, so $A$ is non-empty.
- Let $L$ be any upper bound for $A$. We show $M \le L$ by contradiction: suppose $L < M$. Set $\eps := M - L > 0$. By (2), there exists $a \in A$ with $a > M - \eps = L$, contradicting that $L$ is an upper bound for $A$. Hence $M \le L$, so $M = \sup A$.`,
          examFrequency: 'high',
          tags: ['supremum', 'epsilon-characterization', 'midterm-workhorse'],
        },
        {
          id: 'ch4-prop-4-3-2',
          number: 'Proposition 4.3.2',
          title: 'Alternative characterization of infimum',
          kind: 'proposition',
          statement: String.raw`Let $A \subset \R$ and $m \in \R$. Then ($A$ is non-empty and bounded from below and $m = \inf A$) if and only if:
1. $m$ is a lower bound for $A$, and
2. $$\begin{aligned} &\foralltext \eps > 0, \\ &\quad \existstext a \in A, \\ &\qquad a < m + \eps. \end{aligned}$$`,
          intuition: String.raw`Raise the floor $m$ by any tiny $\eps > 0$, and it is no longer a lower bound: some element $a \in A$ must sit strictly below $m + \eps$.`,
          proofOutline: String.raw`**($\implies$)** Assume $A \neq \emptyset$ is bounded below and $m = \inf A$. Condition (1) holds by definition. For (2), let $\eps > 0$. If $\forall a \in A, \, a \ge m + \eps$, then $m + \eps$ is a lower bound for $A$, forcing $m + \eps \le m$, contradicting $\eps > 0$.

**($\Longleftarrow$)** Assume (1) and (2). Condition (1) gives boundedness below; choosing $\eps = 1$ in (2) gives $a \in A$, so $A \neq \emptyset$. For any lower bound $l$ of $A$, if $l > m$ then setting $\eps := l - m > 0$ in (2) yields $a \in A$ with $a < m + (l - m) = l$, contradicting that $l$ is a lower bound. Hence $l \le m$, so $m = \inf A$.`,
          examFrequency: 'high',
          tags: ['infimum', 'epsilon-characterization', 'midterm-workhorse'],
        },
        {
          id: 'ch4-ex-4-3-3',
          number: 'Example 4.3.3',
          title: 'Capping the ε-witness so it stays in A',
          kind: 'example',
          statement: String.raw`Let $A := (1, 4) \cup (5, 7) \cup (8, 9)$. Then $\inf A = 1$.`,
          intuition: String.raw`Never forget that $\eps > 0$ can be huge (e.g., $\eps = 1000$). The naive choice $1 + \eps/2$ leaves $(1,4)$ when $\eps \ge 6$. Clamping via $a := \min(1 + \eps/2, 2)$ keeps $a \in (1, 2] \subset A$ for **every** $\eps > 0$.`,
          proofOutline: String.raw`By Proposition 4.3.2, it suffices to show:
1. **(Lower bound)** Let $a \in A$. Then $a \in (1,4)$, $a \in (5,7)$, or $a \in (8,9)$; in all three cases $1 \le a$.
2. **($\eps$-witness)** Let $\eps > 0$. Choose $a := \min(1 + \eps/2, 2)$.
   - Since $1 + \eps/2 > 1$ and $2 > 1$, we have $1 < a \le 2 < 4$, so $a \in (1, 4) \subset A$.
   - Moreover, $a = \min(1 + \eps/2, 2) \le 1 + \eps/2 < 1 + \eps$.
By Proposition 4.3.2, $\inf A = 1$.`,
          examFrequency: 'high',
          tags: ['infimum', 'witness-clamping', 'example'],
        },
        {
          id: 'ch4-tpl-4-3-4',
          number: 'Exam Template 4.3',
          title: 'Boilerplate for proving sup A = M or inf A = m',
          kind: 'template',
          statement: String.raw`**Template A — Proving $\sup A = M$** (via Proposition 4.3.1):
- **State strategy**: "By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show: (i) $M$ is an upper bound for $A$, and (ii) $\foralltext \eps > 0, \, \existstext a \in A, \, a > M - \eps$."
- **Part (i)**: "We show $\foralltext a \in A, \, a \le M$. Let $a \in A$. [Unpack definition of $A$ and derive $a \le M$.]"
- **Part (ii)**: "Let $\eps > 0$. Choose $a := \text{[formula in } \eps\text{]}$. First, we verify $a \in A$: [check all membership conditions, including large $\eps$!]. Second, we verify $a > M - \eps$: [chain of inequalities]."

**Template B — Proving $\inf A = m$** (via Proposition 4.3.2):
- Replace (i) with "$m \le a$" and (ii) with "$a < m + \eps$".

**Template C — Using a known $\sup A$ inside a proof**:
- Given $\eps > 0$, decide your budget $\eps_1 > 0$ (e.g., $\eps/2$ for sums, $\eps/\lambda$ for scaling with $\lambda > 0$).
- Write: "By Proposition 4.3.1 applied to $A$ with $\eps_1 > 0$, there exists $a \in A$ such that $a > \sup A - \eps_1$. Obtain such an $a$."`,
          intuition: String.raw`Memorize this exact block structure — it directly mirrors the course's "best practices" (Chapter 2) and earns full structure marks even under exam time pressure.`,
          examFrequency: 'high',
          tags: ['template', 'boilerplate', 'supremum', 'infimum'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-4',
      number: '4.4',
      title: 'Maxima and minima',
      summary: [
        String.raw`Unlike $\sup A$ and $\inf A$, $\max A$ and $\min A$ **must be elements of $A$** (Definition 4.4.1).`,
        String.raw`**Warning**: a non-empty bounded set need not have a maximum or minimum (e.g., $(0,1)$ has $\sup = 1$ and $\inf = 0$, but neither a max nor a min).`,
        String.raw`A maximum is always the supremum (Proposition 4.4.2), and conversely, if $\sup A \in A$ then $\max A = \sup A$ (Proposition 4.4.3), with the exact dual statements for $\min$ and $\inf$ (Proposition 4.4.4).`,
      ],
      items: [
        {
          id: 'ch4-def-4-4-1',
          number: 'Definition 4.4.1',
          title: 'Maximum and minimum',
          kind: 'definition',
          statement: String.raw`Let $A \subset \R$.
- An element $y \in A$ is the **maximum** of $A$ (written $y = \max A$) if
$$\begin{aligned} &\foralltext a \in A, \\ &\quad a \le y. \end{aligned}$$
- An element $x \in A$ is the **minimum** of $A$ (written $x = \min A$) if
$$\begin{aligned} &\foralltext a \in A, \\ &\quad x \le a. \end{aligned}$$

**Warning**: Even if $A \subset \R$ is non-empty and bounded from above (resp. below), $\max A$ (resp. $\min A$) may fail to exist.`,
          intuition: String.raw`A maximum is an upper bound that actually lives *inside* $A$. Open intervals like $(0,1)$ show why boundedness is enough for $\sup$/$\inf$ but not for $\max$/$\min$.`,
          examFrequency: 'core',
          tags: ['maximum', 'minimum', 'definition'],
        },
        {
          id: 'ch4-prop-4-4-2',
          number: 'Proposition 4.4.2',
          title: 'Existence of max/min determines sup/inf',
          kind: 'proposition',
          statement: String.raw`Let $A \subset \R$.
- If $A$ has a maximum, then $A$ is non-empty and bounded from above, and $\sup A = \max A$.
- If $A$ has a minimum, then $A$ is non-empty and bounded from below, and $\inf A = \min A$.`,
          intuition: String.raw`If a set actually hits its ceiling, that ceiling is automatically the least upper bound — no $\eps$ trick is even needed (you can always pick $a := \max A$ as your witness!).`,
          proofOutline: String.raw`Suppose $y = \max A$.
1. By Definition 4.4.1, $y \in A$ (so $A \neq \emptyset$) and $\forall a \in A, \, a \le y$ (so $y$ is an upper bound and $A$ is bounded above).
2. Let $L$ be any upper bound for $A$. Since $y \in A$, we immediately get $y \le L$.
3. By Definition 4.2.4, $y = \sup A$. (Or via Proposition 4.3.1: for any $\eps > 0$, choose $a := y \in A$, which satisfies $a = y > y - \eps$.)
The proof for $\min A$ is completely symmetric.`,
          examFrequency: 'medium',
          tags: ['maximum', 'minimum', 'supremum', 'infimum'],
        },
        {
          id: 'ch4-prop-4-4-3',
          number: 'Proposition 4.4.3',
          title: 'Supremum in the set gives maximum',
          kind: 'proposition',
          statement: String.raw`Let $A \subset \R$ be non-empty and bounded from above. If $\sup A \in A$, then $A$ has a maximum and $\max A = \sup A$.`,
          intuition: String.raw`If the least upper bound happens to lie inside $A$, it satisfies both requirements of a maximum: membership in $A$ and being an upper bound.`,
          proofOutline: String.raw`1. Let $y := \sup A$. By hypothesis, $y \in A$.
2. By Definition 4.2.4, $y = \sup A$ is an upper bound for $A$, so $\foralltext a \in A, \, a \le y$.
3. By Definition 4.4.1, $y$ is the maximum of $A$, i.e., $\max A = \sup A$.`,
          examFrequency: 'high',
          tags: ['supremum', 'maximum'],
        },
        {
          id: 'ch4-prop-4-4-4',
          number: 'Proposition 4.4.4',
          title: 'Infimum in the set gives minimum',
          kind: 'proposition',
          statement: String.raw`Let $A \subset \R$ be non-empty and bounded from below. If $\inf A \in A$, then $A$ has a minimum and $\min A = \inf A$.`,
          intuition: String.raw`Exact mirror image of Proposition 4.4.3 for lower bounds: if $\inf A$ belongs to $A$, it is automatically $\min A$.`,
          proofOutline: String.raw`1. Set $x := \inf A$. By assumption, $x \in A$.
2. Since $x = \inf A$ is a lower bound for $A$, $\foralltext a \in A, \, x \le a$.
3. Hence by Definition 4.4.1, $\min A = x = \inf A$.`,
          examFrequency: 'medium',
          tags: ['infimum', 'minimum'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-5',
      number: '4.5',
      title: 'The Archimedean property',
      summary: [
        String.raw`**Archimedean property (Proposition 4.5.1)**: $\N$ is unbounded above in $\R$ ($\forall x \in \R, \, \exists m \in \N, \, x < m$). Proved directly from the Completeness Axiom!`,
        String.raw`Consequences: the **ceiling function** $\lceil x \rceil$ is well-defined (Definition 4.5.2), and $\inf \{1/n \mid n \in \N, \, n \ge 1\} = 0$.`,
        String.raw`**Density of $\Q$** (Proposition 4.5.3): between any $a < b$ in $\R$ lies a rational $q \in \Q$.`,
        String.raw`**Existence & irrationality of $\sqrt{2}$** (Propositions 4.5.4–4.5.5): no $r \in \Q$ satisfies $r^2 = 2$, yet $\sup\{a \in \Q \mid a^2 \le 2, \, a > 0\}$ has square $2$. Shifting rationals by $\frac{\sqrt{2}}{2N}$ proves **density of $\R \setminus \Q$** (Corollary 4.5.6).`,
      ],
      items: [
        {
          id: 'ch4-prop-4-5-1',
          number: 'Proposition 4.5.1',
          title: 'Archimedean property',
          kind: 'proposition',
          statement: String.raw`For every real number $x \in \R$, there exists a natural number $m \in \N$ such that $x < m$.`,
          intuition: String.raw`There are no infinitely large real numbers (and dually, no positive infinitesimals): no matter how huge $x$ is, counting $1, 2, 3, \dots$ eventually overtakes $x$.`,
          proofOutline: String.raw`Argue by contradiction.
1. Suppose $\exists x \in \R$ such that $\forall m \in \N, \, m \le x$. Then $\N$ is bounded from above.
2. Since $\N$ is non-empty ($0 \in \N$), Axiom 4.2.7 implies $\sup \N$ exists.
3. By Proposition 4.3.1 (with $\eps = 1/2$), there exists $m \in \N$ such that $m > \sup \N - 1/2$.
4. Then $m + 1 \in \N$ satisfies $m + 1 > \sup \N + 1/2 > \sup \N$, contradicting that $\sup \N$ is an upper bound for $\N$.`,
          examFrequency: 'high',
          tags: ['archimedean-property', 'completeness', 'contradiction'],
        },
        {
          id: 'ch4-def-4-5-2',
          number: 'Definition 4.5.2',
          title: 'Ceiling function',
          kind: 'definition',
          statement: String.raw`The **ceiling function** $\lceil \cdot \rceil : \R \to \Z$ assigns to each $x \in \R$ the smallest integer $z \in \Z$ such that $x \le z$. (Analogously, the floor $\lfloor x \rfloor$ is the largest integer $z \in \Z$ with $z \le x$.)`,
          intuition: String.raw`Always remember the two-sided inequality: $x \le \lceil x \rceil < x + 1$. In $\eps$-$N$ proofs, setting $N := \lceil \text{threshold} \rceil$ (or $\max(\lceil \text{threshold} \rceil, 1)$) cleanly turns a real bound into an integer index.`,
          examFrequency: 'core',
          tags: ['ceiling-function', 'integers'],
        },
        {
          id: 'ch4-rem-4-5-inv-n',
          number: 'Consequence of 4.5.1',
          title: 'Infimum of {1/n} is 0',
          kind: 'corollary',
          statement: String.raw`For the set $S := \{1/n \mid n \in \N, \, n \ge 1\}$, we have $\inf S = 0$. Equivalently, for every $\eps > 0$ there exists $n \in \N$ with $n \ge 1$ such that $1/n < \eps$.`,
          intuition: String.raw`This is the Archimedean property turned upside down: $1/n < \eps \iff n > 1/\eps$. It is used in almost every sequence limit proof in Chapters 5–6.`,
          proofOutline: String.raw`By Proposition 4.3.2:
1. **(Lower bound)** For every $a = 1/n \in S$ ($n \ge 1$), we have $0 < 1/n$, so $0 \le a$.
2. **($\eps$-witness)** Let $\eps > 0$. By Proposition 4.5.1, there exists $n \in \N$ with $n > 1/\eps$ (for instance, $n := \lceil 1/\eps \rceil + 1 \ge 1$). Then $a := 1/n \in S$ satisfies $a = 1/n < \eps = 0 + \eps$.`,
          examFrequency: 'high',
          tags: ['archimedean-property', 'infimum', '1-over-n'],
        },
        {
          id: 'ch4-prop-4-5-3',
          number: 'Proposition 4.5.3',
          title: 'Density of the rational numbers in R',
          kind: 'proposition',
          statement: String.raw`For every two real numbers $a, b \in \R$ with $a < b$, there exists a rational number $q \in \Q$ such that $a < q < b$.`,
          intuition: String.raw`Magnify the interval $(a, b)$ by a huge integer $M$ until its width $M(b-a)$ is at least $3$; any interval of width $\ge 3$ is guaranteed to trap an integer strictly inside it, and dividing that integer by $M$ lands a rational in $(a, b)$.`,
          proofOutline: String.raw`1. Let $a, b \in \R$ with $a < b$, so $b - a > 0$.
2. Define $M := \left\lceil \frac{3}{b - a} \right\rceil \in \N$ (note $M \ge 1$).
3. Then $Mb - Ma = M(b - a) \ge \frac{3}{b - a}(b - a) = 3$.
4. Since $Ma \le \lceil Ma \rceil < Ma + 1$, we obtain
$$Ma < \lceil Ma \rceil + 1 < Ma + 2 < Ma + 3 \le Mb.$$
5. Choose $q := \frac{\lceil Ma \rceil + 1}{M} \in \Q$. Dividing by $M > 0$ gives $a < q < b$.`,
          examFrequency: 'high',
          tags: ['density', 'rationals', 'archimedean-property'],
        },
        {
          id: 'ch4-prop-4-5-4',
          number: 'Proposition 4.5.4',
          title: 'Irrationality of sqrt(2)',
          kind: 'proposition',
          statement: String.raw`There does not exist a rational number $r \in \Q$ such that $r^2 = 2$.`,
          intuition: String.raw`Classic parity contradiction: writing $r = p/q$ in lowest terms forces both $p$ and $q$ to be even.`,
          proofOutline: String.raw`1. Argue by contradiction: suppose $r \in \Q$ satisfies $r^2 = 2$. Without loss of generality $r > 0$, so $r = p/q$ with $p, q \in \N \setminus \{0\}$ and $\gcd(p, q) = 1$.
2. Then $p^2 = 2q^2$, so $p^2$ is divisible by $2$, hence $p$ is divisible by $2$, hence $p^2$ is divisible by $4$.
3. Because $\gcd(p, q) = 1$, $q$ is odd, so $2q^2$ is not divisible by $4$ — contradiction.`,
          examFrequency: 'medium',
          tags: ['irrationality', 'sqrt-2', 'contradiction'],
        },
        {
          id: 'ch4-prop-4-5-5',
          number: 'Proposition 4.5.5',
          title: 'Existence of sqrt(2) via the Completeness Axiom',
          kind: 'proposition',
          statement: String.raw`Consider the set
$$A := \{ a \in \Q \mid a^2 \le 2 \text{ and } a > 0 \}.$$
Then $A$ is non-empty, bounded from above, and $(\sup A)^2 = 2$. In other words, $\sqrt{2}$ exists in $\R$ and equals $\sup A$.`,
          intuition: String.raw`A textbook showcase of Completeness: rule out $(\sup A)^2 < 2$ by nudging slightly above $\sup A$ with a rational (using Proposition 4.5.3) that still squares below $2$, and rule out $(\sup A)^2 > 2$ by nudging slightly below $\sup A$ with an element of $A$ (using Proposition 4.3.1) that squares above $2$.`,
          proofOutline: String.raw`1. **Existence of $\sup A$**: $1 \in A$ ($A \neq \emptyset$). Also $2$ is an upper bound (if $a > 2$ then $a^2 > 4 > 2$). By Axiom 4.2.7, $s := \sup A$ exists and $1 \le s \le 2$.
2. **Rule out $s^2 < 2$**: By Proposition 4.5.3, pick $q \in \Q$ with $s < q < s + \frac{2 - s^2}{4s}$. Set $\eps := q - s$; then $0 < \eps < \frac{2 - s^2}{4s} < 1$ (since $s \ge 1$). Thus
$$q^2 = s^2 + 2\eps s + \eps^2 < s^2 + 2\eps s + \eps < s^2 + 4\eps s < 2,$$
so $q \in A$ with $q > s = \sup A$, contradiction.
3. **Rule out $s^2 > 2$**: Set $\delta := \frac{s^2 - 2}{2s} > 0$. By Proposition 4.3.1, there exists $r \in A$ with $r > s - \delta$ (note $s - \delta = \frac{s^2 + 2}{2s} > 0$). Then
$$r^2 > (s - \delta)^2 = s^2 - 2\delta s + \delta^2 > s^2 - 2\delta s = 2,$$
contradicting $r \in A$. Hence $s^2 = 2$.`,
          examFrequency: 'high',
          tags: ['completeness', 'sqrt-2', 'supremum'],
        },
        {
          id: 'ch4-cor-4-5-6',
          number: 'Corollary 4.5.6',
          title: 'Density of the irrational numbers in R',
          kind: 'corollary',
          statement: String.raw`For every two real numbers $a, b \in \R$ with $a < b$, there exists an irrational number $r \in \R \setminus \Q$ such that $a < r < b$.`,
          intuition: String.raw`First land a rational $q$ inside $(a, b)$, then add a tiny irrational step $\frac{\sqrt{2}}{2N}$ small enough to stay strictly below $b$.`,
          proofOutline: String.raw`1. Let $a < b$. By Proposition 4.5.3, choose $q \in \Q$ with $a < q < b$.
2. Set $N := \lceil 1/(b - q) \rceil + 1 \in \N$ (so $N > 1/(b - q) > 0$, hence $1/N < b - q$).
3. Choose $r := q + \frac{\sqrt{2}}{2N}$. Since $q \in \Q$, $2N \in \N \setminus \{0\}$, and $\sqrt{2} \notin \Q$, we have $r \in \R \setminus \Q$.
4. Since $0 < \sqrt{2} < 2$, we have
$$a < q < r = q + \frac{\sqrt{2}}{2N} < q + \frac{1}{N} < q + (b - q) = b.$$`,
          examFrequency: 'medium',
          tags: ['density', 'irrationals', 'sqrt-2'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-6',
      number: '4.6',
      title: 'Sets can be complicated',
      summary: [
        String.raw`Mental pictures like $(2, 4]$, $\{5\}$, or $(2,4] \cup \{37\} \cup [40,\infty)$ are vastly simpler than a general subset $A \subset \R$.`,
        String.raw`General statements like $\sup(A+B) = \sup A + \sup B$ must hold for **every** non-empty bounded-above pair $A, B \subset \R$, including fractal, countable-dense, or wildly fragmented sets.`,
        String.raw`Therefore, proofs of general propositions must rely solely on the definitions and axioms — never on drawing an interval and assuming $A$ contains a neighborhood of $\sup A$.`,
      ],
      items: [
        {
          id: 'ch4-rem-4-6-1',
          number: 'Section 4.6',
          title: 'Beware of oversimplified examples of subsets of R',
          kind: 'remark',
          statement: String.raw`An arbitrary subset $A \subset \R$ need not be an interval or a finite union of intervals. For example, $A$ could be $\Q \cap (0, 1)$, $\{1 - 1/n \mid n \ge 1\}$, or a set with infinitely many holes at every scale. Consequently, when proving a universal statement over all non-empty bounded subsets $A, B \subset \R$, you may **only** use properties guaranteed for all such sets (upper bounds, Completeness, Propositions 4.3.1–4.3.2).`,
          intuition: String.raw`Before trusting a proof step about an arbitrary set $A$, test it against $A = \Q \cap (0,1)$ and $A = \{0\}$: does your step secretly assume $A$ contains an interval, has infinitely many elements, or attains its supremum?`,
          examFrequency: 'medium',
          tags: ['conceptual', 'proof-hygiene', 'arbitrary-sets'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-7',
      number: '4.7',
      title: 'Computation rules for suprema',
      summary: [
        String.raw`Set arithmetic: $A + B := \{a + b \mid a \in A, \, b \in B\}$ and $\lambda A := \{\lambda a \mid a \in A\}$.`,
        String.raw`**Proposition 4.7.1**: $\sup$ and $\inf$ respect set addition, non-negative scaling ($\lambda \ge 0$), and swap under negation: $\sup(-C) = -\inf C$, $\inf(-A) = -\sup A$.`,
        String.raw`For **negative** scaling ($\lambda < 0$), combine reflection and positive scaling: $\sup(\lambda A) = \lambda \inf A$ and $\inf(\lambda A) = \lambda \sup A$.`,
        String.raw`**Monotonicity**: if $\emptyset \neq A \subseteq B$ and $B$ is bounded above (resp. below), then $\sup A \le \sup B$ (resp. $\inf B \le \inf A$).`,
      ],
      items: [
        {
          id: 'ch4-def-4-7-ops',
          number: 'Section 4.7',
          title: 'Sum and scalar multiple of subsets of R',
          kind: 'definition',
          statement: String.raw`For subsets $A, B \subset \R$ and a scalar $\lambda \in \R$, we define:
$$A + B := \{ a + b \mid a \in A, \, b \in B \}, \qquad \lambda A := \{ \lambda a \mid a \in A \}.$$`,
          intuition: String.raw`Notice that $A + B$ consists of all pairwise sums (not the union $A \cup B$!). In particular, $-A = (-1)A = \{-a \mid a \in A\}$ reflects $A$ across $0$.`,
          examFrequency: 'core',
          tags: ['set-sum', 'scalar-multiple', 'definition'],
        },
        {
          id: 'ch4-prop-4-7-1',
          number: 'Proposition 4.7.1',
          title: 'Computation rules for suprema and infima',
          kind: 'proposition',
          statement: String.raw`Let $A, B, C, D$ be non-empty subsets of $\R$. Assume $A$ and $B$ are bounded from above, and $C$ and $D$ are bounded from below. Then:
1. $\sup(A + B) = \sup A + \sup B$
2. $\inf(C + D) = \inf C + \inf D$
3. For all $\lambda \ge 0$, $\sup(\lambda A) = \lambda \sup A$
4. For all $\lambda \ge 0$, $\inf(\lambda C) = \lambda \inf C$
5. $\sup(-C) = -\inf C$
6. $\inf(-A) = -\sup A$`,
          intuition: String.raw`Addition and non-negative stretching preserve order, so suprema and infima pass straight through. Negation reverses order, turning ceilings into floors ($\sup$ into $\inf$). The proof of (1) introduces the iconic **$\eps/2$-splitting trick**!`,
          proofOutline: String.raw`**Proof of (1): $\sup(A + B) = \sup A + \sup B$.**
Set $M := \sup A + \sup B$. By Proposition 4.3.1, it suffices to show:
- **(i) Upper bound**: Let $c \in A + B$. Obtain $a \in A$ and $b \in B$ with $c = a + b$. Since $a \le \sup A$ and $b \le \sup B$, we have $c = a + b \le \sup A + \sup B = M$.
- **(ii) $\eps$-witness**: Let $\eps > 0$. Applying Proposition 4.3.1 to $A$ with $\eps/2 > 0$, obtain $a \in A$ with $a > \sup A - \eps/2$. Similarly, obtain $b \in B$ with $b > \sup B - \eps/2$. Choose $c := a + b \in A + B$. Then
$$c = a + b > \left(\sup A - \frac{\eps}{2}\right) + \left(\sup B - \frac{\eps}{2}\right) = \sup A + \sup B - \eps = M - \eps.$$

Item (5) was already proved inside Lemma 4.2.8. Items (3) and (6) are worked out in full in Exercises 4.9.5 and 4.9.6 below.`,
          examFrequency: 'high',
          tags: ['computation-rules', 'epsilon-over-2', 'supremum', 'infimum'],
        },
        {
          id: 'ch4-rem-4-7-mono',
          number: 'Remark (Section 4.7)',
          title: 'Monotonicity and negative scaling rules',
          kind: 'remark',
          statement: String.raw`Two immediate consequences used frequently on exams:
- **Monotonicity**: If $A, B \subset \R$ satisfy $\emptyset \neq A \subseteq B$, then:
  - if $B$ is bounded from above, $\sup A \le \sup B$;
  - if $B$ is bounded from below, $\inf B \le \inf A$.
- **Negative scaling**: If $\lambda < 0$, then writing $\lambda A = (-\lambda)(-A)$ with $-\lambda > 0$ gives
$$\sup(\lambda A) = \lambda \inf A \quad (\text{if } A \text{ bounded below}), \qquad \inf(\lambda A) = \lambda \sup A \quad (\text{if } A \text{ bounded above}).$$`,
          intuition: String.raw`A bigger set can only have a higher ceiling ($\sup$) and a lower floor ($\inf$). For negative $\lambda$, multiplying by $\lambda$ flips the number line, so the highest point of $\lambda A$ comes from the lowest point of $A$.`,
          proofOutline: String.raw`For monotonicity of $\sup$: $\sup B$ is an upper bound for $B$, hence also an upper bound for $A \subseteq B$. By Definition 4.2.4(2), $\sup A \le \sup B$. For $\lambda < 0$: $\sup(\lambda A) = \sup((-\lambda)(-A)) = (-\lambda)\sup(-A) = (-\lambda)(-\inf A) = \lambda \inf A$ by Proposition 4.7.1(3) & (5).`,
          examFrequency: 'high',
          tags: ['monotonicity', 'negative-scaling', 'supremum', 'infimum'],
        },
      ],
    },
    {
      id: 'ch4-sec-4-8',
      number: '4.8',
      title: "Bernoulli's inequality",
      summary: [
        String.raw`While the binomial theorem $(1+a)^n = \sum_{k=0}^n \binom{n}{k} a^k$ directly gives lower bounds for $a \ge 0$, **Bernoulli's inequality** holds all the way down to $a \ge -1$.`,
        String.raw`**Proposition 4.8.1**: for all $a \ge -1$ and $n \in \N$, $(1 + a)^n \ge 1 + n a$.`,
        String.raw`The condition $a \ge -1$ is crucial in the induction step because we multiply both sides by $(1 + a) \ge 0$ without flipping the inequality sign.`,
      ],
      items: [
        {
          id: 'ch4-prop-4-8-1',
          number: 'Proposition 4.8.1',
          title: "Bernoulli's inequality",
          kind: 'proposition',
          statement: String.raw`For all $a \ge -1$ and all $n \in \N$,
$$(1 + a)^n \ge 1 + n a.$$`,
          intuition: String.raw`The tangent line $1 + na$ at $a = 0$ stays beneath the curve $(1 + a)^n$ for all $a \ge -1$. In Chapters 5–6, Bernoulli lets you linearize exponential growth: for $r > 1$, write $r = 1 + a$ ($a > 0$) to get $r^n \ge 1 + na \to \infty$.`,
          proofOutline: String.raw`Let $a \ge -1$. We prove the inequality by induction on $n \in \N$.
1. **Base case ($n = 0$)**: $(1 + a)^0 = 1 \ge 1 = 1 + 0 \cdot a$, so the statement holds.
2. **Induction hypothesis**: Suppose for some $k \in \N$ that $(1 + a)^k \ge 1 + ka$.
3. **Induction step ($n = k + 1$)**: Since $a \ge -1$, we have $1 + a \ge 0$, so multiplying the induction hypothesis by $(1 + a)$ preserves the inequality:
$$\begin{aligned} (1 + a)^{k+1} &= (1 + a)^k (1 + a) \\ &\ge (1 + k a)(1 + a) \\ &= 1 + (k + 1)a + k a^2 \\ &\ge 1 + (k + 1)a, \end{aligned}$$
where the last step uses $k \ge 0$ and $a^2 \ge 0$, so $k a^2 \ge 0$.
4. By induction, $(1 + a)^n \ge 1 + na$ for all $n \in \N$.`,
          examFrequency: 'high',
          tags: ['bernoulli-inequality', 'induction', 'inequalities'],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch4-ex-4-9-1',
      title: 'Infimum of a half-open interval [a, b)',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.1 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Show that for all $a, b \in \R$, if $a < b$ then
$$\inf [a, b) = a.$$`,
      hint: String.raw`You can prove this in two quick ways: either note that $a \in [a, b)$ is the minimum and invoke Proposition 4.4.2, or apply Proposition 4.3.2 directly (choosing the witness $x := a \in [a, b)$, which works for every $\eps > 0$!).`,
      skeleton: String.raw`1. **Introduce variables**: Let $a, b \in \R$ with $a < b$.
2. **Strategy**: By Proposition 4.3.2, it suffices to show:
   - (i) $\foralltext x \in [a, b), \, a \le x$;
   - (ii) $\foralltext \eps > 0, \, \existstext x \in [a, b), \, x < a + \eps$.
3. **Prove (i)**: Let $x \in [a, b)$ and unpack the definition of $[a, b)$.
4. **Prove (ii)**: Let $\eps > 0$. Choose $x := a$. Verify $x \in [a, b)$ (using $a < b$!) and $x < a + \eps$.`,
      solution: String.raw`Let $a, b \in \R$ and assume $a < b$. By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show that:
1. $a$ is a lower bound for $[a, b)$, and
2. $\foralltext \eps > 0, \, \existstext x \in [a, b), \, x < a + \eps$.

**Proof of (1):** We need to show that $\foralltext x \in [a, b), \, a \le x$. Let $x \in [a, b)$. By definition of the half-open interval $[a, b) = \{y \in \R \mid a \le y < b\}$, we immediately have $a \le x$. Thus $a$ is a lower bound for $[a, b)$.

**Proof of (2):** Let $\eps > 0$. Choose $x := a$.
- Since $a \le a$ and $a < b$, we have $x \in [a, b)$.
- Since $\eps > 0$, we have $x = a < a + \eps$.

By Proposition 4.3.2, we conclude that $\inf [a, b) = a$.

*(Remark: Alternatively, since $a \in [a, b)$ and $a \le x$ for all $x \in [a, b)$, $a = \min [a, b)$, so Proposition 4.4.2 directly gives $\inf [a, b) = \min [a, b) = a$.)*`,
      theoremsUsed: ['Proposition 4.3.2', 'Definition 4.4.1', 'Proposition 4.4.2'],
      commonMistakes: [
        String.raw`Forgetting to use the assumption $a < b$ when checking $a \in [a, b)$ (if $a \ge b$, then $[a, b) = \emptyset$ and $\inf$ does not exist!).`,
        String.raw`Unnecessarily choosing $x := a + \eps/2$ (which can escape $[a, b)$ for large $\eps$) when $x := a$ is already in $[a, b)$!`,
      ],
    },
    {
      id: 'ch4-ex-4-9-3',
      title: 'Supremum of [0, 4) with witness clamping',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.3 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Show that
$$\sup [0, 4) = 4.$$`,
      hint: String.raw`Use Proposition 4.3.1. Since $4 \notin [0, 4)$, you cannot pick $a = 4$. For arbitrary $\eps > 0$, the naive choice $a := 4 - \eps/2$ becomes negative when $\eps > 8$! Clamp it from below with $\max(4 - \eps/2, 0)$.`,
      skeleton: String.raw`1. **Strategy**: By Proposition 4.3.1, it suffices to show:
   - (i) $4$ is an upper bound for $[0, 4)$, i.e., $\foralltext a \in [0, 4), \, a \le 4$;
   - (ii) $\foralltext \eps > 0, \, \existstext a \in [0, 4), \, a > 4 - \eps$.
2. **Prove (i)**: Let $a \in [0, 4)$. Then $0 \le a < 4$, so $a \le 4$.
3. **Prove (ii)**: Let $\eps > 0$. Choose $a := \max(4 - \eps/2, 0)$.
   - Verify $0 \le a < 4$ (so $a \in [0, 4)$).
   - Verify $a \ge 4 - \eps/2 > 4 - \eps$.`,
      solution: String.raw`By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show that:
1. $4$ is an upper bound for $[0, 4)$, and
2. $\foralltext \eps > 0, \, \existstext a \in [0, 4), \, a > 4 - \eps$.

**Proof of (1):** Let $a \in [0, 4)$. Then $0 \le a < 4$, so in particular $a \le 4$. Hence $4$ is an upper bound for $[0, 4)$.

**Proof of (2):** Let $\eps > 0$. Choose
$$a := \max\left(4 - \frac{\eps}{2}, \, 0\right).$$
- **Membership ($a \in [0, 4)$)**: By definition of $\max$, we have $a \ge 0$. Moreover, since $\eps > 0$, both $4 - \eps/2 < 4$ and $0 < 4$, so $a = \max(4 - \eps/2, 0) < 4$. Therefore $0 \le a < 4$, i.e., $a \in [0, 4)$.
- **Inequality ($a > 4 - \eps$)**: By definition of $\max$ and since $\eps > 0$,
$$a = \max\left(4 - \frac{\eps}{2}, \, 0\right) \ge 4 - \frac{\eps}{2} > 4 - \eps.$$

By Proposition 4.3.1, we conclude that $\sup [0, 4) = 4$.`,
      theoremsUsed: ['Proposition 4.3.1'],
      commonMistakes: [
        String.raw`Choosing $a := 4 - \eps/2$ without checking $a \ge 0$ (fails whenever $\eps > 8$, e.g. $\eps = 10$ gives $a = -1 \notin [0, 4)$).`,
        String.raw`Choosing $a := \min(4 - \eps/2, 0)$ instead of $\max$ — that gives $a \le 0$, which fails $a > 4 - \eps$ for small $\eps$!`,
      ],
    },
    {
      id: 'ch4-ex-4-9-4',
      title: 'Proving the alternative characterization of supremum',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.4 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove Proposition 4.3.1: Let $A \subset \R$ and $M \in \R$. Then ($A$ is non-empty and bounded from above and $M = \sup A$) if and only if:
1. $M$ is an upper bound for $A$, and
2. $\foralltext \eps > 0, \, \existstext a \in A, \, a > M - \eps$.`,
      hint: String.raw`Prove both directions of the "if and only if". In both directions, the key step uses proof by contradiction: in ($\implies$), if no $a > M - \eps$ existed then $M - \eps$ would be a strictly smaller upper bound; in ($\Longleftarrow$), if an upper bound $L$ satisfied $L < M$, set $\eps := M - L > 0$! Don't forget to also prove $A \neq \emptyset$ and "$A$ is bounded above" in the ($\Longleftarrow$) direction.`,
      skeleton: String.raw`1. **Direction ($\implies$)**: Assume $A \neq \emptyset$, $A$ is bounded above, and $M = \sup A$.
   - Condition (1) holds immediately by Definition 4.2.4.
   - For (2): Let $\eps > 0$. Argue by contradiction: suppose $\forall a \in A, \, a \le M - \eps$. Deduce $M - \eps$ is an upper bound, hence $M \le M - \eps$, contradicting $\eps > 0$.
2. **Direction ($\Longleftarrow$)**: Assume (1) and (2) hold.
   - Show $A$ is bounded above (from (1)) and $A \neq \emptyset$ (apply (2) with $\eps = 1$).
   - Show $M = \sup A$ via Definition 4.2.4: (1) is already given; for (2) of Definition 4.2.4, let $L$ be any upper bound of $A$. Argue by contradiction assuming $L < M$, set $\eps := M - L > 0$, and apply hypothesis (2) to get $a \in A$ with $a > L$.`,
      solution: String.raw`Let $A \subset \R$ and $M \in \R$. We prove both implications.

**($\implies$)** Assume $A$ is non-empty, bounded from above, and $M = \sup A$.
- **Condition (1)**: By Definition 4.2.4(1), $M$ is an upper bound for $A$.
- **Condition (2)**: Let $\eps > 0$. We argue by contradiction. Suppose it is false that $\existstext a \in A$ with $a > M - \eps$. Then
$$\foralltext a \in A, \quad a \le M - \eps.$$
This means $M - \eps$ is an upper bound for $A$. Because $M = \sup A$, Definition 4.2.4(2) implies $M \le M - \eps$, so $\eps \le 0$. This contradicts $\eps > 0$. Therefore, there exists $a \in A$ such that $a > M - \eps$.

**($\Longleftarrow$)** Assume that Conditions (1) and (2) hold.
- **Bounded from above**: By (1), $M$ is an upper bound for $A$, so $A$ is bounded from above (Definition 4.2.3).
- **Non-empty**: Applying (2) with $\eps := 1 > 0$, there exists $a \in A$ (satisfying $a > M - 1$). Hence $A$ is non-empty.
- **$M = \sup A$**: We verify Definition 4.2.4. Condition (1) of Definition 4.2.4 is given by hypothesis (1). For Condition (2) of Definition 4.2.4, let $L \in \R$ be an upper bound for $A$. We show $M \le L$ by contradiction. Suppose $M > L$, and set $\eps := M - L > 0$. By hypothesis (2), there exists $a \in A$ such that
$$a > M - \eps = M - (M - L) = L.$$
This contradicts that $L$ is an upper bound for $A$. Thus $M \le L$. Since $L$ was an arbitrary upper bound, $M = \sup A$.`,
      theoremsUsed: ['Definition 4.2.1', 'Definition 4.2.3', 'Definition 4.2.4'],
      commonMistakes: [
        String.raw`Forgetting to prove that $A$ is **non-empty** in the ($\Longleftarrow$) direction (apply Condition (2) to $\eps = 1$!).`,
        String.raw`Negating $\existstext a \in A, \, a > M - \eps$ incorrectly — the negation is $\foralltext a \in A, \, a \le M - \eps$ (non-strict $\le$, which is precisely what makes $M - \eps$ an upper bound).`,
      ],
    },
    {
      id: 'ch4-ex-4-9-5',
      title: 'Non-negative scalar rule: sup(λA) = λ sup A',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.5 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove item (3) of Proposition 4.7.1: Let $A \subset \R$ be non-empty and bounded from above, and let $\lambda \ge 0$. Show that
$$\sup(\lambda A) = \lambda \sup A.$$`,
      hint: String.raw`Be careful not to divide by zero! Split into two cases: $\lambda = 0$ and $\lambda > 0$. For $\lambda > 0$, set $M := \lambda \sup A$, use Proposition 4.3.1, and apply Proposition 4.3.1 to $A$ with $\eps_1 := \eps / \lambda > 0$.`,
      skeleton: String.raw`1. **Case 1 ($\lambda = 0$)**: Since $A \neq \emptyset$, observe $\lambda A = \{0 \cdot a \mid a \in A\} = \{0\}$, so $\sup(\lambda A) = \sup\{0\} = 0 = 0 \cdot \sup A$.
2. **Case 2 ($\lambda > 0$)**: Set $M := \lambda \sup A$. By Proposition 4.3.1, it suffices to show:
   - (i) $\foralltext y \in \lambda A, \, y \le M$: unpack $y = \lambda a$ ($a \in A$), use $a \le \sup A$ and $\lambda > 0$.
   - (ii) $\foralltext \eps > 0, \, \existstext y \in \lambda A, \, y > M - \eps$: let $\eps > 0$, apply Proposition 4.3.1 to $A$ with $\eps/\lambda > 0$ to obtain $a \in A$ with $a > \sup A - \eps/\lambda$, then choose $y := \lambda a \in \lambda A$.`,
      solution: String.raw`Let $A \subset \R$ be non-empty and bounded from above (so $\sup A$ exists by Axiom 4.2.7), and let $\lambda \ge 0$. We distinguish two cases.

**Case 1: $\lambda = 0$.**
Since $A$ is non-empty, there exists $a_0 \in A$, and for every $a \in A$ we have $0 \cdot a = 0$. Therefore $\lambda A = \{0\}$. Since $0$ is the maximum of $\{0\}$, Proposition 4.4.2 gives
$$\sup(\lambda A) = \sup\{0\} = 0 = 0 \cdot \sup A = \lambda \sup A.$$

**Case 2: $\lambda > 0$.**
Define $M := \lambda \sup A$. By the alternative characterization of the supremum (Proposition 4.3.1), it suffices to show:
1. $M$ is an upper bound for $\lambda A$, and
2. $\foralltext \eps > 0, \, \existstext y \in \lambda A, \, y > M - \eps$.

**Proof of (1):** Let $y \in \lambda A$. By definition of $\lambda A$, there exists $a \in A$ such that $y = \lambda a$. Obtain such an $a$. Since $\sup A$ is an upper bound for $A$, we have $a \le \sup A$. Multiplying by $\lambda > 0$ preserves the inequality, so
$$y = \lambda a \le \lambda \sup A = M.$$

**Proof of (2):** Let $\eps > 0$. Since $\lambda > 0$, we have $\eps / \lambda > 0$. By Proposition 4.3.1 applied to $\sup A$ with $\eps_1 := \eps / \lambda$, there exists $a \in A$ such that
$$a > \sup A - \frac{\eps}{\lambda}.$$
Obtain such an $a$, and choose $y := \lambda a$. Then $y \in \lambda A$, and since $\lambda > 0$,
$$y = \lambda a > \lambda \left(\sup A - \frac{\eps}{\lambda}\right) = \lambda \sup A - \eps = M - \eps.$$

By Proposition 4.3.1, $\sup(\lambda A) = M = \lambda \sup A$ in Case 2 as well.`,
      theoremsUsed: ['Axiom 4.2.7', 'Proposition 4.3.1', 'Proposition 4.4.2'],
      commonMistakes: [
        String.raw`Dividing by $\lambda$ without splitting off the case $\lambda = 0$ (literally highlighted as step (f) in the lecture notes!).`,
        String.raw`In Case 1 ($\lambda = 0$), forgetting to use $A \neq \emptyset$ to conclude $0 \cdot A = \{0\}$ rather than $\emptyset$.`,
      ],
    },
    {
      id: 'ch4-ex-4-9-6',
      title: 'Reflection rule: inf(-A) = -sup A',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.6 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove item (6) of Proposition 4.7.1: Let $A \subset \R$ be non-empty and bounded from above. Show that
$$\inf(-A) = -\sup A.$$`,
      hint: String.raw`Set $m := -\sup A$ and apply Proposition 4.3.2 (alternative characterization of infimum) to $-A$. For the $\eps$-witness, apply Proposition 4.3.1 to $A$ to get $a \in A$ with $a > \sup A - \eps$, then negate both sides!`,
      skeleton: String.raw`1. **Setup**: Set $m := -\sup A$ (well-defined by Axiom 4.2.7 since $A \neq \emptyset$ is bounded above).
2. **Strategy**: By Proposition 4.3.2, it suffices to show:
   - (i) $\foralltext b \in -A, \, m \le b$;
   - (ii) $\foralltext \eps > 0, \, \existstext b \in -A, \, b < m + \eps$.
3. **Prove (i)**: Let $b \in -A$. Obtain $a \in A$ with $b = -a$. Use $a \le \sup A$ and multiply by $-1$.
4. **Prove (ii)**: Let $\eps > 0$. By Proposition 4.3.1 on $A$, obtain $a \in A$ with $a > \sup A - \eps$. Choose $b := -a \in -A$ and negate the inequality.`,
      solution: String.raw`Since $A$ is non-empty and bounded from above, $\sup A$ exists by the Completeness Axiom (Axiom 4.2.7). Set $m := -\sup A$. By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show that:
1. $m$ is a lower bound for $-A$, and
2. $\foralltext \eps > 0, \, \existstext b \in -A, \, b < m + \eps$.

**Proof of (1):** Let $b \in -A$. By definition of $-A = \{-a \mid a \in A\}$, there exists $a \in A$ such that $b = -a$. Obtain such an $a$. Since $\sup A$ is an upper bound for $A$, we have $a \le \sup A$. Multiplying by $-1$ reverses the inequality:
$$m = -\sup A \le -a = b.$$
Hence $m$ is a lower bound for $-A$.

**Proof of (2):** Let $\eps > 0$. By Proposition 4.3.1 applied to $A$, there exists $a \in A$ such that
$$a > \sup A - \eps.$$
Obtain such an $a$, and choose $b := -a$. Then $b \in -A$, and multiplying the inequality by $-1$ gives
$$b = -a < -(\sup A - \eps) = -\sup A + \eps = m + \eps.$$

By Proposition 4.3.2, we conclude that $\inf(-A) = m = -\sup A$.`,
      theoremsUsed: ['Axiom 4.2.7', 'Proposition 4.3.1', 'Proposition 4.3.2'],
      commonMistakes: [
        String.raw`Forgetting to reverse the inequality direction when multiplying $a \le \sup A$ or $a > \sup A - \eps$ by $-1$.`,
        String.raw`Writing $-a \in A$ instead of properly introducing $b \in -A$ and unpacking $b = -a$ for some $a \in A$.`,
      ],
    },
    {
      id: 'ch4-ex-4-9-7',
      title: 'Finding inf of a quadratic over Q via density',
      chapterIds: [4],
      primaryChapter: 4,
      theme: 'sup-inf',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 4.9.7 (Orange)',
      difficulty: 'challenging',
      problem: String.raw`Let $A \subset \R$ be defined by
$$A := \left\{ 2\sqrt{2}\, x + x^2 \ \middle|\ x \in \Q \right\}.$$
Give $\inf A$ and prove your answer.`,
      hint: String.raw`Complete the square: $2\sqrt{2}\, x + x^2 = (x + \sqrt{2})^2 - 2$. That immediately reveals the lower bound $-2$! Can $x \in \Q$ equal $-\sqrt{2}$? No (Proposition 4.5.4), so $-2 \notin A$ — you must use **density of $\Q$** (Proposition 4.5.3) to pick $x \in \Q$ arbitrarily close to $-\sqrt{2}$. To avoid needing $\sqrt{\eps}$, clamp $\delta := \min(1, \eps)$ so $0 < x + \sqrt{2} < \delta \le 1 \implies (x+\sqrt{2})^2 < x + \sqrt{2} < \eps$!`,
      skeleton: String.raw`1. **Claim**: $\inf A = -2$.
2. **Rewrite**: Observe $2\sqrt{2}\, x + x^2 = (x + \sqrt{2})^2 - 2$.
3. **Strategy**: By Proposition 4.3.2, it suffices to show:
   - (i) $\foralltext a \in A, \, -2 \le a$: unpack $a = (x + \sqrt{2})^2 - 2$ and use $(x + \sqrt{2})^2 \ge 0$.
   - (ii) $\foralltext \eps > 0, \, \existstext a \in A, \, a < -2 + \eps$:
     - Let $\eps > 0$. Set $\delta := \min(1, \eps) > 0$.
     - Apply Proposition 4.5.3 (density of $\Q$) to $-\sqrt{2} < -\sqrt{2} + \delta$ to obtain $x \in \Q$.
     - Set $a := 2\sqrt{2}\, x + x^2 \in A$ and show $a = (x + \sqrt{2})^2 - 2 < \delta^2 - 2 \le \delta - 2 \le \eps - 2$.`,
      solution: String.raw`We claim that $\inf A = -2$.

Note first that for every $x \in \R$, completing the square gives
$$2\sqrt{2}\, x + x^2 = (x + \sqrt{2})^2 - 2.$$
By the alternative characterization of the infimum (Proposition 4.3.2), it suffices to show:
1. $-2$ is a lower bound for $A$, and
2. $\foralltext \eps > 0, \, \existstext a \in A, \, a < -2 + \eps$.

**Proof of (1):** Let $a \in A$. Then there exists $x \in \Q$ such that $a = 2\sqrt{2}\, x + x^2$. Obtain such an $x$. Since $(x + \sqrt{2})^2 \ge 0$, we have
$$a = (x + \sqrt{2})^2 - 2 \ge 0 - 2 = -2.$$
Thus $-2$ is a lower bound for $A$.

**Proof of (2):** Let $\eps > 0$. Define $\delta := \min(1, \eps)$. Notice that $0 < \delta \le 1$ and $\delta \le \eps$.
Since $-\sqrt{2} < -\sqrt{2} + \delta$, by the density of the rational numbers (Proposition 4.5.3), there exists $x \in \Q$ such that
$$-\sqrt{2} < x < -\sqrt{2} + \delta.$$
Obtain such an $x$, and choose
$$a := 2\sqrt{2}\, x + x^2 = (x + \sqrt{2})^2 - 2.$$
Since $x \in \Q$, we have $a \in A$. Moreover, $0 < x + \sqrt{2} < \delta \le 1$, which implies $(x + \sqrt{2})^2 < \delta^2 \le \delta \le \eps$. Therefore
$$a = (x + \sqrt{2})^2 - 2 < -2 + \eps.$$

By Proposition 4.3.2, we conclude that $\inf A = -2$.`,
      theoremsUsed: ['Proposition 4.3.2', 'Proposition 4.5.3', 'Proposition 4.5.5'],
      commonMistakes: [
        String.raw`Choosing $x := -\sqrt{2}$ to get $a = -2$ — invalid because $-\sqrt{2} \notin \Q$ (Proposition 4.5.4), so $x$ is not an allowed parameter!`,
        String.raw`Choosing $x \in \Q$ with $-\sqrt{2} < x < -\sqrt{2} + \eps$ without capping $\delta \le 1$: if $\eps > 1$ (e.g., $\eps = 4$), then $0 < x + \sqrt{2} < 4$ only gives $(x + \sqrt{2})^2 < 16$, which is NOT less than $\eps = 4$!`,
      ],
    },
  ],
};
