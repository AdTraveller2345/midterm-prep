import type { ChapterContent } from '../../types/content';

export const chapter2: ChapterContent = {
  id: 2,
  number: 2,
  title: 'Proofs in Analysis',
  subtitle: 'Proof Frameworks, Quantifier Rules, Choice Strategies, Induction, Negation & Contradiction',
  sourceFile: 'proofs-in-analysis.tex',
  examWeight: 'Very High',
  overview: String.raw`Chapter 2 is the operating system for the entire Analysis 1 midterm. Every proof in Chapters 3–6 — whether proving a distance axiom, verifying a supremum, or proving convergence/divergence of sequences — relies on the exact block-by-block rules introduced here. You will learn how to treat proofs as structured pseudocode, master the four quantifier actions (proving vs. using $\forall$ and $\exists$), handle hard choices with **Pick & Roll** and **Leaving It Open**, apply **natural induction**, negate multi-quantifier statements using **De Morgan's laws**, and execute **proofs by contradiction**.`,
  keyTakeaways: [
    String.raw`**The statement dictates the framework:** Write multi-quantifier statements with indentation and peel off one logical block at a time from outside to inside.`,
    String.raw`**Master the 2×2 Quantifier Square:** **Prove $\forall$** with *Let $a \in A$*; **Prove $\exists$** with *Choose $b := \dots$* + *Indeed, $b \in B$*; **Use $\forall$** with *Use $a := \dots$ in $(*)$* + *Indeed, ...* + *It holds that ...*; **Use $\exists$** with *Obtain such an $a \in A$*.`,
    String.raw`**Making choices is the hard part:** Choosing witnesses (proving $\exists$) and instantiations (using $\forall$) requires scratchwork. Use **Pick and Roll** or **Leaving It Open** ($?n_0?$) to discover the right choice, then reorder your final proof so every variable is defined before it is referenced.`,
    String.raw`**Natural induction starts at $0 \in \N$:** Prove the base case $P(0)$, then assume $P(k)$ for an arbitrary $k \in \N$ and deduce $P(k+1)$.`,
    String.raw`**Negating quantifiers flips them:** $\neg(\forall a \in A, P(a)) \iff \exists a \in A, \neg P(a)$ and $\neg(\exists a \in A, P(a)) \iff \forall a \in A, \neg P(a)$. Notice that the domain $a \in A$ stays the same — only the quantifier and inner statement flip.`,
    String.raw`**Use contradiction strategically:** When a direct proof stalls (e.g., proving $x \geq 1$ from $\forall \eps > 0, x > 1 - \eps$, or proving uniqueness), suppose $\neg P$, negate cleanly, and derive a contradiction.`,
  ],
  commonPitfalls: [
    {
      title: 'Using a variable before introducing or obtaining it',
      mistake: String.raw`Writing $\forall \eps > 0, (\dots)$ or $\exists N \in \N, (\dots)$ and immediately referring to $\eps$ or $N$ in subsequent lines, or choosing $n_0 := k$ before obtaining $k$ from the Archimedean property.`,
      fix: String.raw`A quantified variable is bound only inside its own statement. To bring it into scope, explicitly write **Let $\eps > 0$** (to prove $\forall$), **Use $\eps := \dots$** (to use $\forall$), or **Obtain such an $N \in \N$** (to use $\exists$), always *before* using the variable.`,
    },
    {
      title: 'Forgetting the "Indeed, ..." domain/witness check',
      mistake: String.raw`Writing "Choose $n_0 := 1/\eps$" when $n_0$ must belong to $\N$, or writing "Use $\eps := 1 - x$ in $(*)$" without verifying that $1 - x > 0$.`,
      fix: String.raw`Every **Choose $b := \dots$** and every **Use $a := \dots$ in $(*)$** must be immediately followed by **Indeed, $b \in B$** (or a short derivation ending with **We conclude that $b \in B$**).`,
    },
    {
      title: String.raw`Swapping the order of $\forall$ and $\exists$ (illegal variable dependence)`,
      mistake: String.raw`Letting a witness depend on a variable introduced *later* (e.g., choosing $n_0$ in terms of $n$, or choosing $y$ in terms of $u$ in $\forall x, \exists y, \forall u$).`,
      fix: String.raw`A chosen variable can only depend on variables that are *already in scope* above it in the proof block. Respect the exact left-to-right nesting of the quantifiers.`,
    },
    {
      title: String.raw`Misusing the implication symbol ($\implies$) to mean "therefore"`,
      mistake: String.raw`Writing "$x < 1 \implies 1 - x > 0 \implies \dots$" as a chain of asserted deductions instead of clear prose.`,
      fix: String.raw`Remember that $A \implies B$ means **"if $A$ then $B$"**, NOT "$A$ holds, therefore $B$ holds." In proofs, write **"It holds that ..."**, **"Therefore, ..."**, or **"if ... then ..."** rather than chaining $\implies$ arrows.`,
    },
    {
      title: 'Negating quantifiers or implications incorrectly',
      mistake: String.raw`Negating $\forall \eps > 0, P(\eps)$ into $\exists \eps \leq 0, \neg P(\eps)$, or negating "$A \implies B$" into "$A \implies \neg B$".`,
      fix: String.raw`Keep the domain intact ($\exists \eps > 0, \neg P(\eps)$) and remember that $\neg(A \implies B)$ is **$A$ and $\neg B$** (a counterexample satisfies the hypothesis $A$ while failing the conclusion $B$).`,
    },
    {
      title: 'Confusing strict vs. weak inequalities when combining bounds',
      mistake: String.raw`Given $\forall x > y, f(x) > 5$ and $\forall x > z, g(x) > 5$, choosing $c := \max(y, z)$ and claiming $c > y$ and $c > z$.`,
      fix: String.raw`$\max(y, z)$ only guarantees $c \geq y$ and $c \geq z$. When a hypothesis requires strict inequality $x > y$, choose $c := \max(y, z) + 1$ so that $c > y$ and $c > z$ strictly.`,
    },
  ],
  sections: [
    {
      id: 'ch2-sec-2-1',
      number: '2.1',
      title: 'What is a Proof? & Best Practices',
      summary: [
        String.raw`A proof can be viewed in two ways: (1) a **rigorous logical argument** from axioms and prior theorems, and (2) **pseudocode** specifying how to construct a formal, computer-checkable proof.`,
        String.raw`At the start of learning analysis, focus on **satisfying the structural expectations of a proof framework** rather than relying purely on informal common sense.`,
        String.raw`Appendix A ("Best practices") standardizes proof writing — just like coding standards — so authors structure proofs cleanly and graders can verify every step without ambiguity.`,
      ],
      items: [
        {
          id: 'ch2-rem-2-1-1',
          number: 'Section 2.1',
          title: 'Two Perspectives on Mathematical Proofs',
          kind: 'remark',
          statement: String.raw`There are two complementary perspectives on what a mathematical proof is:

1. **Logical argumentation:** A precise deduction showing why a statement is true using **axioms** (assumed true), previously proven results (**lemmas, propositions, theorems**), and exact rules of logic (e.g., if $A \implies B$ and $B \implies C$, then $A \implies C$).
2. **Pseudocode for a formal proof:** A written proof is pseudocode describing how to build a **formal proof** (a mathematical object representable as a computer program, as in **Waterproof**). Because formal proofs obey strict logical rules, the mathematical statement itself dictates a **proof framework** — pseudocode with specific gaps left to fill in.`,
          intuition: String.raw`Common sense struggles once a statement has 3 or 4 nested quantifiers. Viewing a proof as typed pseudocode removes guesswork: each logical symbol tells you the exact next line of code to write.`,
          examFrequency: 'core',
          tags: ['proof-philosophy', 'pseudocode', 'formal-proof', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-1-2',
          number: 'Section 2.1 & Appendix A',
          title: 'Course Best Practices Checklist',
          kind: 'template',
          statement: String.raw`Core best practices from Chapter 2 and Appendix A that apply to every Analysis 1 proof:

- **Prepare first:** Always identify what is **given** and what you need **to show**.
- **Forwards & backwards signposting:**
  - Forwards step: **It holds that $R$.**
  - Backwards step: **It suffices to show that $Q$.**
  - Goal reminder: **We need to show that $G$.**
  - Step conclusion: **We conclude that $C$.** / **This concludes the proof that $P$.**
- **Applying a theorem/lemma/proposition:** Explicitly verify *every* assumption of the result first, then write: *"Therefore, by Theorem X, it holds that ..."*
- **Role of every sentence:** Make it unmistakable whether a sentence is an assumption, a goal to show, or a derived fact.
- **Implication hygiene:** Write *"if ... then ..."* instead of misusing $\implies$ to mean *"therefore"*.`,
          intuition: String.raw`Good signposting protects both you and the grader: if you get lost inside a 4-layer nested proof, writing "We need to show that ..." immediately re-orients your goal.`,
          waterproofSyntax: String.raw`(* Signposting and theorem usage in Waterproof *)
We need to show that G.
It suffices to show that Q.
It holds that R.
By theorem_name it holds that S.
We conclude that C.`,
          examFrequency: 'high',
          tags: ['best-practices', 'signposting', 'appendix-a', 'waterproof'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-2',
      number: '2.2',
      title: 'The General Structure: Prove Statements Block by Block',
      summary: [
        String.raw`The main obstacle in Analysis 1 is managing statements with **multiple nested quantifiers** (more than one).`,
        String.raw`Writing statements with **indentation** and words ($\foralltext$, $\existstext$) exposes their nested block structure, much like blocks in Python, C++, or Java.`,
        String.raw`You prove a multi-quantifier statement **block by block**, peeling off one outer layer at a time to produce the proof framework.`,
      ],
      items: [
        {
          id: 'ch2-tpl-2-2-1',
          number: 'Section 2.2',
          title: 'Indented Block Structure & Peeling Quantifiers',
          kind: 'template',
          statement: String.raw`Consider the running example statement:
$$\forall \eps > 0,\ \exists n_0 \in \N,\ \forall n \geq n_0,\ \left|\frac{1}{n} - 0\right| < \eps.$$

Rewriting with words and indentation exposes the nested blocks:
$$\begin{aligned}
&\foralltext \eps > 0, \\
&\quad \existstext n_0 \in \N, \\
&\quad\quad \foralltext n \geq n_0, \\
&\quad\quad\quad \left|\frac{1}{n} - 0\right| < \eps.
\end{aligned}$$

Each indented block is a self-contained mathematical statement inside the scope of the variables introduced above it. To prove the whole statement, peel one outer quantifier at a time from top to bottom.`,
          intuition: String.raw`Think of each quantifier layer as an onion skin or a code block. You never have to solve all four layers at once — just look at the single outermost keyword and apply its mechanical rule.`,
          examFrequency: 'core',
          tags: ['block-by-block', 'quantifiers', 'indentation', 'proof-framework'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-3',
      number: '2.3',
      title: 'Proving and Using "For All" and "There Exists" Statements',
      summary: [
        String.raw`There is a crucial distinction between **proving** a quantified statement (it is your current goal) and **using** a quantified statement (you already know it is true).`,
        String.raw`Every quantifier action follows an exact mechanical template: **Let** (prove $\forall$), **Choose + Indeed** (prove $\exists$), **Use + Indeed + It holds that** (use $\forall$), and **Obtain** (use $\exists$).`,
        String.raw`Notice the symmetry: **proving $\forall$** and **using $\exists$** are easy (you just receive an arbitrary/existing variable), whereas **proving $\exists$** and **using $\forall$** are hard (you must *construct* a clever value and verify its domain).`,
      ],
      items: [
        {
          id: 'ch2-tpl-2-3-1',
          number: 'Section 2.3.1',
          title: String.raw`Directly Proving a "For All" Statement ($\forall$)`,
          kind: 'template',
          statement: String.raw`**Goal:** Directly prove
$$\begin{aligned}
&\foralltext a \in A, \\
&\quad P(a).
\end{aligned}$$

**Proof template:**
$$\begin{aligned}
&\text{Let } a \in A. \quad (\text{or: Take } a \in A \text{ arbitrary.}) \\
&\quad \dots \text{ prove } P(a) \dots \\
&\text{We conclude that } P(a) \text{ holds.}
\end{aligned}$$

*Running example:* To peel $\foralltext \eps > 0$, write **Let $\eps > 0$.** Later, to peel $\foralltext n \geq n_0$, write **Let $n \geq n_0$.**`,
          intuition: String.raw`To prove something holds for *every* element of $A$, let an adversary hand you an arbitrary $a \in A$ about which you know nothing except $a \in A$, and prove $P(a)$ for it.`,
          waterproofSyntax: String.raw`Take a ∈ A.
(* prove P(a) *)
We conclude that P(a).`,
          examFrequency: 'high',
          tags: ['forall', 'proving-forall', 'quantifiers', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-3-2',
          number: 'Section 2.3.2',
          title: String.raw`Directly Proving a "There Exists" Statement ($\exists$)`,
          kind: 'template',
          statement: String.raw`**Goal:** Directly prove
$$\begin{aligned}
&\existstext b \in B, \\
&\quad Q(b).
\end{aligned}$$

**Proof template (Two mandatory steps):**
1. **Make a choice** for $b$:
   $$\text{Choose } b := \dots$$
2. **Verify domain membership** ($b \in B$):
   $$\begin{aligned}
   &\quad \text{Indeed, } b \in B. \quad (\text{or give a derivation ending with: We conclude that } b \in B.) \\
   &\dots \text{ prove } Q(b) \text{ with this fixed choice of } b \dots
   \end{aligned}$$

Making a good choice is usually the most creative and difficult step in an analysis proof.`,
          intuition: String.raw`To prove something *exists*, you must exhibit a concrete witness $b$, prove that your witness actually lives in the required set $B$, and then prove it satisfies $Q(b)$.`,
          waterproofSyntax: String.raw`Choose b := expression.
{ Indeed, b ∈ B. }
We conclude that Q(b).`,
          examFrequency: 'high',
          tags: ['exists', 'proving-exists', 'witness', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-3-3',
          number: 'Section 2.3.3',
          title: String.raw`Using a "For All" Statement ($\forall$)`,
          kind: 'template',
          statement: String.raw`**Known fact $(*)$:**
$$\begin{aligned}
&\foralltext a \in A, \\
&\quad P(a).
\end{aligned}$$

**Proof template (Three mandatory steps):**
$$\begin{aligned}
&\text{Use } a := \text{value in } (*). \\
&\quad \text{Indeed, value } \in A. \quad (\text{or prove value } \in A \text{ and close with: We conclude that value } \in A.) \\
&\text{It holds that } P(\text{value}).
\end{aligned}$$

*Example (Archimedean property):* Knowing $(*)$ $\foralltext x \in \R, \existstext k \in \N, x < k$, we can instantiate with **Use $x := 1/\eps$ in $(*)$. Indeed, $1/\eps \in \R$. It holds that $\existstext k \in \N, 1/\eps < k$.**`,
          intuition: String.raw`A "for all" fact is a machine that accepts any valid input $a \in A$ and outputs $P(a)$. Just like proving $\exists$, choosing the *right* input value to plug in takes creativity.`,
          waterproofSyntax: String.raw`Use a := value in (i).
{ Indeed, value ∈ A. }
It holds that P(value).`,
          examFrequency: 'high',
          tags: ['forall', 'using-forall', 'instantiation', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-3-4',
          number: 'Section 2.3.4',
          title: String.raw`Using a "There Exists" Statement ($\exists$)`,
          kind: 'template',
          statement: String.raw`**Known fact $(*)$:**
$$\begin{aligned}
&\text{It holds that } \\
&\quad \existstext a \in A, \\
&\quad\quad P(a).
\end{aligned}$$

**Proof template:**
$$\text{Obtain } a \in A \text{ according to } (*).$$
Or, if $(*)$ is the directly preceding statement:
$$\text{Obtain such an } a \in A.$$

Only *after* this line is the variable $a$ defined in your proof context, together with the facts $a \in A$ and $P(a)$.`,
          intuition: String.raw`Knowing that a witness exists does not yet give it a name you can compute with. Writing "Obtain such an $a \in A$" unpacks the box and puts $a$ on your workbench.`,
          waterproofSyntax: String.raw`Obtain such an a.
(* Or if referring to an earlier labeled hypothesis: *)
Obtain a according to (i).`,
          examFrequency: 'high',
          tags: ['exists', 'using-exists', 'obtain', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-3-5',
          number: 'Section 2.3.5 & Appendix A',
          title: String.raw`Square Summary of $\forall / \exists$ & Logical Connectives`,
          kind: 'template',
          statement: String.raw`**The 2×2 Quantifier Square:**

| Statement | When you want to **PROVE** it | When you know it and want to **USE** it |
| :--- | :--- | :--- |
| **$\forall a \in A, P(a)$** | **Let $a \in A$.** *(then prove $P(a)$)* | **Use $a := \text{val}$ in $(*)$.** / **Indeed, $\text{val} \in A$.** / **It holds that $P(\text{val})$.** |
| **$\exists a \in A, P(a)$** | **Choose $a := \text{val}$.** / **Indeed, $a \in A$.** *(then prove $P(a)$)* | **Obtain such an $a \in A$.** *(or **Obtain $a \in A$ according to $(*)$.**)* |

**Other Essential Logical Connectives (Appendix A):**
- **Implication ($A \implies B$):** Write **Assume $A$.** Then prove $B$.
- **If and only if ($A \iff B$):** Write **We show both directions.** First prove $A \implies B$, next prove $B \implies A$.
- **Conjunction ($A \land B$):** Write **We show both statements.** Prove $A$, then prove $B$.
- **Case distinction ($A \lor B$):** Write **Either $A$ or $B$.** Handle **Case $A$:** and **Case $B$:** exhaustively.`,
          intuition: String.raw`Memorize the diagonal pattern in the 2×2 square: **Prove $\forall$** and **Use $\exists$** introduce a variable you do *not* control (easy); **Prove $\exists$** and **Use $\forall$** require you to *pick* a value and verify its domain (creative).`,
          waterproofSyntax: String.raw`(* Implication *)
Assume that A.
We conclude that B.

(* If and only if *)
We show both directions.
++ We need to show that A ⇒ B.
   Assume that A.
   We conclude that B.
++ We need to show that B ⇒ A.
   Assume that B.
   We conclude that A.

(* Conjunction *)
We show both statements.
* We need to show that A.
* We need to show that B.

(* Case distinction *)
Either A or B.
- Case A.
  We conclude that C.
- Case B.
  We conclude that C.`,
          examFrequency: 'high',
          tags: ['square-summary', 'implication', 'iff', 'cases', 'waterproof'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-4',
      number: '2.4',
      title: 'Trying to Finish the Proof',
      summary: [
        String.raw`Blindly plugging in a concrete guess (like $n_0 := 10$) when proving $\forall \eps > 0, \exists n_0 \in \N, \forall n \geq n_0, |1/n - 0| < \eps$ leads to a dead end: $1/n \leq 1/10$, which need not be smaller than an arbitrary $\eps > 0$.`,
        String.raw`A dead end is normal and informative: it reveals *why* a constant choice fails and tells you that $n_0$ must depend on $\eps$.`,
        String.raw`Proofs in analysis are almost never discovered linearly from top to bottom — you need scratchwork to discover your endgame before finalizing early choices.`,
      ],
      items: [
        {
          id: 'ch2-ex-2-4-1',
          number: 'Section 2.4',
          title: 'Why Linear Guessing Fails (The $n_0 := 10$ Dead End)',
          kind: 'example',
          statement: String.raw`Attempting to prove $\forall \eps > 0, \exists n_0 \in \N, \forall n \geq n_0, |1/n - 0| < \eps$ by blindly choosing $n_0 := 10$ gives:
$$\begin{aligned}
&\text{Let } \eps > 0. \\
&\quad \text{Choose } n_0 := 10. \quad \text{Indeed, } n_0 \in \N. \\
&\quad \text{Let } n \geq n_0. \\
&\quad \text{Then } \left|\frac{1}{n} - 0\right| = \frac{1}{n} \leq \frac{1}{n_0} = \frac{1}{10}.
\end{aligned}$$

**Why we are stuck:** We only know $\eps > 0$; we do **not** know whether $1/10 < \eps$ (for instance, $\eps = 1/100$ breaks it). A fixed number like $10$ cannot beat every positive $\eps$.`,
          intuition: String.raw`Because $\eps$ was introduced *before* $n_0$, our choice of $n_0$ is allowed — and in fact forced — to depend on $\eps$. Running into this dead end immediately reveals what inequality we actually need: $1/n_0 < \eps$.`,
          examFrequency: 'medium',
          tags: ['scratchwork', 'dead-end', 'variable-dependence'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-5',
      number: '2.5',
      title: 'Help in Making Choices: Pick & Roll and Leaving It Open',
      summary: [
        String.raw`Whenever you face a hard choice (proving $\exists$ or using $\forall$), use one of two systematic discovery strategies instead of freezing.`,
        String.raw`**Pick and Roll:** Make a tentative guess, push forward to the end of the proof, observe what inequality fails, and reverse-engineer a choice that works.`,
        String.raw`**Leaving It Open:** Insert a placeholder (e.g., $?n_0?$), write the final inequality chain with the placeholder, solve for the required condition (e.g., $?n_0? > 1/\eps$), and then place any helper step (like the Archimedean property) *before* the choice.`,
      ],
      items: [
        {
          id: 'ch2-tpl-2-5-1',
          number: 'Section 2.5.1',
          title: 'Strategy 1: Pick and Roll',
          kind: 'template',
          statement: String.raw`When stuck on a **Choose** or **Use** step:
1. **Pick** any plausible concrete value (e.g., $n_0 := 10$) and keep writing the rest of the proof.
2. **Roll** down to the final inequality where the guess breaks (e.g., needing $1/10 < \eps$).
3. **Reverse-engineer:** Replace the failed constant with an expression in terms of the already-introduced variables (here $\eps$) that makes the final inequality hold.`,
          intuition: String.raw`A wrong guess is infinitely better than no guess — it moves you to the endgame where the algebra tells you the exact requirement.`,
          examFrequency: 'medium',
          tags: ['pick-and-roll', 'choice-strategy', 'scratchwork'],
        },
        {
          id: 'ch2-tpl-2-5-2',
          number: 'Section 2.5.2',
          title: 'Strategy 2: Leaving It Open ($?n_0?$)',
          kind: 'template',
          statement: String.raw`Instead of guessing early, postpone the choice with a placeholder:
$$\begin{aligned}
&\text{Choose } n_0 := \_. \\
&\quad \text{Indeed, } ?n_0? \in \N. \\
&\text{Let } n \geq ?n_0?. \\
&\quad \text{We want } \left|\frac{1}{n} - 0\right| = \frac{1}{n} \leq \frac{1}{?n_0?} < \eps.
\end{aligned}$$

The final line tells us we only need $?n_0? \in \N$ with
$$?n_0? > \frac{1}{\eps}.$$
We obtain such a natural number by instantiating the Archimedean property at $x := 1/\eps$ **before** choosing $n_0$ (since variables cannot be referenced before they are introduced).`,
          intuition: String.raw`Leaving choices open lets you write the entire skeleton immediately. You treat $?n_0?$ like an unknown variable in an algebraic equation and solve for it at the very end.`,
          examFrequency: 'high',
          tags: ['leaving-it-open', 'placeholder', 'proof-framework', 'variable-order'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-6',
      number: '2.6',
      title: "Let's Try Again: Complete Proof & Proof Frameworks",
      summary: [
        String.raw`Combining the quantifier rules with the **Leaving It Open** insight produces a completely rigorous block-by-block proof of $\lim_{n \to \infty} 1/n = 0$.`,
        String.raw`Notice the exact ordering: invoke the Archimedean property and **Obtain** $k \in \N$ *before* writing **Choose $n_0 := k$**.`,
        String.raw`Once you recognize which theorem will supply the witness, you can write down the entire **expanded proof framework** before filling in a single number.`,
      ],
      items: [
        {
          id: 'ch2-ex-2-6-1',
          number: 'Section 2.6',
          title: String.raw`Complete Block-by-Block Proof of $\lim_{n \to \infty} \frac{1}{n} = 0$`,
          kind: 'example',
          statement: String.raw`Show that
$$\forall \eps > 0,\ \exists n_0 \in \N,\ \forall n \geq n_0,\ \left|\frac{1}{n} - 0\right| < \eps.$$

(Using the **Archimedean property**: $\forall x \in \R, \exists k \in \N, x < k$.)`,
          intuition: String.raw`Every single line corresponds to one of the four quantifier rules from §2.3, ending with a single clean chain of inequalities.`,
          proofOutline: String.raw`$$\begin{aligned}
&\text{Let } \eps > 0. \\
&\quad \text{By the Archimedean property, it holds that} \\
&\quad\quad \foralltext x \in \R,\ \existstext k \in \N,\ x < k. \qquad (*) \\
&\quad \text{Use } x := \frac{1}{\eps} \text{ in } (*). \\
&\quad\quad \text{Indeed, } \frac{1}{\eps} \in \R \text{ (since } \eps > 0\text{)}. \\
&\quad \text{It holds that } \existstext k \in \N,\ \frac{1}{\eps} < k. \\
&\quad \text{Obtain such a } k \in \N. \\
&\quad \text{Choose } n_0 := k. \\
&\quad\quad \text{Indeed, } n_0 \in \N. \\
&\quad \text{Let } n \geq n_0. \quad (\text{Note that } n \geq n_0 = k > \frac{1}{\eps} > 0.) \\
&\quad\quad \text{We conclude that} \\
&\quad\quad\quad \left|\frac{1}{n} - 0\right| = \frac{1}{n} \leq \frac{1}{n_0} = \frac{1}{k} < \frac{1}{1/\eps} = \eps.
\end{aligned}$$`,
          waterproofSyntax: String.raw`Take ε > 0.
By Archimedean_property it holds that (∀ x ∈ ℝ, ∃ k ∈ ℕ, x < k) as (i).
Use x := 1 / ε in (i).
{ Indeed, 1 / ε ∈ ℝ. }
It holds that (∃ k ∈ ℕ, 1 / ε < k).
Obtain such a k.
Choose n_0 := k.
{ Indeed, n_0 ∈ ℕ. }
Take n ≥ n_0.
We conclude that & |1 / n - 0| = 1 / n ≤ 1 / n_0 = 1 / k < 1 / (1 / ε) = ε.`,
          examFrequency: 'high',
          tags: ['worked-example', 'archimedean-property', 'limit-proof', 'waterproof'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-7',
      number: '2.7',
      title: '(Natural) Induction',
      summary: [
        String.raw`Use **natural induction** to prove statements of the form $\forall n \in \N, P(n)$ (note that in this course $\N = \{0, 1, 2, \dots\}$, so the standard base case is $P(0)$).`,
        String.raw`An induction proof always has two explicit parts: the **base case** $P(0)$ and the **induction step** (assume $P(k)$ for arbitrary $k \in \N$, then prove $P(k+1)$).`,
        String.raw`A closely related tool from Appendix A is **inductive (recursive) definition**, used to construct sequences term by term (defining $f(0)$ and then $f(k+1)$ from $f(0), \dots, f(k)$).`,
      ],
      items: [
        {
          id: 'ch2-tpl-2-7-1',
          number: 'Section 2.7',
          title: 'Natural Induction Proof Template',
          kind: 'template',
          statement: String.raw`**Goal:** Show
$$\begin{aligned}
&\foralltext n \in \N, \\
&\quad P(n).
\end{aligned}$$

**Proof template:**
$$\begin{aligned}
&\text{We use induction on } n \in \N. \\
&\quad \text{We first show the base case, i.e., that } P(0) \text{ holds.} \\
&\quad\quad \dots \text{ proof of } P(0) \dots \\
&\quad \text{We now show the induction step.} \\
&\quad\quad \text{Let } k \in \N \text{ and assume that } P(k) \text{ holds.} \\
&\quad\quad \text{We need to show that } P(k + 1) \text{ holds.} \\
&\quad\quad\quad \dots \text{ proof of } P(k + 1) \text{ using } P(k) \dots \\
&\text{By induction, we conclude that for all } n \in \N,\ P(n) \text{ holds.}
\end{aligned}$$

*(Note: If the statement starts at $n \geq n_0$ instead of $0$, prove the base case $P(n_0)$ and let $k \geq n_0$ in the induction step.)*`,
          intuition: String.raw`Think of dominoes: the base case knocks over domino $0$, and the induction step proves that whenever domino $k$ falls, it knocks over domino $k + 1$.`,
          waterproofSyntax: String.raw`We use induction on n.
+ We first show the base case, namely P(0).
  (* proof of P(0) *)
  We conclude that P(0).
+ We now show the induction step.
  Take k ∈ ℕ.
  Assume that P(k).
  We need to show that P(k + 1).
  (* proof of P(k + 1) *)
  We conclude that P(k + 1).`,
          examFrequency: 'high',
          tags: ['induction', 'natural-numbers', 'base-case', 'waterproof'],
        },
        {
          id: 'ch2-tpl-2-7-2',
          number: 'Appendix A.14',
          title: 'Inductive Definition of a Sequence',
          kind: 'template',
          statement: String.raw`**Goal:** Recursively construct a sequence $f : \N \to X$.

**Template:**
$$\begin{aligned}
&\text{We will inductively define a sequence } f : \N \to X. \\
&\quad \dots \text{ auxiliary derivation } \dots \\
&\quad \text{Define } f(0) := x_0. \quad \text{Indeed, } f(0) \in X. \\
&\quad \text{Let } k \in \N \text{ and assume } f(0), \dots, f(k) \text{ are defined.} \\
&\quad\quad \dots \text{ auxiliary derivation / choice } \dots \\
&\quad\quad \text{Define } f(k + 1) := x_{k+1}. \quad \text{Indeed, } f(k + 1) \in X. \\
&\text{This defines the sequence } f : \N \to X.
\end{aligned}$$`,
          intuition: String.raw`Whereas induction *proves* a property for all $n \in \N$, inductive definition *builds* a sequence one term at a time — essential for recursive sequences and subsequences.`,
          examFrequency: 'medium',
          tags: ['inductive-definition', 'recursion', 'sequences'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-8',
      number: '2.8',
      title: 'Negations and Quantifiers',
      summary: [
        String.raw`**De Morgan's laws for quantifiers** push a negation symbol $\neg$ past $\forall$ and $\exists$ by flipping the quantifier while preserving the variable's domain.`,
        String.raw`Always simplify negations until no $\neg$ stands in front of a quantifier or implication — this turns a negative statement into a **positive statement** you can directly prove or use with the §2.3 templates.`,
        String.raw`Exam favorite: negating **convergence** (to prove divergence), negating **boundedness**, and negating **supremum/upper bound** statements.`,
      ],
      items: [
        {
          id: 'ch2-thm-2-8-1',
          number: 'Section 2.8',
          title: "De Morgan's Laws for Quantifiers & Logical Connectives",
          kind: 'theorem',
          statement: String.raw`For any set $A$ and statement $P(a)$ depending on $a \in A$:
$$\neg\Big(\foralltext a \in A,\ P(a)\Big) \quad \Longleftrightarrow \quad \existstext a \in A,\ \neg P(a),$$
$$\neg\Big(\existstext a \in A,\ P(a)\Big) \quad \Longleftrightarrow \quad \foralltext a \in A,\ \neg P(a).$$

Combined with propositional De Morgan and implication negation rules:
$$\begin{aligned}
\neg(P \land Q) &\iff (\neg P) \lor (\neg Q), \\
\neg(P \lor Q) &\iff (\neg P) \land (\neg Q), \\
\neg(P \implies Q) &\iff P \land (\neg Q).
\end{aligned}$$`,
          intuition: String.raw`Saying "not *every* student passed" is identical to saying "*some* student did not pass." Saying "it is false that *someone* scored 100" is identical to saying "*everyone* scored less than 100." Notice the group of students ($a \in A$) never changes!`,
          examFrequency: 'high',
          tags: ['de-morgan', 'negation', 'quantifiers', 'logic'],
        },
        {
          id: 'ch2-ex-2-8-2',
          number: 'Section 2.8 (Exam Application)',
          title: 'Negating Convergence and Boundedness Statements',
          kind: 'example',
          statement: String.raw`**1. Negating convergence of $(a_n)$ to a specific $L \in \R$:**
- Original: $\forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ |a_n - L| < \eps$.
- Negation (pushing $\neg$ inward step by step):
$$\begin{aligned}
&\neg\Big(\forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \exists \eps > 0,\ \neg\Big(\exists N \in \N,\ \forall n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \exists \eps > 0,\ \forall N \in \N,\ \neg\Big(\forall n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \exists \eps > 0,\ \forall N \in \N,\ \exists n \geq N,\ |a_n - L| \geq \eps.
\end{aligned}$$

**2. Negating "the sequence $(a_n)$ converges (to some $L \in \R$)":**
- Original: $\exists L \in \R,\ \forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ |a_n - L| < \eps$.
- Negation:
$$\forall L \in \R,\ \exists \eps > 0,\ \forall N \in \N,\ \exists n \geq N,\ |a_n - L| \geq \eps.$$

**3. Negating "a set $A \subseteq \R$ is bounded from above":**
- Original: $\exists M \in \R,\ \forall x \in A,\ x \leq M$.
- Negation:
$$\forall M \in \R,\ \exists x \in A,\ x > M.$$`,
          intuition: String.raw`Once you push $\neg$ all the way inside, the statement tells you how to prove divergence directly: **Choose** one bad $\eps > 0$, take an arbitrary $N \in \N$, and **Choose** a single index $n \geq N$ where $|a_n - L| \geq \eps$.`,
          examFrequency: 'high',
          tags: ['negation', 'divergence', 'boundedness', 'midterm-favorite'],
        },
      ],
    },
    {
      id: 'ch2-sec-2-9',
      number: '2.9',
      title: 'Proofs by Contradiction',
      summary: [
        String.raw`When a direct proof gets stuck, try a **proof by contradiction**: suppose the negation $\neg P$ holds, unpack $\neg P$ with §2.8, and derive a logical contradiction.`,
        String.raw`Some foundational analysis theorems (like uniqueness of limits, proving $x \geq a$ from $\forall \eps > 0, x > a - \eps$, and irrationality or non-existence results) rely crucially on contradiction.`,
        String.raw`Always clearly mark the entry (**We argue by contradiction. Suppose $\neg P$.**) and exit (**Contradiction. We conclude that $P$ holds.**).`,
      ],
      items: [
        {
          id: 'ch2-tpl-2-9-1',
          number: 'Section 2.9',
          title: 'Proof by Contradiction Template',
          kind: 'template',
          statement: String.raw`**Goal:** Prove statement $P$.

**Proof template:**
$$\begin{aligned}
&\text{We argue by contradiction. Suppose } \neg P. \\
&\quad \dots \text{ simplify } \neg P \text{ using De Morgan's laws if needed } \dots \\
&\quad \dots \text{ derivation leading to a contradiction } (Q \text{ and } \neg Q,\text{ e.g. } x < x) \dots \\
&\quad \text{Contradiction. We conclude that } P \text{ holds.}
\end{aligned}$$

**When to try contradiction on the midterm:**
- Proving an inequality like $x \geq a$ when given a $\forall \eps > 0$ hypothesis (supposing $x < a$ gives you a concrete positive number $\eps := a - x > 0$ to plug in!).
- Proving uniqueness ($L_1 = L_2$): suppose $L_1 \neq L_2$, so $\di(L_1, L_2) > 0$, giving a concrete $\eps := \di(L_1, L_2)/2 > 0$.
- Proving that something does *not* exist.`,
          intuition: String.raw`Contradiction is a superpower whenever the negation hands you a concrete positive gap (like $a - x > 0$ or $\di(L_1, L_2) > 0$) that you can plug straight into a $\forall \eps > 0$ assumption.`,
          waterproofSyntax: String.raw`We argue by contradiction.
Assume that ¬ P.
(* derivation leading to a contradiction *)
Contradiction.`,
          examFrequency: 'high',
          tags: ['contradiction', 'indirect-proof', 'epsilon-gap', 'waterproof'],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch2-ex-2-10-1',
      title: 'Proving an Upper Bound Exists & Best Practices Breakdown',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'proof-methods',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 2.10.1 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Consider the statement:
$$\begin{aligned}
&\existstext M \in \R, \\
&\quad \foralltext x \in [0, 5], \\
&\quad\quad x \leq M.
\end{aligned}$$
Work through parts (a)–(d) to connect the written proof framework, Appendix A best practices, and Waterproof syntax.`,
      subparts: [
        {
          label: 'a',
          prompt: String.raw`Go through the best practices in Appendix A. Which proof steps will you need here?`,
          hint: String.raw`Read the statement from top to bottom: first prepare **Given / To Show**, then identify the outer quantifier ($\exists$) and the inner quantifier ($\forall$).`,
          skeleton: String.raw`1. Preparing the proof (Appendix A.1)
2. Outer quantifier: $\existstext M \in \R$ $\longrightarrow$ ...
3. Inner quantifier: $\foralltext x \in [0, 5]$ $\longrightarrow$ ...
4. Closing the proof (Appendix A.19)`,
          solution: String.raw`Reading the statement block by block, we need the following best practices from Appendix A:
1. **Preparing your proof (Appendix A.1):** State what is given (nothing extra) and what we need to show.
2. **Directly proving a there-exists statement (Appendix A.3):** Choose a concrete value for $M$ and verify $M \in \R$ (*Choose $M := \dots$. Indeed, $M \in \R$.*).
3. **Directly proving a for-all statement (Appendix A.2):** Introduce an arbitrary $x \in [0, 5]$ (*Let $x \in [0, 5]$.*).
4. **Chains of inequalities & reminding what we showed (Appendix A.8 & A.19):** Conclude $x \leq M$ directly from $x \in [0, 5]$.`,
        },
        {
          label: 'b',
          prompt: String.raw`Write down a complete, rigorous proof of the statement.`,
          hint: String.raw`Any real number $M \geq 5$ works (for instance, $M := 5$ or $M := 6$). Remember to include the domain verification **Indeed, $M \in \R$.**`,
          skeleton: String.raw`Choose $M := \_$.
Indeed, $M \in \R$.
Let $x \in [0, 5]$.
We conclude that $x \leq \_ = M$.`,
          solution: String.raw`**To show:** $\existstext M \in \R,\ \foralltext x \in [0, 5],\ x \leq M$.

**Proof:**
$$\begin{aligned}
&\text{Choose } M := 5. \\
&\quad \text{Indeed, } 5 \in \R. \\
&\text{We need to show that } \foralltext x \in [0, 5],\ x \leq 5. \\
&\text{Let } x \in [0, 5]. \\
&\quad \text{By definition of the closed interval } [0, 5],\ \text{it holds that } 0 \leq x \leq 5. \\
&\quad \text{We conclude that } x \leq 5 = M.
\end{aligned}$$
This concludes the proof that $\existstext M \in \R,\ \foralltext x \in [0, 5],\ x \leq M$.`,
        },
        {
          label: 'c',
          prompt: String.raw`How would you write down this proof in Waterproof?`,
          hint: String.raw`Translate **Choose ... / Indeed, ...** and **Let $x \in [0, 5]$** into Waterproof's exact commands (**Choose**, curly-brace **Indeed**, **Take**, **We conclude that**).`,
          skeleton: String.raw`Choose M := _.
{ Indeed, M ∈ ℝ. }
Take x ∈ [0, 5].
We conclude that ...`,
          solution: String.raw`In Waterproof syntax:

- **Choose M := 5.**
- **{ Indeed, M ∈ ℝ. }**
- **Take x ∈ [0, 5].**
- **We conclude that x ≤ M.**`,
        },
        {
          label: 'd',
          prompt: String.raw`Label each line of your proof from (b) with the corresponding best practice from Appendix A.`,
          hint: String.raw`Match every sentence in part (b) to its exact role: witness choice, domain check, goal reminder, variable introduction, forward step, and conclusion.`,
          skeleton: String.raw`- Choose $M := 5$. $\longleftarrow$ [...]
- Indeed, $5 \in \R$. $\longleftarrow$ [...]
- Let $x \in [0, 5]$. $\longleftarrow$ [...]
- We conclude that $x \leq M$. $\longleftarrow$ [...]`,
          solution: String.raw`- **To show: ...** $\longrightarrow$ *Preparing your proof (A.1)*.
- **Choose $M := 5$.** $\longrightarrow$ *Directly proving a there-exists statement, step 1 (A.3)*.
- **Indeed, $5 \in \R$.** $\longrightarrow$ *Directly proving a there-exists statement, step 2: verify domain membership (A.3)*.
- **We need to show that $\foralltext x \in [0, 5], x \leq 5$.** $\longrightarrow$ *Include reminders of what you need to show (A.18)*.
- **Let $x \in [0, 5]$.** $\longrightarrow$ *Directly proving a for-all statement (A.2)*.
- **It holds that $0 \leq x \leq 5$.** $\longrightarrow$ *Forwards reasoning (A.10)*.
- **We conclude that $x \leq 5 = M$.** $\longrightarrow$ *Include reminders of what you have just shown (A.19)*.`,
        },
      ],
      theoremsUsed: ['Section 2.3.1 (Proving ∀)', 'Section 2.3.2 (Proving ∃)', 'Appendix A (Best Practices)'],
      commonMistakes: [
        String.raw`Writing **Let $x \in [0, 5]$** *before* choosing $M$ — that proves $\forall x \in [0, 5], \exists M \in \R, x \leq M$ (a much weaker statement where $M$ is allowed to depend on $x$!).`,
        String.raw`Omitting **Indeed, $5 \in \R$** after choosing $M := 5$.`,
      ],
    },
    {
      id: 'ch2-ex-2-10-2',
      title: 'Peeling a Four-Quantifier Implication Statement',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'proof-methods',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 2.10.2 (Blue)',
      difficulty: 'foundational',
      problem: String.raw`Show that
$$\begin{aligned}
&\foralltext x \in \R, \\
&\quad \existstext y \in \R, \\
&\quad\quad \foralltext u \in \R, \\
&\quad\quad\quad \text{if } u > 0 \text{ then} \\
&\quad\quad\quad\quad \existstext v \in \R, \\
&\quad\quad\quad\quad\quad v > 0 \text{ and } x + u < y + v.
\end{aligned}$$`,
      hint: String.raw`Peel the layers in exact order: **Let $x \in \R$**, **Choose $y := \dots$** (can depend only on $x$!), **Let $u \in \R$**, **Assume $u > 0$**, **Choose $v := \dots$** (can depend on $x, y, u$). Try setting $y := x + 1$ and $v := u$ (or $y := x$ and $v := u + 1$).`,
      skeleton: String.raw`$$\begin{aligned}
&\text{Let } x \in \R. \\
&\quad \text{Choose } y := \_ \quad (\text{may depend only on } x). \\
&\quad\quad \text{Indeed, } y \in \R. \\
&\quad \text{Let } u \in \R. \\
&\quad \text{Assume } u > 0. \\
&\quad\quad \text{Choose } v := \_ \quad (\text{may depend on } x, y, u). \\
&\quad\quad\quad \text{Indeed, } v \in \R. \\
&\quad\quad \text{We show both statements: } v > 0 \text{ and } x + u < y + v. \\
&\quad\quad\quad \dots
\end{aligned}$$`,
      solution: String.raw`**Scratchwork (Leaving It Open):**
We need $x + u < ?y? + ?v?$ with $?v? > 0$. Since $?y?$ must be chosen *before* $u$ is introduced, $?y?$ cannot depend on $u$. If we choose $y := x + 1$, the inequality simplifies to $x + u < x + 1 + ?v?$, i.e., $u < 1 + ?v?$. Choosing $v := u$ immediately gives $v = u > 0$ and $u < 1 + u$.

**Proof:**
$$\begin{aligned}
&\text{Let } x \in \R. \\
&\quad \text{Choose } y := x + 1. \\
&\quad\quad \text{Indeed, } y \in \R \text{ (since } x \in \R\text{)}. \\
&\quad \text{Let } u \in \R. \\
&\quad \text{Assume } u > 0. \\
&\quad\quad \text{Choose } v := u. \\
&\quad\quad\quad \text{Indeed, } v \in \R \text{ (since } u \in \R\text{)}. \\
&\quad\quad \text{We show both statements: } v > 0 \text{ and } x + u < y + v. \\
&\quad\quad \text{First, since } v = u \text{ and } u > 0, \text{ we conclude that } v > 0. \\
&\quad\quad \text{Second, since } 0 < 1, \text{ we conclude that} \\
&\quad\quad\quad x + u < x + u + 1 = (x + 1) + u = y + v.
\end{aligned}$$
This concludes the proof. *(Remark: Choosing $y := x$ and $v := u + 1$ is an equally valid choice.)*`,
      theoremsUsed: ['Section 2.3.1 (Proving ∀)', 'Section 2.3.2 (Proving ∃)', 'Section 2.5.2 (Leaving It Open)', 'Appendix A.7 (Implication)', 'Appendix A (Conjunction)'],
      commonMistakes: [
        String.raw`Choosing $y := x + u$ — **illegal**, because $u$ is not in scope yet when $y$ is chosen!`,
        String.raw`Forgetting to check *both* parts of the final conjunction ($v > 0$ **and** $x + u < y + v$).`,
        String.raw`Skipping **Assume $u > 0$** when peeling the "if $u > 0$ then ..." block.`,
      ],
    },
    {
      id: 'ch2-ex-2-10-3',
      title: 'Epsilon-Room Principle via Proof by Contradiction',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'proof-methods',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 2.10.3 (Orange)',
      difficulty: 'exam-standard',
      problem: String.raw`Prove that
$$\begin{aligned}
&\foralltext x \in \R, \\
&\quad \text{if } \left(\foralltext \eps > 0,\ x > 1 - \eps\right) \\
&\quad\quad \text{then } x \geq 1.
\end{aligned}$$`,
      hint: String.raw`After writing **Let $x \in \R$** and **Assume $\forall \eps > 0, x > 1 - \eps$**, argue by contradiction: suppose $x < 1$. What strictly positive value of $\eps$ can you construct from $x < 1$ to plug into the assumption?`,
      skeleton: String.raw`$$\begin{aligned}
&\text{Let } x \in \R. \\
&\text{Assume } \foralltext \eps > 0,\ x > 1 - \eps. \qquad (*) \\
&\text{We need to show that } x \geq 1. \\
&\text{We argue by contradiction. Suppose } x < 1. \\
&\quad \text{Use } \eps := \_ \text{ in } (*). \\
&\quad\quad \text{Indeed, } \_ > 0. \\
&\quad \text{It holds that } x > 1 - \_ = \_. \\
&\quad \text{Contradiction. We conclude that } x \geq 1.
\end{aligned}$$`,
      solution: String.raw`**Scratchwork:**
If we suppose $x < 1$, then $1 - x > 0$. Plugging $\eps := 1 - x$ into $x > 1 - \eps$ gives $x > 1 - (1 - x) = x$, an immediate contradiction!

**Proof:**
$$\begin{aligned}
&\text{Let } x \in \R. \\
&\text{Assume that } \foralltext \eps > 0,\ x > 1 - \eps. \qquad (*) \\
&\text{We need to show that } x \geq 1. \\
&\text{We argue by contradiction. Suppose } \neg(x \geq 1), \text{ i.e., } x < 1. \\
&\quad \text{Then } 1 - x > 0. \\
&\quad \text{Use } \eps := 1 - x \text{ in } (*). \\
&\quad\quad \text{Indeed, } 1 - x > 0. \\
&\quad \text{It holds that } x > 1 - (1 - x) = x. \\
&\quad \text{Thus } x > x, \text{ which contradicts } x = x. \\
&\text{Contradiction. We conclude that } x \geq 1.
\end{aligned}$$
This concludes the proof. *(Remark: This pattern appears repeatedly in Chapters 4–6, e.g., when proving uniqueness of limits or showing $a \geq b$ from $a > b - \eps$.)*`,
      theoremsUsed: ['Section 2.3.1 (Proving ∀)', 'Section 2.3.3 (Using ∀)', 'Section 2.9 (Proof by Contradiction)'],
      commonMistakes: [
        String.raw`Trying to prove $x \geq 1$ by plugging in $\eps := 0$ into $(*)$ — **illegal**, because $(*)$ only holds for strictly positive $\eps > 0$!`,
        String.raw`Forgetting to verify **Indeed, $1 - x > 0$** from the contradiction assumption $x < 1$.`,
        String.raw`Taking $\lim_{\eps \to 0}$ without justification — this exercise is foundational and should be proved purely from quantifier logic and real order properties.`,
      ],
    },
    {
      id: 'ch2-ex-2-10-4',
      title: 'Combining Two Multi-Quantifier Divergence Hypotheses',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'divergence-quantifiers',
      sourceType: 'lecture-notes',
      sourceLabel: 'Lecture Notes — Exercise 2.10.4 (Orange)',
      difficulty: 'challenging',
      problem: String.raw`Let $f, g : \R \to \R$ be functions. Prove that
$$\begin{aligned}
&\text{if } \Big(\foralltext M_1 \in \R,\ \existstext y > 0,\ \foralltext x > y,\ f(x) > M_1\Big) \text{ then} \\
&\quad \Bigg(\text{if } \Big(\foralltext M_2 \in \R,\ \existstext z > 0,\ \foralltext x > z,\ g(x) > M_2\Big) \text{ then} \\
&\quad\quad\quad \existstext c \in \R,\ f(c) + g(c) > 10 \Bigg).
\end{aligned}$$`,
      hint: String.raw`Assume both hypotheses $(1)$ and $(2)$. Instantiate $M_1 := 5$ in $(1)$ and $M_2 := 5$ in $(2)$, then **Obtain** the thresholds $y > 0$ and $z > 0$. To guarantee *both* $c > y$ and $c > z$ strictly, choose $c := \max(y, z) + 1$.`,
      skeleton: String.raw`$$\begin{aligned}
&\text{Assume } (1):\ \foralltext M_1 \in \R,\ \existstext y > 0,\ \foralltext x > y,\ f(x) > M_1. \\
&\text{Assume } (2):\ \foralltext M_2 \in \R,\ \existstext z > 0,\ \foralltext x > z,\ g(x) > M_2. \\
&\text{We need to show that } \existstext c \in \R,\ f(c) + g(c) > 10. \\
&\text{Use } M_1 := \_ \text{ in } (1). \quad \text{Indeed, } \_ \in \R. \\
&\text{Obtain } y > 0 \text{ such that } \foralltext x > y,\ f(x) > \_. \qquad (1') \\
&\text{Use } M_2 := \_ \text{ in } (2). \quad \text{Indeed, } \_ \in \R. \\
&\text{Obtain } z > 0 \text{ such that } \foralltext x > z,\ g(x) > \_. \qquad (2') \\
&\text{Choose } c := \_. \quad \text{Indeed, } c \in \R. \\
&\text{Use } x := c \text{ in } (1') \text{ and } (2'). \\
&\text{We conclude that } f(c) + g(c) > \_ + \_ = 10.
\end{aligned}$$`,
      solution: String.raw`**Scratchwork:**
We want a single real number $c$ where $f(c) + g(c) > 10$. Splitting $10 = 5 + 5$, hypothesis $(1)$ with $M_1 := 5$ gives a threshold $y$ above which $f(x) > 5$, and hypothesis $(2)$ with $M_2 := 5$ gives a threshold $z$ above which $g(x) > 5$. Any $c$ strictly larger than *both* $y$ and $z$ — for instance $c := \max(y, z) + 1$ — activates both bounds simultaneously.

**Proof:**
$$\begin{aligned}
&\text{Assume } \foralltext M_1 \in \R,\ \existstext y > 0,\ \foralltext x > y,\ f(x) > M_1. \qquad (1) \\
&\text{Assume } \foralltext M_2 \in \R,\ \existstext z > 0,\ \foralltext x > z,\ g(x) > M_2. \qquad (2) \\
&\text{We need to show that } \existstext c \in \R,\ f(c) + g(c) > 10. \\[4pt]
&\text{Use } M_1 := 5 \text{ in } (1). \\
&\quad \text{Indeed, } 5 \in \R. \\
&\text{It holds that } \existstext y > 0,\ \foralltext x > y,\ f(x) > 5. \\
&\text{Obtain such a } y > 0. \quad \text{Then } \foralltext x > y,\ f(x) > 5. \qquad (1') \\[4pt]
&\text{Use } M_2 := 5 \text{ in } (2). \\
&\quad \text{Indeed, } 5 \in \R. \\
&\text{It holds that } \existstext z > 0,\ \foralltext x > z,\ g(x) > 5. \\
&\text{Obtain such a } z > 0. \quad \text{Then } \foralltext x > z,\ g(x) > 5. \qquad (2') \\[4pt]
&\text{Choose } c := \max(y, z) + 1. \\
&\quad \text{Indeed, } c \in \R \text{ (since } y, z \in \R\text{)}. \\[4pt]
&\text{Use } x := c \text{ in } (1'). \\
&\quad \text{Indeed, } c = \max(y, z) + 1 \geq y + 1 > y. \\
&\text{It holds that } f(c) > 5. \\[4pt]
&\text{Use } x := c \text{ in } (2'). \\
&\quad \text{Indeed, } c = \max(y, z) + 1 \geq z + 1 > z. \\
&\text{It holds that } g(c) > 5. \\[4pt]
&\text{We conclude that } f(c) + g(c) > 5 + 5 = 10.
\end{aligned}$$
This concludes the proof.`,
      theoremsUsed: ['Section 2.3.2 (Proving ∃)', 'Section 2.3.3 (Using ∀)', 'Section 2.3.4 (Using ∃)', 'Appendix A.7 (Implication)'],
      commonMistakes: [
        String.raw`Choosing $c := \max(y, z)$ instead of $\max(y, z) + 1$: if $y \geq z$, then $c = y$, which does **not** satisfy the strict inequality $c > y$ required by $(1')$!`,
        String.raw`Choosing $c$ *before* obtaining $y$ and $z$ from $(1)$ and $(2)$.`,
        String.raw`Confusing **Use** and **Let** on $(1)$ and $(2)$: those hypotheses are *known* $\forall$-statements, so you must **Use** specific values $M_1, M_2$ in them, not write "Let $M_1 \in \R$."`,
      ],
    },
    {
      id: 'ch2-ex-2-7-1',
      title: 'Natural Induction Proof of an Exponential Inequality',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'proof-methods',
      sourceType: 'lecture-notes',
      sourceLabel: 'Chapter 2 (§2.7) — Induction Practice',
      difficulty: 'foundational',
      problem: String.raw`Using the natural induction template from §2.7 (with $\N = \{0, 1, 2, \dots\}$), prove that
$$\foralltext n \in \N,\quad 2^n \geq n + 1.$$`,
      hint: String.raw`Set $P(n)$ to be the statement "$2^n \geq n + 1$." Check the base case $P(0)$ directly. In the induction step, assume $2^k \geq k + 1$ for an arbitrary $k \in \N$, multiply both sides by $2$, and use $k \geq 0$.`,
      skeleton: String.raw`$$\begin{aligned}
&\text{We use induction on } n \in \N \text{ with } P(n):\ 2^n \geq n + 1. \\
&\quad \text{Base case } (n = 0):\ \text{Show } 2^0 \geq 0 + 1. \\
&\quad \text{Induction step: Let } k \in \N \text{ and assume } 2^k \geq k + 1. \\
&\quad\quad \text{We need to show } 2^{k+1} \geq (k + 1) + 1. \\
&\quad\quad 2^{k+1} = 2 \cdot 2^k \geq \dots \geq k + 2.
\end{aligned}$$`,
      solution: String.raw`**Proof:**
For $n \in \N$, let $P(n)$ be the statement $2^n \geq n + 1$. We use induction on $n \in \N$.

**Base case ($n = 0$):**
We first show that $P(0)$ holds, i.e., $2^0 \geq 0 + 1$.
Indeed,
$$2^0 = 1 \geq 1 = 0 + 1.$$
We conclude that $P(0)$ holds.

**Induction step:**
Let $k \in \N$ and assume that $P(k)$ holds, i.e.,
$$2^k \geq k + 1.$$
We need to show that $P(k + 1)$ holds, i.e., $2^{k+1} \geq (k + 1) + 1 = k + 2$.
Since $k \in \N$, it holds that $k \geq 0$. Using the induction hypothesis, we conclude that
$$\begin{aligned}
2^{k+1} &= 2 \cdot 2^k \\
&\geq 2(k + 1) \\
&= 2k + 2 \\
&= (k + 2) + k \\
&\geq k + 2 = (k + 1) + 1.
\end{aligned}$$
Thus $P(k + 1)$ holds.

By natural induction, we conclude that for all $n \in \N$, $2^n \geq n + 1$.`,
      theoremsUsed: ['Section 2.7 (Natural Induction)'],
      commonMistakes: [
        String.raw`Forgetting to check the base case $n = 0$ (starting at $n = 1$ misses $0 \in \N$).`,
        String.raw`Assuming "$P(k)$ holds for all $k \in \N$" in the induction step — you must assume $P(k)$ for a single fixed, arbitrary $k \in \N$, NOT for all $k$.`,
        String.raw`Writing the induction step backwards starting from $2^{k+1} \geq k + 2$ as if it were already known.`,
      ],
    },
    {
      id: 'ch2-ex-2-8-1',
      title: 'Negating Quantifiers & Proving Non-Convergence Directly',
      chapterIds: [2],
      primaryChapter: 2,
      theme: 'divergence-quantifiers',
      sourceType: 'lecture-notes',
      sourceLabel: 'Chapter 2 (§2.8–§2.9) — Quantifier Negation Practice',
      difficulty: 'exam-standard',
      problem: String.raw`Practice applying De Morgan's laws for quantifiers (§2.8) to analysis definitions and turning a negated definition into a direct block-by-block proof.`,
      subparts: [
        {
          label: 'a',
          prompt: String.raw`Write the negation of the statement "the real sequence $(a_n)_{n \in \N}$ converges to $L \in \R$":
$$\foralltext \eps > 0,\ \existstext N \in \N,\ \foralltext n \geq N,\ |a_n - L| < \eps$$
so that no negation symbol ($\neg$) remains.`,
          hint: String.raw`Push $\neg$ inward one quantifier at a time: flip $\forall \leftrightarrow \exists$, keep every domain ($\eps > 0$, $N \in \N$, $n \geq N$) unchanged, and negate the final inequality $|a_n - L| < \eps$.`,
          skeleton: String.raw`$$\begin{aligned}
&\neg\Big(\forall \eps > 0,\ \exists N \in \N,\ \forall n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \exists \eps > 0,\ \dots
\end{aligned}$$`,
          solution: String.raw`Applying De Morgan's laws for quantifiers step by step:
$$\begin{aligned}
&\neg\Big(\foralltext \eps > 0,\ \existstext N \in \N,\ \foralltext n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \existstext \eps > 0,\ \neg\Big(\existstext N \in \N,\ \foralltext n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \existstext \eps > 0,\ \foralltext N \in \N,\ \neg\Big(\foralltext n \geq N,\ |a_n - L| < \eps\Big) \\
&\iff \existstext \eps > 0,\ \foralltext N \in \N,\ \existstext n \geq N,\ \neg\big(|a_n - L| < \eps\big) \\
&\iff \existstext \eps > 0,\ \foralltext N \in \N,\ \existstext n \geq N,\ |a_n - L| \geq \eps.
\end{aligned}$$`,
        },
        {
          label: 'b',
          prompt: String.raw`Write the negation of the statement "the subset $A \subseteq \R$ is bounded from above":
$$\existstext M \in \R,\ \foralltext x \in A,\ x \leq M$$
so that no negation symbol ($\neg$) remains.`,
          hint: String.raw`Flip $\exists M \in \R$ to $\forall M \in \R$, flip $\forall x \in A$ to $\exists x \in A$, and replace $\neg(x \leq M)$ with $x > M$.`,
          skeleton: String.raw`$$\neg\Big(\exists M \in \R,\ \forall x \in A,\ x \leq M\Big) \iff \forall M \in \R,\ \dots$$`,
          solution: String.raw`Applying De Morgan's laws for quantifiers:
$$\begin{aligned}
&\neg\Big(\existstext M \in \R,\ \foralltext x \in A,\ x \leq M\Big) \\
&\iff \foralltext M \in \R,\ \neg\Big(\foralltext x \in A,\ x \leq M\Big) \\
&\iff \foralltext M \in \R,\ \existstext x \in A,\ \neg(x \leq M) \\
&\iff \foralltext M \in \R,\ \existstext x \in A,\ x > M.
\end{aligned}$$`,
        },
        {
          label: 'c',
          prompt: String.raw`Using your negated statement from part (a), prove block by block that the sequence $a_n := (-1)^n$ does **not** converge to $L = 1$.`,
          hint: String.raw`To prove $\exists \eps > 0, \forall N \in \N, \exists n \geq N, |(-1)^n - 1| \geq \eps$: choose $\eps := 1$, let $N \in \N$ be arbitrary, and choose an odd index $n \geq N$ (such as $n := 2N + 1$).`,
          skeleton: String.raw`$$\begin{aligned}
&\text{Choose } \eps := \_. \quad \text{Indeed, } \eps > 0. \\
&\text{Let } N \in \N. \\
&\quad \text{Choose } n := \_. \\
&\quad\quad \text{Indeed, } n \in \N \text{ and } n \geq N. \\
&\quad \text{We conclude that } |(-1)^n - 1| = \_ \geq \eps.
\end{aligned}$$`,
          solution: String.raw`**To show:** $\existstext \eps > 0,\ \foralltext N \in \N,\ \existstext n \geq N,\ |(-1)^n - 1| \geq \eps$.

**Proof:**
$$\begin{aligned}
&\text{Choose } \eps := 1. \\
&\quad \text{Indeed, } \eps = 1 > 0. \\
&\text{Let } N \in \N. \\
&\quad \text{Choose } n := 2N + 1. \\
&\quad\quad \text{Indeed, since } N \in \N \text{ (so } N \geq 0\text{), we have } n = 2N + 1 \in \N \text{ and } n = 2N + 1 \geq N + 1 > N. \\
&\quad \text{Since } n = 2N + 1 \text{ is odd, it holds that } (-1)^n = -1. \\
&\quad \text{We conclude that} \\
&\quad\quad |a_n - 1| = |(-1)^{2N+1} - 1| = |-1 - 1| = 2 \geq 1 = \eps.
\end{aligned}$$
This concludes the proof that $(a_n)_{n \in \N}$ does not converge to $1$.`,
        },
      ],
      theoremsUsed: ['Section 2.8 (De Morgan Laws for Quantifiers)', 'Section 2.3.1 (Proving ∀)', 'Section 2.3.2 (Proving ∃)'],
      commonMistakes: [
        String.raw`Flipping the inequality inside the domain (writing $\exists \eps \leq 0$ or $\exists n < N$) instead of keeping $\eps > 0$ and $n \geq N$ intact.`,
        String.raw`Negating $|a_n - L| < \eps$ into $|a_n - L| > \eps$ instead of $|a_n - L| \geq \eps$ (forgetting equality).`,
        String.raw`In part (c), choosing a fixed odd index like $n := 1$ instead of an index that depends on $N$ — if $N = 5$, $n = 1$ fails $n \geq N$!`,
      ],
    },
  ],
};
