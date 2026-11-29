import type { ChapterContent } from '../../types/content';

export const chapter3: ChapterContent = {
  id: 3,
  number: 3,
  title: 'Sets, spaces and functions',
  subtitle: 'Functions, metric spaces, open balls, normed vector spaces, and the reverse triangle inequality',
  sourceFile: 'lectureNotes/analysis/tex/functions.tex',
  examWeight: 'Very High',
  overview: String.raw`Chapter 3 introduces the fundamental spaces in which all of Analysis 1 takes place. Starting from functions between sets ($f : X \to Y$), we endow a set $X$ with a **distance** $\dist : X \times X \to \R$ (5 axioms) to obtain a **metric space** $(X, \dist)$ and define **open balls** $B(p, r)$. When the set also has a linear structure, a **norm** $\|\cdot\| : V \to \R$ (4 axioms) on a vector space $V$ automatically induces a distance $d_{\|\cdot\|}(x, y) := \|x - y\|$ and satisfies the **reverse triangle inequality** $|\|v\| - \|w\|| \leq \|v - w\|$. On the midterm, metric/norm verification, explicit counterexamples, open-ball geometry, and reverse triangle inequality arguments appear both as standalone questions and as essential building blocks in sequence proofs.`,
  keyTakeaways: [
    String.raw`A **distance** (Definition 3.4.1) on $X$ requires **all 5 axioms**: (1) positivity, (2) non-degeneracy, (3) symmetry, (4) triangle inequality, and (5) reflexivity. Never omit reflexivity or non-degeneracy in a proof.`,
    String.raw`An **open ball** (Definition 3.4.4) $B(p, r) := \{q \in X \mid \dist(q, p) < r\}$ uses a **strict** inequality ($< r$) and requires $r > 0$.`,
    String.raw`A **norm** (Definition 3.5.2) on a vector space $V$ has **4 axioms** (positivity, non-degeneracy, absolute homogeneity $\|\lambda v\| = |\lambda|\|v\|$, and triangle inequality) and induces a metric via $d_{\|\cdot\|}(x, y) := \|x - y\|$ (Proposition 3.5.6).`,
    String.raw`On $\R^d$, know the standard norms $\|\cdot\|_1$, $\|\cdot\|_2$, $\|\cdot\|_p$ ($p \in [1, \infty)$), and $\|\cdot\|_\infty$, and remember that for $d = 1$ they all reduce to the absolute value $|\cdot|$ with $\dR(x, y) = |x - y|$.`,
    String.raw`The **reverse triangle inequality** holds for norms ($|\|v\| - \|w\|| \leq \|v - w\|$, Lemma 3.6.1) and for arbitrary metrics ($|\dist(x, z) - \dist(y, z)| \leq \dist(x, y)$). Always prove it by applying the triangle inequality in **both** directions.`,
    String.raw`To **disprove** that a function is a distance or norm, exhibit one **explicit concrete counterexample** (specific points or scalars) and show numerically that a single axiom fails.`,
  ],
  commonPitfalls: [
    {
      title: 'Forgetting reflexivity or non-degeneracy when proving a distance',
      mistake: String.raw`Checking only positivity, symmetry, and the triangle inequality—or proving only $a = b \implies d(a, b) = 0$ (reflexivity) while forgetting $d(a, b) = 0 \implies a = b$ (non-degeneracy).`,
      fix: String.raw`In Jim Portegies's Definition 3.4.1, **non-degeneracy** and **reflexivity** are two separate axioms. Always structure distance proofs into 5 clearly labeled parts: Positivity, Non-degeneracy, Symmetry, Triangle inequality, Reflexivity.`,
    },
    {
      title: 'Trying to disprove a metric or norm with vague intuition instead of numbers',
      mistake: String.raw`Writing "the triangle inequality does not hold in general because $\min$ can be smaller than the sum" without specifying concrete elements of $X$.`,
      fix: String.raw`To negate a $\foralltext$ statement, you must **choose explicit elements** (e.g., $a, b, c \in X$ or $\lambda \in \R, v \in V$), compute both sides explicitly, and display the violated inequality (e.g., $5 > 1 + 1$).`,
    },
    {
      title: String.raw`Confusing open balls for $\|\cdot\|_1$, $\|\cdot\|_2$, and $\|\cdot\|_\infty$ (or using $\leq$)`,
      mistake: String.raw`Assuming $B(0, 1)$ is always a round disk in $\R^2$, or writing $\{q \in X \mid \dist(q, p) \leq r\}$ for an open ball.`,
      fix: String.raw`An open ball always uses **strict** inequality $\dist(q, p) < r$. In $\R^2$, $B_{\|\cdot\|_1}(0, 1)$ is an open diamond, $B_{\|\cdot\|_2}(0, 1)$ is an open disk, and $B_{\|\cdot\|_\infty}(0, 1)$ is an open square $(-1, 1) \times (-1, 1)$.`,
    },
    {
      title: 'Dropping the outer absolute value in the reverse triangle inequality',
      mistake: String.raw`Forgetting the outer $|\cdot|$ in $|\|v\| - \|w\|| \leq \|v - w\|$, or proving only $\|v\| - \|w\| \leq \|v - w\|$ and claiming $|\|v\| - \|w\|| \leq \|v - w\|$ without justifying the symmetric direction.`,
      fix: String.raw`Prove **both** $\|v\| - \|w\| \leq \|v - w\|$ and $\|w\| - \|v\| \leq \|w - v\| = \|v - w\|$, and then combine them to conclude $|\|v\| - \|w\|| \leq \|v - w\|$.`,
    },
    {
      title: 'Omitting absolute value signs in absolute homogeneity',
      mistake: String.raw`Writing $\|\lambda v\| = \lambda \|v\|$ when verifying a norm or computing $\|(\lambda x + (1 - \lambda) y) - z\|$, without checking whether $\lambda \geq 0$.`,
      fix: String.raw`Always write $\|\lambda v\| = |\lambda|\|v\|$ first. Only replace $|\lambda|$ with $\lambda$ after explicitly justifying $\lambda \geq 0$ (for example, $\lambda \in (0, 1)$ implies $\lambda > 0$ and $1 - \lambda > 0$). When testing a candidate norm, remember to test negative scalars such as $\lambda = -1$.`,
    },
    {
      title: 'Using vector operations in a general metric space',
      mistake: String.raw`Writing $x - y$, $x + y$, or $\lambda x$ when the problem only gives an arbitrary metric space $(X, \dist)$ rather than a normed vector space $(V, \|\cdot\|)$.`,
      fix: String.raw`A general metric space $(X, \dist)$ has **no** addition or scalar multiplication (think of the primary colors set in Example 3.4.3). Only use $x - y$ and $\|x\|$ when $(V, \|\cdot\|)$ is explicitly a normed vector space.`,
    },
  ],
  sections: [
    {
      id: 'ch3-sec-3-1',
      number: '3.1',
      title: 'What analysis is about',
      summary: [
        String.raw`Mathematical analysis is the rigorous study of the **approximate behavior of functions**.`,
        String.raw`Informal phrases like "as $n$ becomes very large, $b(n)$ gets very close to $0$" or "as $x$ gets close to $1$, $f(x)$ gets close to $3$" are not precise enough for proofs; analysis replaces them with distances, open balls, and limits.`,
      ],
      items: [
        {
          id: 'ch3-ex-3-1-motivating',
          number: '§3.1 Motivation',
          title: 'Approximate Behavior of Functions',
          kind: 'example',
          statement: String.raw`Consider the function $b : \N \to \Q$ given by
$$b(n) := \frac{1}{n + 1},$$
and the function $f : \Q \to \Q$ given by
$$f(x) = x^2 + 2.$$
Informally, as $n$ becomes very large, $b(n)$ gets very close to $0$; as $x$ gets very close to $1$, $f(x)$ gets very close to $3$. To state and prove such claims rigorously, we must first formalize **functions**, **sets**, and a **measure of closeness (distance)**.`,
          intuition: String.raw`Every metric, norm, and limit definition in Analysis 1 exists to turn vague words like "very close" and "very large" into quantifier statements you can prove line by line.`,
          examFrequency: 'medium',
          tags: ['motivation', 'functions', 'closeness'],
        },
      ],
    },
    {
      id: 'ch3-sec-3-2',
      number: '3.2',
      title: 'Functions between sets',
      summary: [
        String.raw`A function $f : X \to Y$ takes inputs from a **domain** set $X$ and produces outputs in a **codomain** set $Y$ (like a typed machine or computer program).`,
        String.raw`Standard sets include $\N$, $\Z$, $\Q$, $\R$, the empty set $\emptyset$, and subsets written in set-builder notation such as $\{2k \mid k \in \Z\}$.`,
        String.raw`A **sequence** in $Y$ is simply a function with domain $\N$, e.g., $b : \N \to \R$ (real-valued sequence) or $b : \N \to \N$.`,
        String.raw`Know the core function properties—**domain, codomain, image, preimage, injective, surjective, bijective, composition**—since injectivity and restrictions are directly used in metric space proofs (e.g., Exercise 3.7.1).`,
      ],
      items: [
        {
          id: 'ch3-ex-3-2-1',
          number: 'Example 3.2.1',
          title: 'Real-Valued Sequence',
          kind: 'example',
          statement: String.raw`The function $b : \N \to \R$ defined by
$$b(n) := \frac{1}{1 + n^2}, \qquad \text{for } n \in \N$$
is an example of a **real-valued sequence** (or **sequence of real numbers**). In general, a real-valued sequence is any function from $\N$ to $\R$.`,
          intuition: String.raw`Don't think of a sequence as just an infinite list with dots "$b_0, b_1, b_2, \dots$"—formally it is a function $b : \N \to \R$, which is why we can write $b(n)$ or $b_n$.`,
          examFrequency: 'core',
          tags: ['functions', 'sequences', 'real-valued-sequence'],
        },
        {
          id: 'ch3-ex-3-2-2',
          number: 'Example 3.2.2',
          title: 'Sequence of Natural Numbers',
          kind: 'example',
          statement: String.raw`The function $b : \N \to \N$ defined by
$$b(n) := n^3, \qquad \text{for } n \in \N$$
is a **sequence of natural numbers**. In general, a sequence of natural numbers is a function from $\N$ to $\N$.`,
          intuition: String.raw`Later in the course, strictly increasing sequences $n : \N \to \N$ will be used to index **subsequences** via composition.`,
          examFrequency: 'medium',
          tags: ['functions', 'sequences', 'natural-numbers'],
        },
        {
          id: 'ch3-ex-3-2-3',
          number: 'Example 3.2.3',
          title: 'Matrix-Vector Map',
          kind: 'example',
          statement: String.raw`If $M$ is an $(n \times m)$ matrix with $n$ rows and $m$ columns, then $L : \R^m \to \R^n$ defined by
$$L(x) := Mx$$
is a function from $\R^m$ to $\R^n$.`,
          intuition: String.raw`Linear algebra maps are just functions between Euclidean spaces $\R^m$ and $\R^n$—later we measure closeness in both domain and codomain using norms.`,
          examFrequency: 'medium',
          tags: ['functions', 'linear-map', 'euclidean-space'],
        },
        {
          id: 'ch3-rem-3-2-vocab',
          number: '§3.2 Reference',
          title: 'Function Terminology: Image, Preimage, Injectivity, Surjectivity, Composition',
          kind: 'remark',
          statement: String.raw`For a function $f : X \to Y$ (with **domain** $X$ and **codomain** $Y$):

- **Image** of $A \subseteq X$: $f(A) := \{f(x) \mid x \in A\} \subseteq Y$. The image (or range) of $f$ is $f(X)$.
- **Preimage** of $B \subseteq Y$: $f^{-1}(B) := \{x \in X \mid f(x) \in B\} \subseteq X$.
- **Injective (one-to-one):**
$$\foralltext x_1, x_2 \in X, \quad \text{if } f(x_1) = f(x_2) \text{ then } x_1 = x_2.$$
- **Surjective (onto):**
$$\foralltext y \in Y, \quad \existstext x \in X, \quad f(x) = y.$$
- **Bijective:** $f$ is both injective and surjective.
- **Composition:** Given $f : X \to Y$ and $g : Y \to Z$, the composition $g \circ f : X \to Z$ is defined by $(g \circ f)(x) := g(f(x))$ for all $x \in X$.`,
          intuition: String.raw`Injectivity means no two distinct inputs collide at the same output—which is **precisely** what guarantees non-degeneracy when pulling back a metric via $d(x, z) := \dist_Y(f(x), f(z))$ in Exercise 3.7.1.`,
          examFrequency: 'high',
          tags: ['functions', 'injective', 'surjective', 'bijective', 'image', 'preimage', 'composition'],
        },
      ],
    },
    {
      id: 'ch3-sec-3-3',
      number: '3.3',
      title: 'Set-theoretic definition of functions',
      summary: [
        String.raw`In strict set theory, a function $f : X \to Y$ is a subset $F \subseteq X \times Y$ (its graph) such that every $x \in X$ appears as the first coordinate of **exactly one** pair $(x, y) \in F$.`,
        String.raw`The unique $y \in Y$ satisfying $(x, y) \in F$ is denoted $f(x)$.`,
      ],
      items: [
        {
          id: 'ch3-def-3-3-set-fn',
          number: '§3.3 Definition',
          title: 'Set-Theoretic Definition of a Function',
          kind: 'definition',
          statement: String.raw`Within set theory, a function $f : X \to Y$ between two sets $X$ and $Y$ is defined as a subset $F \subseteq X \times Y$ of the Cartesian product $X \times Y$ such that for every $x \in X$, there is **exactly one** $y \in Y$ with $(x, y) \in F$. We write this unique value $y$ as $f(x)$.`,
          intuition: String.raw`Think of $F$ as the graph $\{(x, f(x)) \mid x \in X\}$: the "exactly one $y$" rule is the formal version of the vertical line test (every input has an output, and never two different outputs).`,
          examFrequency: 'medium',
          tags: ['set-theory', 'functions', 'cartesian-product'],
        },
      ],
    },
    {
      id: 'ch3-sec-3-4',
      number: '3.4',
      title: 'Metric spaces',
      summary: [
        String.raw`A **distance** (Definition 3.4.1) on $X$ is a function $d : X \times X \to \R$ satisfying **5 axioms**: positivity, non-degeneracy, symmetry, triangle inequality, and reflexivity.`,
        String.raw`A **metric space** (Definition 3.4.2) is a pair $(X, \dist)$ consisting of a set $X$ and a distance $\dist$ on $X$.`,
        String.raw`An **open ball** (Definition 3.4.4) around $p \in X$ of radius $r > 0$ is $B(p, r) := \{q \in X \mid \dist(q, p) < r\}$.`,
        String.raw`Non-Euclidean examples—such as finite table metrics (Example 3.4.3), the discrete metric, and restriction/pullback/max metrics—show that metric spaces need no coordinates or vector operations.`,
      ],
      items: [
        {
          id: 'ch3-def-3-4-1',
          number: 'Definition 3.4.1',
          title: 'Distance (Metric) on a Set',
          kind: 'definition',
          statement: String.raw`Let $X$ be a set. A function $d : X \times X \to \R$ is called a **distance** on $X$ if:

1. **(Positivity)** For all $a, b \in X$, it holds that $d(a, b) \geq 0$.
2. **(Non-degeneracy)** For all $a, b \in X$, if $d(a, b) = 0$ then $a = b$.
3. **(Symmetry)** For all $a, b \in X$, $d(a, b) = d(b, a)$.
4. **(Triangle inequality)** For all $a, b, c \in X$,
$$d(a, c) \leq d(a, b) + d(b, c).$$
5. **(Reflexivity)** For all $a \in X$, $d(a, a) = 0$.

*Note:* Conditions (2) and (5) are often combined into the single equivalence: for all $a, b \in X$, $d(a, b) = 0 \iff a = b$.`,
          intuition: String.raw`Distances are never negative (1), distinct points have strictly positive separation (2), going from $a$ to $b$ costs the same as $b$ to $a$ (3), detours through $b$ never shorten the trip from $a$ to $c$ (4), and staying at $a$ has zero distance (5).`,
          examFrequency: 'core',
          tags: ['metric-space', 'distance', 'axioms', 'triangle-inequality'],
        },
        {
          id: 'ch3-def-3-4-2',
          number: 'Definition 3.4.2',
          title: 'Metric Space',
          kind: 'definition',
          statement: String.raw`A **metric space** $(X, \dist)$ is a pair consisting of a set $X$ and a distance function $\dist : X \times X \to \R$ on $X$.`,
          intuition: String.raw`The same underlying set $X$ can be turned into different metric spaces by equipping it with different distance functions (e.g., $\R^2$ with $\dist_{\|\cdot\|_1}$ vs. $\dist_{\|\cdot\|_2}$ vs. the discrete metric).`,
          examFrequency: 'core',
          tags: ['metric-space', 'definition'],
        },
        {
          id: 'ch3-ex-3-4-3',
          number: 'Example 3.4.3',
          title: 'Primary Colors Finite Metric Space',
          kind: 'example',
          statement: String.raw`Let $X := \{\mathsf{red}, \mathsf{yellow}, \mathsf{blue}\}$. Define $d : X \times X \to \R$ by the following table, where row $x$ and column $y$ give $d(x, y)$:

| $d(x, y)$ | $\mathsf{red}$ | $\mathsf{yellow}$ | $\mathsf{blue}$ |
| --- | :---: | :---: | :---: |
| $\mathsf{red}$ | $0$ | $1$ | $2$ |
| $\mathsf{yellow}$ | $1$ | $0$ | $3$ |
| $\mathsf{blue}$ | $2$ | $3$ | $0$ |

For instance, $d(\mathsf{yellow}, \mathsf{blue}) = 3$. Inspecting all cases verifies positivity, non-degeneracy, symmetry (the table is symmetric across the diagonal), the triangle inequality (e.g., $d(\mathsf{yellow}, \mathsf{blue}) = 3 \leq 1 + 2 = d(\mathsf{yellow}, \mathsf{red}) + d(\mathsf{red}, \mathsf{blue})$), and reflexivity (zeros on the diagonal). Hence $(X, d)$ is a metric space.`,
          intuition: String.raw`Metric spaces don't have to be subsets of $\R^d$! Any finite set with a symmetric non-negative table obeying the triangle inequality and zero-only-on-the-diagonal is a completely valid metric space.`,
          examFrequency: 'medium',
          tags: ['metric-space', 'finite-metric', 'example'],
        },
        {
          id: 'ch3-def-3-4-4',
          number: 'Definition 3.4.4',
          title: 'Open Ball',
          kind: 'definition',
          statement: String.raw`Let $(X, \dist)$ be a metric space. The **(open) ball** around a point $p \in X$ with radius $r > 0$ is denoted by $B(p, r)$ and is defined as the set
$$B(p, r) := \{q \in X \mid \dist(q, p) < r\}.$$`,
          intuition: String.raw`An open ball is the set of all points strictly closer than $r$ to the center $p$. Notice $p \in B(p, r)$ always holds because $\dist(p, p) = 0 < r$. On $(\R, \dR)$, $B(p, r)$ is the open interval $(p - r, p + r)$.`,
          examFrequency: 'core',
          tags: ['open-ball', 'metric-space', 'definition'],
        },
        {
          id: 'ch3-ex-3-4-5',
          number: 'Example 3.4.5',
          title: 'Open Ball in the Primary Colors Space',
          kind: 'example',
          statement: String.raw`In the metric space of Example 3.4.3, the open ball $B(\mathsf{yellow}, 3/2)$ is
$$B(\mathsf{yellow}, 3/2) = \{\mathsf{yellow}, \mathsf{red}\},$$
because $d(\mathsf{yellow}, \mathsf{yellow}) = 0 < 3/2$ and $d(\mathsf{yellow}, \mathsf{red}) = 1 < 3/2$, whereas $d(\mathsf{yellow}, \mathsf{blue}) = 3 \geq 3/2$.`,
          intuition: String.raw`In non-Euclidean spaces, an "open ball" doesn't look like a geometric sphere at all—just evaluate $\dist(q, p) < r$ literally for each $q \in X$.`,
          examFrequency: 'medium',
          tags: ['open-ball', 'finite-metric', 'example'],
        },
        {
          id: 'ch3-ex-3-4-standard',
          number: '§3.4 Standard Examples',
          title: 'Key Metric Spaces to Know by Heart',
          kind: 'example',
          statement: String.raw`Keep these standard metric spaces ready for proofs and counterexamples:

- **Standard real metric $(\R, \dR)$:** $\dR(x, y) := |x - y|$. Here $B(p, r) = (p - r, p + r)$.
- **Discrete metric on any set $X$:**
$$d_{\text{disc}}(x, y) := \begin{cases} 0, & \text{if } x = y, \\ 1, & \text{if } x \neq y. \end{cases}$$
Here $B(p, r) = \{p\}$ for $0 < r \leq 1$, and $B(p, r) = X$ for $r > 1$. (Exercise 3.7.3 scales $1$ to $3$ on $\Z$.)
- **Product metric on $X \times Y$:** Given metric spaces $(X, d_X)$ and $(Y, d_Y)$, both $d_{\max}((x_1, y_1), (x_2, y_2)) := \max(d_X(x_1, x_2), d_Y(y_1, y_2))$ and $d_1((x_1, y_1), (x_2, y_2)) := d_X(x_1, x_2) + d_Y(y_1, y_2)$ are distances on $X \times Y$.
- **Graph metric:** On the vertex set $V$ of a connected undirected graph with positive edge weights, $d(u, v) := \text{minimum total weight of a path from } u \text{ to } v$ defines a distance on $V$ (Example 3.4.3 is the shortest-path metric of a triangle with edge lengths $1, 2, 3$).`,
          intuition: String.raw`The discrete metric is the ultimate stress-test for general metric space claims because it has no "in-between" points; the graph metric makes the triangle inequality visually obvious ("a shortest path from $a$ to $c$ is at most the path from $a$ to $b$ followed by $b$ to $c$").`,
          examFrequency: 'high',
          tags: ['metric-space', 'discrete-metric', 'product-metric', 'graph-metric', 'dR'],
        },
        {
          id: 'ch3-tpl-3-4-distance',
          number: '§3.4 Proof Template',
          title: 'Proving vs. Disproving a Distance Function',
          kind: 'template',
          statement: String.raw`**To prove $d : X \times X \to \R$ is a distance on $X$:**
Verify all 5 axioms of Definition 3.4.1 in separate blocks, introducing fresh variables in each block:
1. *Positivity:* "Let $a, b \in X$. Show $d(a, b) \geq 0$."
2. *Non-degeneracy:* "Let $a, b \in X$. Assume $d(a, b) = 0$. Show $a = b$."
3. *Symmetry:* "Let $a, b \in X$. Show $d(a, b) = d(b, a)$."
4. *Triangle inequality:* "Let $a, b, c \in X$. Show $d(a, c) \leq d(a, b) + d(b, c)$."
5. *Reflexivity:* "Let $a \in X$. Show $d(a, a) = 0$."

**To disprove $d : X \times X \to \R$ is a distance on $X$:**
Identify **one** axiom that fails and give an **explicit concrete counterexample**:
- To violate non-degeneracy: choose explicit $a, b \in X$ with $a \neq b$ and compute $d(a, b) = 0$.
- To violate symmetry: choose explicit $a, b \in X$ and show $d(a, b) \neq d(b, a)$.
- To violate triangle inequality: choose explicit $a, b, c \in X$ and show $d(a, c) > d(a, b) + d(b, c)$.`,
          intuition: String.raw`Proving a metric is a 5-item checklist (universal statements $\to$ let arbitrary variables); disproving a metric is an existential hunt (pick one concrete counterexample and calculate!).`,
          examFrequency: 'core',
          tags: ['template', 'metric-space', 'counterexample', 'proof-strategy'],
        },
      ],
    },
    {
      id: 'ch3-sec-3-5',
      number: '3.5',
      title: 'Normed vector spaces',
      summary: [
        String.raw`A **vector space** (Definition 3.5.1) equips a set $V$ with addition and scalar multiplication (8 axioms), providing the linear structure needed for differentiation and convex combinations.`,
        String.raw`A **norm** (Definition 3.5.2) $\|\cdot\| : V \to \R$ satisfies **4 axioms**: positivity, non-degeneracy, absolute homogeneity $\|\lambda v\| = |\lambda|\|v\|$, and triangle inequality $\|v + w\| \leq \|v\| + \|w\|$.`,
        String.raw`Every normed vector space $(V, \|\cdot\|)$ becomes a metric space via the **induced distance** $d_{\|\cdot\|}(x, y) := \|x - y\|$ (Proposition 3.5.6).`,
        String.raw`Key norms on $\R^d$: Euclidean norm $\|\cdot\|_2$ (via Cauchy–Schwarz), $p$-norms $\|\cdot\|_p$ for $p \in [1, \infty)$ (including $\|\cdot\|_1$), and the maximum norm $\|\cdot\|_\infty$. For $d = 1$, all reduce to $|\cdot|$.`,
      ],
      items: [
        {
          id: 'ch3-def-3-5-1',
          number: 'Definition 3.5.1',
          title: 'Vector Space',
          kind: 'definition',
          statement: String.raw`Let $\mathbb{K}$ be a field (in this course, usually $\R$). A **vector space** $(V, \cdot, +, 0)$ over $\mathbb{K}$ is a set $V$ together with scalar multiplication $\cdot : \mathbb{K} \times V \to V$, addition $+ : V \times V \to V$, and a zero element $0 \in V$ satisfying:

1. **(Commutativity of addition)** $\foralltext v, w \in V,\; v + w = w + v$.
2. **(Associativity of addition)** $\foralltext u, v, w \in V,\; u + (v + w) = (u + v) + w$.
3. **(Additive identity)** $\foralltext v \in V,\; v + 0 = 0 + v = v$.
4. **(Additive inverse)** Every $v \in V$ has an opposite $(-v) \in V$ such that $v + (-v) = 0$.
5. **(Scalar identity)** $\foralltext v \in V,\; 1 \cdot v = v$.
6. **(Associativity of scalar multiplication)** $\foralltext \lambda, \mu \in \mathbb{K},\; \foralltext v \in V,\; \lambda \cdot (\mu \cdot v) = (\lambda \mu) \cdot v$.
7. **(Distributivity over vector addition)** $\foralltext v, w \in V,\; \foralltext \lambda \in \mathbb{K},\; \lambda \cdot (v + w) = \lambda \cdot v + \lambda \cdot w$.
8. **(Distributivity over scalar addition)** $\foralltext \lambda, \mu \in \mathbb{K},\; \foralltext v \in V,\; (\lambda + \mu) \cdot v = \lambda v + \mu v$.`,
          intuition: String.raw`You do not need to memorize the numbering of these 8 linear algebra axioms, but you use them silently whenever you rewrite $z = (\lambda + (1-\lambda))z = \lambda z + (1-\lambda)z$ or $u - w = (u - v) + (v - w)$.`,
          examFrequency: 'medium',
          tags: ['vector-space', 'linear-algebra', 'axioms'],
        },
        {
          id: 'ch3-def-3-5-2',
          number: 'Definition 3.5.2',
          title: 'Norm and Normed Vector Space',
          kind: 'definition',
          statement: String.raw`Let $V$ be a vector space (over $\R$). A function $\|\cdot\| : V \to \R$ is called a **norm** on $V$ if:

1. **(Positivity)** For all $v \in V$, it holds that $\|v\| \geq 0$.
2. **(Non-degeneracy)** For all $v \in V$, if $\|v\| = 0$ then $v = 0$.
3. **(Absolute homogeneity)** For all $\lambda \in \R$ and all $v \in V$, it holds that
$$\|\lambda v\| = |\lambda|\|v\|.$$
4. **(Triangle inequality)** For all $v, w \in V$, it holds that
$$\|v + w\| \leq \|v\| + \|w\|.$$

The pair $(V, \|\cdot\|)$ is called a **normed vector space**.`,
          intuition: String.raw`A norm measures the *length* of a vector. Notice there is no separate "$\|0\| = 0$" axiom because it follows automatically from absolute homogeneity: $\|0\| = \|0 \cdot v\| = |0|\|v\| = 0$.`,
          examFrequency: 'core',
          tags: ['norm', 'normed-vector-space', 'axioms'],
        },
        {
          id: 'ch3-ex-3-5-3',
          number: 'Example 3.5.3',
          title: 'Euclidean Norm on $\\R^d$ and Cauchy–Schwarz',
          kind: 'example',
          statement: String.raw`On $\R^d$, the **Euclidean norm** $\|\cdot\|_2 : \R^d \to \R$ is defined for $x = (x_1, \dots, x_d) \in \R^d$ by
$$\|x\|_2 := \sqrt{\sum_{i=1}^d x_i^2} = \sqrt{x_1^2 + x_2^2 + \cdots + x_d^2}.$$
It comes from the standard inner product $(x, y) := \sum_{i=1}^d x_i y_i$, since $\|x\|_2^2 = (x, x)$.

By the **Cauchy–Schwarz inequality** from linear algebra, $|(a, b)| \leq \|a\|_2 \|b\|_2$ for all $a, b \in \R^d$, which yields the triangle inequality for $\|\cdot\|_2$.`,
          intuition: String.raw`Square $\|a + b\|_2$ to expand it via the inner product, bound $(a, b)$ using Cauchy–Schwarz, and take square roots—a classic trick you should be able to reproduce effortlessly.`,
          proofOutline: String.raw`**Positivity:** Let $x \in \R^d$. Since $\sum_{i=1}^d x_i^2 \geq 0$ and the square root of a non-negative real number is non-negative, $\|x\|_2 = \sqrt{\sum_{i=1}^d x_i^2} \geq 0$.

**Triangle inequality:** Let $a, b \in \R^d$. Using $\|x\|_2^2 = (x, x)$ and the Cauchy–Schwarz inequality $(a, b) \leq \|a\|_2 \|b\|_2$:
$$\begin{aligned}
\|a + b\|_2^2 &= (a + b, a + b) \\
&= \|a\|_2^2 + 2(a, b) + \|b\|_2^2 \\
&\leq \|a\|_2^2 + 2\|a\|_2 \|b\|_2 + \|b\|_2^2 \\
&= (\|a\|_2 + \|b\|_2)^2.
\end{aligned}$$
Since both $\|a + b\|_2 \geq 0$ and $\|a\|_2 + \|b\|_2 \geq 0$, taking square roots gives $\|a + b\|_2 \leq \|a\|_2 + \|b\|_2$.`,
          examFrequency: 'high',
          tags: ['euclidean-norm', 'cauchy-schwarz', 'inner-product', 'R^d'],
        },
        {
          id: 'ch3-ex-3-5-4',
          number: 'Example 3.5.4',
          title: 'Absolute Value Norm on $\\R$ ($d = 1$)',
          kind: 'example',
          statement: String.raw`Specializing Example 3.5.3 to $d = 1$ gives the vector space $\R$ with norm
$$\|x\|_2 = \sqrt{x^2} = \begin{cases} x, & \text{if } x \geq 0, \\ -x, & \text{if } x < 0, \end{cases}$$
which is the **absolute value** $|\cdot| : \R \to \R$.`,
          intuition: String.raw`On $\R$, the absolute value $|x|$ is a norm, so everything proved for normed vector spaces (including the triangle inequality and reverse triangle inequality $||x| - |y|| \leq |x - y|$) holds immediately for $|\cdot|$.`,
          examFrequency: 'core',
          tags: ['absolute-value', 'norm', 'real-numbers'],
        },
        {
          id: 'ch3-ex-3-5-5',
          number: 'Example 3.5.5',
          title: 'The $p$-Norms and Maximum Norm on $\\R^d$',
          kind: 'example',
          statement: String.raw`For $p \in [1, \infty)$, the **$p$-norm** on $\R^d$ is defined as $\|\cdot\|_p : \R^d \to \R$,
$$\|x\|_p := \left(\sum_{i=1}^d |x_i|^p\right)^{1/p}.$$
Important special cases on $\R^d$:
- **$\ell_1$-norm (Manhattan / taxicab norm, $p = 1$):** $\|x\|_1 = \sum_{i=1}^d |x_i|$.
- **$\ell_2$-norm (Euclidean norm, $p = 2$):** $\|x\|_2 = \sqrt{\sum_{i=1}^d x_i^2}$.
- **$\ell_\infty$-norm (maximum / supremum norm, $p \to \infty$):** $\|x\|_\infty := \max_{1 \leq i \leq d} |x_i|$.

*(Note from lecture notes: positivity, non-degeneracy, and absolute homogeneity are straightforward for $\|\cdot\|_p$, while proving the triangle inequality for general $p \in (1, \infty)$—known as **Minkowski's inequality**—requires tools beyond Chapter 3. For $p = 1$ and $p = \infty$, the triangle inequality follows directly from the real triangle inequality $|a + b| \leq |a| + |b|$.)*`,
          intuition: String.raw`In $\R^2$, remember the nested open unit balls: $B_{\|\cdot\|_1}(0, 1)$ (diamond) $\subset B_{\|\cdot\|_2}(0, 1)$ (disk) $\subset B_{\|\cdot\|_\infty}(0, 1)$ (square), corresponding to the point-wise inequalities $\|x\|_\infty \leq \|x\|_2 \leq \|x\|_1 \leq \sqrt{d}\|x\|_2 \leq d\|x\|_\infty$.`,
          examFrequency: 'high',
          tags: ['p-norm', 'l1-norm', 'l2-norm', 'linfty-norm', 'minkowski', 'unit-ball'],
        },
        {
          id: 'ch3-prop-3-5-6',
          number: 'Proposition 3.5.6',
          title: 'Metric Induced by a Norm',
          kind: 'proposition',
          statement: String.raw`Let $(V, \|\cdot\|)$ be a normed vector space. Define the function $d_{\|\cdot\|} : V \times V \to \R$ by
$$d_{\|\cdot\|}(x, y) := \|x - y\|.$$
Then $d_{\|\cdot\|}$ is a **distance** on $V$.`,
          intuition: String.raw`Every normed vector space is automatically a metric space by defining the distance between $x$ and $y$ as the length of their difference vector $x - y$. Notice how symmetry and reflexivity both rely on absolute homogeneity of $\|\cdot\|$.`,
          proofOutline: String.raw`We verify all 5 axioms of Definition 3.4.1 for $d_{\|\cdot\|}$:

1. **Positivity:** Let $v, w \in V$. Then $d_{\|\cdot\|}(v, w) = \|v - w\| \geq 0$ by positivity of the norm.
2. **Non-degeneracy:** Let $v, w \in V$ and assume $d_{\|\cdot\|}(v, w) = 0$. Then $\|v - w\| = 0$, so by non-degeneracy of the norm $v - w = 0$, hence $v = w$.
3. **Symmetry:** Let $v, w \in V$. By absolute homogeneity of the norm,
$$\begin{aligned}
d_{\|\cdot\|}(v, w) &= \|v - w\| = \|(-1) \cdot (w - v)\| \\
&= |-1|\|w - v\| = \|w - v\| = d_{\|\cdot\|}(w, v).
\end{aligned}$$
4. **Triangle inequality:** Let $u, v, w \in V$. By the triangle inequality of the norm,
$$\begin{aligned}
d_{\|\cdot\|}(u, w) &= \|u - w\| = \|(u - v) + (v - w)\| \\
&\leq \|u - v\| + \|v - w\| = d_{\|\cdot\|}(u, v) + d_{\|\cdot\|}(v, w).
\end{aligned}$$
5. **Reflexivity:** Let $u \in V$. By absolute homogeneity of the norm,
$$d_{\|\cdot\|}(u, u) = \|u - u\| = \|0 \cdot u\| = |0|\|u\| = 0 \cdot \|u\| = 0.$$`,
          examFrequency: 'core',
          tags: ['induced-metric', 'normed-vector-space', 'proposition', 'proof'],
        },
        {
          id: 'ch3-rem-3-5-7',
          number: 'Remark 3.5.7',
          title: 'Notation for Euclidean Distance on $\\R^d$ and $\\R$',
          kind: 'remark',
          statement: String.raw`We usually write $\dist_{\R^d}$ instead of $\dist_{\|\cdot\|_2}$ for the standard (Euclidean) distance on $\R^d$. Specifically:
- For $d \geq 2$:
$$\dist_{\R^d}(v, w) = \|v - w\|_2 = \sqrt{\sum_{i=1}^d (v_i - w_i)^2}.$$
- For $d = 1$:
$$\dR(v, w) = |v - w|.$$
When there is no risk of confusion, the subscript is often omitted. Likewise, although $(V, \|\cdot\|)$ and $(V, d_{\|\cdot\|})$ are formally different objects, we freely treat a normed vector space as a metric space via its induced distance.`,
          intuition: String.raw`Whenever an exam question mentions $\R$ or $\R^d$ without specifying another distance, it means $\dR(v, w) = |v - w|$ or $\dist_{\R^d}(v, w) = \|v - w\|_2$.`,
          examFrequency: 'high',
          tags: ['notation', 'euclidean-distance', 'dR'],
        },
        {
          id: 'ch3-tpl-3-5-norm',
          number: '§3.5 Proof Template',
          title: 'Proving vs. Disproving a Candidate Norm',
          kind: 'template',
          statement: String.raw`**To prove $\|\cdot\| : V \to \R$ is a norm (Definition 3.5.2):**
1. *Positivity:* Let $v \in V$. Show $\|v\| \geq 0$.
2. *Non-degeneracy:* Let $v \in V$. Assume $\|v\| = 0$. Show $v = 0$ (e.g., show every coordinate $v_i = 0$).
3. *Absolute homogeneity:* Let $\lambda \in \R$ and $v \in V$. Compute $\|\lambda v\|$ and show it equals $|\lambda|\|v\|$ (remember $\sqrt{\lambda^2} = |\lambda|$, NOT $\lambda$!).
4. *Triangle inequality:* Let $v, w \in V$. Show $\|v + w\| \leq \|v\| + \|w\|$ (use $|a + b| \leq |a| + |b|$ coordinatewise for $\ell_1$/$\ell_\infty$-type norms, or Cauchy–Schwarz for inner-product norms).

**Common failure modes to check first when asked "Is $\|\cdot\|$ a norm?":**
- Does $\|v\| = 0$ allow a non-zero vector (e.g., $|v_1|$ on $\R^2$ fails non-degeneracy at $v = (0, 1)$)?
- Does scaling fail homogeneity (e.g., $v_1^2 + v_2^2$ scales by $\lambda^2$, failing at $\lambda = 2, v = (1, 0)$)?
- Does a $p < 1$ expression fail the triangle inequality (e.g., $(\sqrt{|x_1|} + \sqrt{|x_2|})^2$ fails at $v = (1, 0), w = (0, 1)$)?`,
          intuition: String.raw`Checking homogeneity with $\lambda = 2$ and $\lambda = -1$, non-degeneracy on basis vectors, and triangle inequality on $e_1 = (1, 0)$ and $e_2 = (0, 1)$ catches almost every fake norm in seconds.`,
          examFrequency: 'high',
          tags: ['template', 'norm', 'counterexample', 'proof-strategy'],
        },
      ],
    },
    {
      id: 'ch3-sec-3-6',
      number: '3.6',
      title: 'The reverse triangle inequality',
      summary: [
        String.raw`**Lemma 3.6.1 (Normed space version):** For all $v, w \in V$ in a normed vector space $(V, \|\cdot\|)$, $|\|v\| - \|w\|| \leq \|v - w\|$.`,
        String.raw`**Metric space version:** For all $x, y, z \in X$ in any metric space $(X, \dist)$, $|\dist(x, z) - \dist(y, z)| \leq \dist(x, y)$.`,
        String.raw`Both versions are proved by the exact same **two-direction trick**: apply the triangle inequality once to bound $A - B \leq C$, swap the roles to bound $B - A \leq C$, and combine into $|A - B| \leq C$.`,
        String.raw`Essential downstream tool: proves that convergent sequences are bounded and that if $a_n \to L$ then $\|a_n\| \to \|L\|$ (and $\dist(a_n, z) \to \dist(L, z)$).`,
      ],
      items: [
        {
          id: 'ch3-lem-3-6-1',
          number: 'Lemma 3.6.1',
          title: 'Reverse Triangle Inequality (Normed Vector Spaces)',
          kind: 'lemma',
          statement: String.raw`Let $(V, \|\cdot\|)$ be a normed vector space. Then for all $v, w \in V$,
$$\big| \|v\| - \|w\| \big| \leq \|v - w\|.$$`,
          intuition: String.raw`The difference between the lengths of two vectors is at most the distance between their tips. In $\R$ (Example 3.5.4), this becomes the everyday inequality $||x| - |y|| \leq |x - y|$.`,
          proofOutline: String.raw`Let $v, w \in V$. Define $a := v - w$ and $b := w$. By the triangle inequality of the norm,
$$\|a + b\| \leq \|a\| + \|b\|,$$
which gives
$$\|v\| = \|(v - w) + w\| \leq \|v - w\| + \|w\|,$$
and subtracting $\|w\|$ from both sides yields
$$\|v\| - \|w\| \leq \|v - w\|.$$
Interchanging the roles of $v$ and $w$ (applying the same argument with $a' := w - v$ and $b' := v$) and using absolute homogeneity $\|w - v\| = \|(-1)(v - w)\| = |-1|\|v - w\| = \|v - w\|$ yields
$$\|w\| - \|v\| \leq \|w - v\| = \|v - w\|.$$
Since both $\|v\| - \|w\| \leq \|v - w\|$ and $-(\|v\| - \|w\|) = \|w\| - \|v\| \leq \|v - w\|$, we conclude that
$$\big| \|v\| - \|w\| \big| \leq \|v - w\|.$$`,
          examFrequency: 'core',
          tags: ['reverse-triangle-inequality', 'normed-vector-space', 'lemma', 'proof'],
        },
        {
          id: 'ch3-cor-3-6-metric',
          number: '§3.6 Metric Version',
          title: 'Reverse Triangle Inequality (Metric Spaces)',
          kind: 'corollary',
          statement: String.raw`Let $(X, \dist)$ be a metric space. Then for all $x, y, z \in X$,
$$\big| \dist(x, z) - \dist(y, z) \big| \leq \dist(x, y).$$`,
          intuition: String.raw`Fix a reference point $z$. Moving from $x$ to $y$ changes your distance to $z$ by at most $\dist(x, y)$. Notice that setting $z = 0$ in a normed space $(V, d_{\|\cdot\|})$ recovers Lemma 3.6.1.`,
          proofOutline: String.raw`Let $x, y, z \in X$. By the triangle inequality of $\dist$,
$$\dist(x, z) \leq \dist(x, y) + \dist(y, z),$$
so subtracting $\dist(y, z)$ gives
$$\dist(x, z) - \dist(y, z) \leq \dist(x, y).$$
Swapping $x$ and $y$ and applying the triangle inequality again gives
$$\dist(y, z) \leq \dist(y, x) + \dist(x, z).$$
By symmetry of $\dist$, $\dist(y, x) = \dist(x, y)$, so subtracting $\dist(x, z)$ gives
$$\dist(y, z) - \dist(x, z) \leq \dist(y, x) = \dist(x, y).$$
Combining both inequalities, we conclude that
$$\big| \dist(x, z) - \dist(y, z) \big| \leq \dist(x, y).$$`,
          examFrequency: 'high',
          tags: ['reverse-triangle-inequality', 'metric-space', 'corollary', 'proof'],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch3-ex-3-7-1',
      title: 'Pullback Distance via an Injective Function',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.1 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Let $(Y, \dist_Y)$ be a metric space, let $X$ be a set, and let $f : X \to Y$ be injective. Define $d : X \times X \to \R$ by
$$d(x, z) := \dist_Y(f(x), f(z)), \qquad \text{for all } x, z \in X.$$
Show that the function $d$ is a distance on $X$.`,
      hint: String.raw`Check all 5 axioms of Definition 3.4.1 one by one using the corresponding axioms of $\dist_Y$. Watch closely where the hypothesis that $f$ is **injective** is needed: it is essential for **non-degeneracy**!`,
      skeleton: String.raw`- **Goal:** Show $d$ satisfies all 5 properties of Definition 3.4.1.
- **1. Positivity:** Let $a, b \in X$. Apply positivity of $\dist_Y$ to $f(a), f(b) \in Y$.
- **2. Non-degeneracy:** Let $a, b \in X$ and assume $d(a, b) = 0$. Use non-degeneracy of $\dist_Y$ to get $f(a) = f(b)$, then invoke injectivity of $f$ to conclude $a = b$.
- **3. Symmetry:** Let $a, b \in X$. Use symmetry of $\dist_Y$ on $f(a), f(b)$.
- **4. Triangle inequality:** Let $a, b, c \in X$. Apply the triangle inequality of $\dist_Y$ to $f(a), f(b), f(c) \in Y$.
- **5. Reflexivity:** Let $a \in X$. Apply reflexivity of $\dist_Y$ to $f(a) \in Y$.`,
      solution: String.raw`To show that $d : X \times X \to \R$ is a distance on $X$, we verify the five properties in Definition 3.4.1.

1. **Positivity.** We need to show that for all $a, b \in X$, $d(a, b) \geq 0$.
   Let $a, b \in X$. Since $f(a), f(b) \in Y$ and $\dist_Y$ is a distance on $Y$, by positivity of $\dist_Y$ we have
   $$d(a, b) = \dist_Y(f(a), f(b)) \geq 0.$$

2. **Non-degeneracy.** We need to show that for all $a, b \in X$, if $d(a, b) = 0$ then $a = b$.
   Let $a, b \in X$ and assume that $d(a, b) = 0$. By definition of $d$,
   $$\dist_Y(f(a), f(b)) = 0.$$
   By non-degeneracy of $\dist_Y$, it follows that $f(a) = f(b)$. Since $f : X \to Y$ is injective, we conclude that $a = b$.

3. **Symmetry.** We need to show that for all $a, b \in X$, $d(a, b) = d(b, a)$.
   Let $a, b \in X$. By symmetry of $\dist_Y$,
   $$d(a, b) = \dist_Y(f(a), f(b)) = \dist_Y(f(b), f(a)) = d(b, a).$$

4. **Triangle inequality.** We need to show that for all $a, b, c \in X$, $d(a, c) \leq d(a, b) + d(b, c)$.
   Let $a, b, c \in X$. Since $f(a), f(b), f(c) \in Y$, by the triangle inequality of $\dist_Y$ we obtain
   $$\begin{aligned}
   d(a, c) &= \dist_Y(f(a), f(c)) \\
   &\leq \dist_Y(f(a), f(b)) + \dist_Y(f(b), f(c)) \\
   &= d(a, b) + d(b, c).
   \end{aligned}$$

5. **Reflexivity.** We need to show that for all $a \in X$, $d(a, a) = 0$.
   Let $a \in X$. By reflexivity of $\dist_Y$,
   $$d(a, a) = \dist_Y(f(a), f(a)) = 0.$$

Since all five properties hold, we conclude that $d$ is a distance on $X$.`,
      theoremsUsed: ['Definition 3.4.1 (Distance)', 'Definition 3.4.2 (Metric space)', '§3.2 Reference (Injectivity)'],
      commonMistakes: [
        String.raw`Forgetting to explicitly cite injectivity of $f$ in the step $f(a) = f(b) \implies a = b$.`,
        String.raw`Omitting reflexivity (property 5) after proving non-degeneracy.`,
        String.raw`Not introducing the variables $a, b, c \in X$ inside each property.`,
      ],
    },
    {
      id: 'ch3-ex-3-7-2',
      title: 'Restriction of a Distance to a Subset',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.2 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Let $(X, \dist)$ be a metric space and let $A \subset X$ be a subset. Define the function $\dist|_A : A \times A \to \R$ by
$$\dist|_A(x, y) := \dist(x, y), \qquad \text{for all } x, y \in A.$$
Then $\dist|_A$ is called the **restriction** of $\dist$ to $A$. Show that $\dist|_A$ is a distance on $A$.`,
      hint: String.raw`Every element of $A$ is also an element of $X$, so each of the 5 axioms of Definition 3.4.1 for $\dist|_A$ is inherited directly from $\dist$. (Bonus insight: this is also a special case of Exercise 3.7.1 with the injective inclusion map $\iota : A \to X$, $\iota(a) = a$.)`,
      skeleton: String.raw`- **Goal:** Show $\dist|_A$ satisfies all 5 axioms of Definition 3.4.1 on $A$.
- **1. Positivity:** Let $a, b \in A$. Note $a, b \in X$, apply positivity of $\dist$.
- **2. Non-degeneracy:** Let $a, b \in A$ with $\dist|_A(a, b) = 0$. Then $\dist(a, b) = 0$; use non-degeneracy of $\dist$.
- **3. Symmetry:** Let $a, b \in A$. Use symmetry of $\dist$.
- **4. Triangle inequality:** Let $a, b, c \in A$. Note $a, b, c \in X$ and use triangle inequality of $\dist$.
- **5. Reflexivity:** Let $a \in A$. Note $a \in X$ and use reflexivity of $\dist$.`,
      solution: String.raw`We verify all five axioms of a distance (Definition 3.4.1) for $\dist|_A : A \times A \to \R$.

1. **Positivity.** Let $a, b \in A$. Since $A \subset X$, we have $a, b \in X$. By positivity of $\dist$,
   $$\dist|_A(a, b) = \dist(a, b) \geq 0.$$

2. **Non-degeneracy.** Let $a, b \in A$ and assume $\dist|_A(a, b) = 0$. Since $a, b \in X$, this means $\dist(a, b) = 0$. By non-degeneracy of $\dist$, we conclude that $a = b$.

3. **Symmetry.** Let $a, b \in A$. Since $a, b \in X$, by symmetry of $\dist$,
   $$\dist|_A(a, b) = \dist(a, b) = \dist(b, a) = \dist|_A(b, a).$$

4. **Triangle inequality.** Let $a, b, c \in A$. Since $A \subset X$, we have $a, b, c \in X$. By the triangle inequality of $\dist$,
   $$\dist|_A(a, c) = \dist(a, c) \leq \dist(a, b) + \dist(b, c) = \dist|_A(a, b) + \dist|_A(b, c).$$

5. **Reflexivity.** Let $a \in A$. Since $a \in X$, by reflexivity of $\dist$,
   $$\dist|_A(a, a) = \dist(a, a) = 0.$$

Therefore, $\dist|_A$ is a distance on $A$.

*(Alternative 2-line proof using Exercise 3.7.1: The inclusion map $\iota : A \to X$ defined by $\iota(a) := a$ is injective, and $\dist|_A(x, y) = \dist(\iota(x), \iota(y))$, so $\dist|_A$ is a distance on $A$ by Exercise 3.7.1.)*`,
      theoremsUsed: ['Definition 3.4.1 (Distance)', 'Exercise 3.7.1 (Pullback distance, alternative proof)'],
      commonMistakes: [
        String.raw`Writing "clearly inherited from $\dist$" without explicitly stating $a, b, c \in A \implies a, b, c \in X$ and verifying all 5 axioms.`,
        String.raw`Forgetting to distinguish the function names $\dist|_A$ and $\dist$ in the chain of equalities.`,
      ],
    },
    {
      id: 'ch3-ex-3-7-3',
      title: 'Scaled Discrete Distance on $\\Z$',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.3 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Consider the function $d : \Z \times \Z \to \R$ defined by
$$d(a, b) = \begin{cases} 0, & \text{if } a = b, \\ 3, & \text{if } a \neq b. \end{cases}$$
Show that $d$ is a distance function on $\Z$.`,
      hint: String.raw`Because $d$ is defined piecewise, use clean **case distinctions** ($a = b$ vs. $a \neq b$). For the triangle inequality $d(a, c) \leq d(a, b) + d(b, c)$, split on whether $a = c$ or $a \neq c$: if $a \neq c$, then $b$ cannot equal both $a$ and $c$ simultaneously!`,
      skeleton: String.raw`- **1. Positivity:** Let $a, b \in \Z$. Case $a = b$: $d(a, b) = 0 \geq 0$. Case $a \neq b$: $d(a, b) = 3 \geq 0$.
- **2. Non-degeneracy:** Let $a, b \in \Z$, assume $d(a, b) = 0$. Suppose for contradiction $a \neq b$; then $d(a, b) = 3 \neq 0$, contradiction. Hence $a = b$.
- **3. Symmetry:** Let $a, b \in \Z$. Split into $a = b$ (so $b = a$) and $a \neq b$ (so $b \neq a$).
- **4. Triangle inequality:** Let $a, b, c \in \Z$.
  - Case 1 ($a = c$): $d(a, c) = 0 \leq d(a, b) + d(b, c)$ by positivity.
  - Case 2 ($a \neq c$): Show at least one of $a \neq b$ or $b \neq c$ must hold, so $d(a, b) + d(b, c) \geq 3 = d(a, c)$.
- **5. Reflexivity:** Let $a \in \Z$. Since $a = a$, $d(a, a) = 0$.`,
      solution: String.raw`We verify all five axioms of Definition 3.4.1 for $d : \Z \times \Z \to \R$.

1. **Positivity.** Let $a, b \in \Z$. We distinguish two cases:
   - If $a = b$, then $d(a, b) = 0 \geq 0$.
   - If $a \neq b$, then $d(a, b) = 3 \geq 0$.
   In both cases, $d(a, b) \geq 0$.

2. **Non-degeneracy.** Let $a, b \in \Z$ and assume $d(a, b) = 0$. We show $a = b$ by contradiction: suppose $a \neq b$. Then by definition of $d$, $d(a, b) = 3$, contradicting $d(a, b) = 0$. Therefore, $a = b$.

3. **Symmetry.** Let $a, b \in \Z$. We distinguish two cases:
   - If $a = b$, then $b = a$, so $d(a, b) = 0 = d(b, a)$.
   - If $a \neq b$, then $b \neq a$, so $d(a, b) = 3 = d(b, a)$.
   In both cases, $d(a, b) = d(b, a)$.

4. **Triangle inequality.** Let $a, b, c \in \Z$. We need to show that $d(a, c) \leq d(a, b) + d(b, c)$. We distinguish two cases:
   - **Case 1: $a = c$.** Then $d(a, c) = 0$. By positivity (proved in step 1), $d(a, b) \geq 0$ and $d(b, c) \geq 0$, so
     $$d(a, c) = 0 \leq d(a, b) + d(b, c).$$
   - **Case 2: $a \neq c$.** Then $d(a, c) = 3$. We claim that either $a \neq b$ or $b \neq c$ (for if $a = b$ and $b = c$, then $a = c$, contradicting $a \neq c$).
     - If $a \neq b$, then $d(a, b) = 3$, and by positivity $d(b, c) \geq 0$, hence
       $$d(a, c) = 3 \leq 3 + d(b, c) = d(a, b) + d(b, c).$$
     - If $b \neq c$, then $d(b, c) = 3$, and by positivity $d(a, b) \geq 0$, hence
       $$d(a, c) = 3 \leq d(a, b) + 3 = d(a, b) + d(b, c).$$
   In all cases, $d(a, c) \leq d(a, b) + d(b, c)$.

5. **Reflexivity.** Let $a \in \Z$. Since $a = a$, by definition of $d$ we have $d(a, a) = 0$.

We conclude that $d$ is a distance function on $\Z$.`,
      theoremsUsed: ['Definition 3.4.1 (Distance)', 'Proof by cases', 'Proof by contradiction'],
      commonMistakes: [
        String.raw`Listing messy, incomplete case splits for the triangle inequality (e.g., forgetting the case $a \neq c$ with $b = a$ or $b = c$).`,
        String.raw`Treating $d(a, b) = 0 \implies a = b$ as "obvious from the formula" without explicitly ruling out the $a \neq b$ branch.`,
      ],
    },
    {
      id: 'ch3-ex-3-7-4',
      title: 'Square-Root of a Distance',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.4 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Let $(X, \dist)$ be a metric space. Define $d : X \times X \to \R$ by
$$d(x, y) = \sqrt{\dist(x, y)}.$$
Show that $d$ is a distance on $X$.`,
      hint: String.raw`First note why $d(x, y)$ is well-defined ($\dist(x, y) \geq 0$). For the triangle inequality $\sqrt{\dist(a, c)} \leq \sqrt{\dist(a, b)} + \sqrt{\dist(b, c)}$, compare **squares** of both sides (justifying that both sides are $\geq 0$) and add the non-negative cross term $2\sqrt{\dist(a, b)}\sqrt{\dist(b, c)} \geq 0$.`,
      skeleton: String.raw`- **Well-definedness & 1. Positivity:** Let $a, b \in X$. By positivity of $\dist$, $\dist(a, b) \geq 0$, so $\sqrt{\dist(a, b)}$ is well-defined and $\geq 0$.
- **2. Non-degeneracy:** Let $a, b \in X$, assume $d(a, b) = 0$. Square both sides to get $\dist(a, b) = 0$, then use non-degeneracy of $\dist$.
- **3. Symmetry:** Let $a, b \in X$. Use $\dist(a, b) = \dist(b, a)$.
- **4. Triangle inequality:** Let $a, b, c \in X$. Start from $\dist(a, c) \leq \dist(a, b) + \dist(b, c)$, add $2\sqrt{\dist(a, b)\dist(b, c)} \geq 0$ to obtain $(\sqrt{\dist(a, c)})^2 \leq (\sqrt{\dist(a, b)} + \sqrt{\dist(b, c)})^2$, and take square roots (citing non-negativity of both sides).
- **5. Reflexivity:** Let $a \in X$. Compute $d(a, a) = \sqrt{\dist(a, a)} = \sqrt{0} = 0$.`,
      solution: String.raw`We verify all five properties of a distance (Definition 3.4.1) for $d : X \times X \to \R$.

1. **Positivity.** We need to show that for all $a, b \in X$, $d(a, b) \geq 0$.
   Let $a, b \in X$. By positivity of $\dist$, it holds that $\dist(a, b) \geq 0$. Therefore $\sqrt{\dist(a, b)}$ is well-defined and non-negative, i.e.,
   $$d(a, b) = \sqrt{\dist(a, b)} \geq 0.$$

2. **Non-degeneracy.** We need to show that for all $a, b \in X$, if $d(a, b) = 0$ then $a = b$.
   Let $a, b \in X$ and assume that $d(a, b) = 0$. By definition of $d$, $\sqrt{\dist(a, b)} = 0$. Squaring both sides gives $\dist(a, b) = 0$. By non-degeneracy of $\dist$, we conclude that $a = b$.

3. **Symmetry.** We need to show that for all $a, b \in X$, $d(a, b) = d(b, a)$.
   Let $a, b \in X$. By symmetry of $\dist$, we have $\dist(a, b) = \dist(b, a)$, and therefore
   $$d(a, b) = \sqrt{\dist(a, b)} = \sqrt{\dist(b, a)} = d(b, a).$$

4. **Triangle inequality.** We need to show that for all $a, b, c \in X$,
   $$d(a, c) \leq d(a, b) + d(b, c).$$
   Let $a, b, c \in X$. By positivity of $d$ (step 1), we have $\sqrt{\dist(a, b)} \geq 0$ and $\sqrt{\dist(b, c)} \geq 0$, so
   $$2\sqrt{\dist(a, b)}\sqrt{\dist(b, c)} \geq 0.$$
   Using the triangle inequality for $\dist$, we obtain
   $$\begin{aligned}
   \big(d(a, c)\big)^2 &= \dist(a, c) \\
   &\leq \dist(a, b) + \dist(b, c) \\
   &\leq \dist(a, b) + 2\sqrt{\dist(a, b)}\sqrt{\dist(b, c)} + \dist(b, c) \\
   &= \Big(\sqrt{\dist(a, b)} + \sqrt{\dist(b, c)}\Big)^2 \\
   &= \big(d(a, b) + d(b, c)\big)^2.
   \end{aligned}$$
   Since both $d(a, c) \geq 0$ and $d(a, b) + d(b, c) \geq 0$, and the square root function is increasing on $[0, \infty)$, taking square roots of both sides yields
   $$d(a, c) \leq d(a, b) + d(b, c).$$

5. **Reflexivity.** We need to show that for all $a \in X$, $d(a, a) = 0$.
   Let $a \in X$. By reflexivity of $\dist$, $\dist(a, a) = 0$, so
   $$d(a, a) = \sqrt{\dist(a, a)} = \sqrt{0} = 0.$$

We conclude that $d$ is a distance on $X$.`,
      theoremsUsed: ['Definition 3.4.1 (Distance)', 'Monotonicity of square root on $[0, \\infty)$'],
      commonMistakes: [
        String.raw`Taking square roots of $A^2 \leq B^2$ to deduce $A \leq B$ without explicitly stating that $A \geq 0$ and $B \geq 0$.`,
        String.raw`Writing $\sqrt{u + v} \leq \sqrt{u} + \sqrt{v}$ without proving it.`,
        String.raw`Writing "by positivity of $d$, $\dist(a, b) \geq 0$" (circular!) instead of using positivity of $\dist$.`,
      ],
    },
    {
      id: 'ch3-ex-3-7-5',
      title: 'Convexity of Open Balls in a Normed Vector Space',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.5 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Let $(V, \|\cdot\|)$ be a normed vector space. We say a subset $U \subset V$ is **convex** if
$$\begin{aligned}
&\foralltext x, y \in U, \\
&\quad \foralltext \lambda \in (0, 1), \\
&\qquad \lambda x + (1 - \lambda) y \in U.
\end{aligned}$$
Let $z \in V$ and $r > 0$. Recall Definition 3.4.4 of the open ball $B(z, r)$. Show that $B(z, r)$ is convex.`,
      hint: String.raw`Unpack $B(z, r) = \{q \in V \mid \|q - z\| < r\}$ using the induced distance $d_{\|\cdot\|}(q, z) = \|q - z\|$. To estimate $\|(\lambda x + (1 - \lambda)y) - z\|$, write $z = \lambda z + (1 - \lambda)z$ so you can group $\lambda(x - z) + (1 - \lambda)(y - z)$, then apply the norm triangle inequality and absolute homogeneity.`,
      skeleton: String.raw`- **Given:** Normed vector space $(V, \|\cdot\|)$ with induced distance $d_{\|\cdot\|}(u, v) = \|u - v\|$, $z \in V$, $r > 0$.
- **Goal:** For all $x, y \in B(z, r)$ and $\lambda \in (0, 1)$, show $\lambda x + (1 - \lambda) y \in B(z, r)$, i.e., $\|(\lambda x + (1 - \lambda)y) - z\| < r$.
- **Step 1:** Let $x, y \in B(z, r)$ and $\lambda \in (0, 1)$. Record $\|x - z\| < r$, $\|y - z\| < r$, and $\lambda > 0$, $1 - \lambda > 0$.
- **Step 2:** Rewrite $(\lambda x + (1 - \lambda)y) - z = \lambda(x - z) + (1 - \lambda)(y - z)$.
- **Step 3:** Apply triangle inequality of $\|\cdot\|$, then absolute homogeneity, then replace $|\lambda| = \lambda$ and $|1 - \lambda| = 1 - \lambda$.
- **Step 4:** Use strict positivity of $\lambda$ and $1 - \lambda$ to multiply $\|x - z\| < r$ and $\|y - z\| < r$, obtaining $< \lambda r + (1 - \lambda) r = r$.`,
      solution: String.raw`By Proposition 3.5.6 and Definition 3.4.4, the open ball $B(z, r)$ in $(V, \|\cdot\|)$ is
$$B(z, r) = \{q \in V \mid d_{\|\cdot\|}(q, z) < r\} = \{q \in V \mid \|q - z\| < r\}.$$

We need to show that for all $x, y \in B(z, r)$ and for all $\lambda \in (0, 1)$, it holds that $\lambda x + (1 - \lambda) y \in B(z, r)$.

Let $x, y \in B(z, r)$ and let $\lambda \in (0, 1)$. Since $V$ is a vector space over $\R$, $x, y \in B(z, r) \subset V$, and $\lambda, 1 - \lambda \in \R$, it holds that $\lambda x + (1 - \lambda) y \in V$. By Definition 3.4.4, it suffices to show that
$$\|(\lambda x + (1 - \lambda) y) - z\| < r.$$

Since $x \in B(z, r)$ and $y \in B(z, r)$, by definition of $B(z, r)$ we have
$$\|x - z\| < r \qquad \text{and} \qquad \|y - z\| < r.$$
Moreover, since $\lambda \in (0, 1)$, it holds that $\lambda > 0$ and $1 - \lambda > 0$. In particular, $|\lambda| = \lambda$ and $|1 - \lambda| = 1 - \lambda$.

Because $\lambda > 0$ and $\|x - z\| < r$, multiplying by $\lambda$ preserves the strict inequality: $\lambda \|x - z\| < \lambda r$. Similarly, because $1 - \lambda > 0$ and $\|y - z\| < r$, we have $(1 - \lambda) \|y - z\| < (1 - \lambda) r$.

Using $z = (\lambda + (1 - \lambda)) z = \lambda z + (1 - \lambda) z$ together with the vector space axioms (Definition 3.5.1) and the properties of a norm (Definition 3.5.2), we obtain
$$\begin{aligned}
\|(\lambda x + (1 - \lambda) y) - z\|
&= \|\lambda x + (1 - \lambda) y - (\lambda z + (1 - \lambda) z)\| \\
&= \|\lambda(x - z) + (1 - \lambda)(y - z)\| \\
&\leq \|\lambda(x - z)\| + \|(1 - \lambda)(y - z)\| && \text{(triangle inequality)} \\
&= |\lambda|\|x - z\| + |1 - \lambda|\|y - z\| && \text{(absolute homogeneity)} \\
&= \lambda \|x - z\| + (1 - \lambda) \|y - z\| && \text{(since } \lambda > 0 \text{ and } 1 - \lambda > 0\text{)} \\
&< \lambda r + (1 - \lambda) r \\
&= (\lambda + 1 - \lambda) r \\
&= r.
\end{aligned}$$
Therefore, $\|(\lambda x + (1 - \lambda) y) - z\| < r$, and hence $\lambda x + (1 - \lambda) y \in B(z, r)$.

We conclude that $B(z, r)$ is convex.`,
      theoremsUsed: ['Definition 3.4.4 (Open ball)', 'Definition 3.5.1 (Vector space)', 'Definition 3.5.2 (Norm)', 'Proposition 3.5.6 (Induced metric)'],
      commonMistakes: [
        String.raw`Dropping the absolute values in $\|\lambda(x - z)\| = \lambda\|x - z\|$ without citing $\lambda > 0$ and $1 - \lambda > 0$.`,
        String.raw`Failing to justify why the inequality becomes **strict** ($< \lambda r + (1 - \lambda) r$): you need $\lambda > 0$ and $1 - \lambda > 0$ (not merely $\geq 0$)!`,
        String.raw`Trying to expand $\|\lambda x + (1 - \lambda)y - z\| \leq \lambda\|x\| + (1 - \lambda)\|y\| + \|z\|$, which loses the cancellation with $z$ and fails when $z \neq 0$.`,
      ],
    },
    {
      id: 'ch3-ex-3-7-6',
      title: 'Maximum of Two Distances (and Counterexample for Minimum)',
      chapterIds: [3],
      primaryChapter: 3,
      theme: 'metrics-norms',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 3.7.6 (Orange)',
      difficulty: 'challenging',
      problem: String.raw`Let $X$ be a set, and let $\dist_1, \dist_2 : X \times X \to \R$ be two distances on $X$.

1. Prove that the function $d : X \times X \to \R$ defined by
$$d(x, y) := \max\big(\dist_1(x, y), \dist_2(x, y)\big)$$
is also a distance on $X$.
2. What if $\max$ is replaced by $\min$, i.e., $d_{\min}(x, y) := \min(\dist_1(x, y), \dist_2(x, y))$? Determine whether $d_{\min}$ is always a distance on $X$, and justify your answer (with a proof or an explicit counterexample).`,
      hint: String.raw`For the triangle inequality of $d = \max(\dist_1, \dist_2)$, first prove the helper inequality: for all $a, b, c, e \in \R$, $\max(a + c, b + e) \leq \max(a, b) + \max(c, e)$ (bound $a + c$ and $b + e$ separately by the right-hand side!). For part 2, $d_{\min}$ can **fail** the triangle inequality: build two weighted distances on $\R^2$ where moving horizontally is cheap in $\dist_1$, moving vertically is cheap in $\dist_2$, and moving diagonally is expensive in both.`,
      skeleton: String.raw`- **Part 1 (Prove $d = \max(\dist_1, \dist_2)$ is a distance):**
  - **1. Positivity:** Let $x, y \in X$. Since $\dist_1(x, y) \geq 0$ (and $\dist_2(x, y) \geq 0$), $\max(\dist_1(x, y), \dist_2(x, y)) \geq \dist_1(x, y) \geq 0$.
  - **2. Non-degeneracy:** Let $x, y \in X$ with $d(x, y) = 0$. Combine $0 \leq \dist_1(x, y) \leq d(x, y) = 0$ to get $\dist_1(x, y) = 0$, hence $x = y$.
  - **3. Symmetry:** Let $x, y \in X$. Use symmetry of both $\dist_1$ and $\dist_2$.
  - **4. Triangle inequality:** Let $x, y, z \in X$. Show both $\dist_1(x, z) \leq d(x, y) + d(y, z)$ and $\dist_2(x, z) \leq d(x, y) + d(y, z)$, so their maximum is also $\leq d(x, y) + d(y, z)$.
  - **5. Reflexivity:** Let $x \in X$. Compute $\max(\dist_1(x, x), \dist_2(x, x)) = \max(0, 0) = 0$.
- **Part 2 (Disprove $d_{\min} = \min(\dist_1, \dist_2)$):**
  - Pick $X = \R^2$, $\dist_1(u, v) = |u_1 - v_1| + 4|u_2 - v_2|$, $\dist_2(u, v) = 4|u_1 - v_1| + |u_2 - v_2|$.
  - Choose $a = (0, 0)$, $b = (1, 0)$, $c = (1, 1)$ and verify $d_{\min}(a, c) > d_{\min}(a, b) + d_{\min}(b, c)$.`,
      solution: String.raw`### Part 1: $d(x, y) := \max(\dist_1(x, y), \dist_2(x, y))$ is a distance on $X$

We verify all five axioms of Definition 3.4.1.

1. **Positivity.** Let $x, y \in X$. By definition of the maximum and positivity of $\dist_1$,
   $$d(x, y) = \max\big(\dist_1(x, y), \dist_2(x, y)\big) \geq \dist_1(x, y) \geq 0.$$

2. **Non-degeneracy.** Let $x, y \in X$ and assume $d(x, y) = 0$. By positivity of $\dist_1$ and the definition of maximum,
   $$0 \leq \dist_1(x, y) \leq \max\big(\dist_1(x, y), \dist_2(x, y)\big) = d(x, y) = 0.$$
   Hence $\dist_1(x, y) = 0$. By non-degeneracy of $\dist_1$, we conclude that $x = y$.

3. **Symmetry.** Let $x, y \in X$. By symmetry of $\dist_1$ and $\dist_2$,
   $$\begin{aligned}
   d(x, y) &= \max\big(\dist_1(x, y), \dist_2(x, y)\big) \\
   &= \max\big(\dist_1(y, x), \dist_2(y, x)\big) \\
   &= d(y, x).
   \end{aligned}$$

4. **Triangle inequality.** First observe the helper inequality: for any real numbers $a, b, c, e \in \R$, since $a \leq \max(a, b)$ and $c \leq \max(c, e)$, we have $a + c \leq \max(a, b) + \max(c, e)$; similarly $b + e \leq \max(a, b) + \max(c, e)$. Because both $a + c$ and $b + e$ are bounded above by $\max(a, b) + \max(c, e)$, so is their maximum:
   $$\max(a + c, b + e) \leq \max(a, b) + \max(c, e).$$
   Now let $x, y, z \in X$. By the triangle inequalities for $\dist_1$ and $\dist_2$, we have
   $$\dist_1(x, z) \leq \dist_1(x, y) + \dist_1(y, z) \qquad \text{and} \qquad \dist_2(x, z) \leq \dist_2(x, y) + \dist_2(y, z).$$
   Therefore, applying monotonicity of $\max$ and the helper inequality above:
   $$\begin{aligned}
   d(x, z) &= \max\big(\dist_1(x, z), \dist_2(x, z)\big) \\
   &\leq \max\big(\dist_1(x, y) + \dist_1(y, z),\; \dist_2(x, y) + \dist_2(y, z)\big) \\
   &\leq \max\big(\dist_1(x, y), \dist_2(x, y)\big) + \max\big(\dist_1(y, z), \dist_2(y, z)\big) \\
   &= d(x, y) + d(y, z).
   \end{aligned}$$

5. **Reflexivity.** Let $x \in X$. By reflexivity of $\dist_1$ and $\dist_2$,
   $$d(x, x) = \max\big(\dist_1(x, x), \dist_2(x, x)\big) = \max(0, 0) = 0.$$

We conclude that $d$ is a distance on $X$.

---

### Part 2: $d_{\min}(x, y) := \min(\dist_1(x, y), \dist_2(x, y))$ is NOT always a distance

In general, $d_{\min}$ can violate the **triangle inequality**. We give an explicit counterexample.

Let $X := \R^2$, and define two functions $\dist_1, \dist_2 : \R^2 \times \R^2 \to \R$ for $u = (u_1, u_2), v = (v_1, v_2) \in \R^2$ by
$$\dist_1(u, v) := |u_1 - v_1| + 4|u_2 - v_2|, \qquad \dist_2(u, v) := 4|u_1 - v_1| + |u_2 - v_2|.$$
Both $\dist_1$ and $\dist_2$ are distances on $\R^2$ (they are the metrics induced by the weighted $\ell_1$-norms $\|(x_1, x_2)\|_{(1)} = |x_1| + 4|x_2|$ and $\|(x_1, x_2)\|_{(2)} = 4|x_1| + |x_2|$, or equivalently pullbacks of the $\ell_1$-distance via the injective linear maps $(x_1, x_2) \mapsto (x_1, 4x_2)$ and $(x_1, x_2) \mapsto (4x_1, x_2)$ by Exercise 3.7.1).

Now take the explicit points $a := (0, 0)$, $b := (1, 0)$, and $c := (1, 1)$ in $\R^2$. Computing $d_{\min} := \min(\dist_1, \dist_2)$ gives:
- $d_{\min}(a, b) = \min\big(|0 - 1| + 4|0 - 0|,\; 4|0 - 1| + |0 - 0|\big) = \min(1, 4) = 1$,
- $d_{\min}(b, c) = \min\big(|1 - 1| + 4|0 - 1|,\; 4|1 - 1| + |0 - 1|\big) = \min(4, 1) = 1$,
- $d_{\min}(a, c) = \min\big(|0 - 1| + 4|0 - 1|,\; 4|0 - 1| + |0 - 1|\big) = \min(5, 5) = 5$.

Therefore,
$$d_{\min}(a, c) = 5 > 2 = 1 + 1 = d_{\min}(a, b) + d_{\min}(b, c),$$
so $d_{\min}$ fails the triangle inequality and is **not** a distance on $\R^2$.`,
      theoremsUsed: ['Definition 3.4.1 (Distance)', 'Proposition 3.5.6 (Induced metric)', 'Exercise 3.7.1 (Pullback distance)'],
      commonMistakes: [
        String.raw`In Part 1 (non-degeneracy), jumping from $\max(\dist_1(x, y), \dist_2(x, y)) = 0$ to $\dist_1(x, y) = 0$ without using **positivity** ($\dist_1(x, y) \geq 0$)! Without positivity, $\max(-5, 0) = 0$ would not force $-5 = 0$.`,
        String.raw`In Part 2, choosing $\dist_1 = d_{\|\cdot\|_1}$ and $\dist_2 = d_{\|\cdot\|_2}$ on $\R^2$—that fails as a counterexample because $d_{\|\cdot\|_2} \leq d_{\|\cdot\|_1}$ everywhere, so $\min(\dist_1, \dist_2) = d_{\|\cdot\|_2}$ IS a distance!`,
        String.raw`Forgetting to verify (or justify) that the chosen $\dist_1$ and $\dist_2$ in the counterexample are actually valid distances.`,
      ],
    },
  ],
};
