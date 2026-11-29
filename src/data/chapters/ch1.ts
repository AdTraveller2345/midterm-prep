import type { ChapterContent } from '../../types/content';

export const chapter1: ChapterContent = {
  id: 1,
  number: 1,
  title: 'Introduction',
  subtitle: 'Course Philosophy, Metric Space Abstraction & Studying with Waterproof',
  sourceFile: 'introduction.tex',
  examWeight: 'Foundation',
  overview: String.raw`Chapter 1 sets the mindset for Analysis 1. The course has two intertwined goals: developing a deep conceptual understanding of mathematical analysis and mastering the craft of writing rigorous proofs. To make proofs cleaner rather than harder, the course introduces **metric spaces** $(X, \di)$ early on and uses the educational proof assistant **Waterproof** to train you to turn any mathematical statement into a structured **proof framework**.`,
  keyTakeaways: [
    String.raw`**Two equal learning goals:** You are assessed both on understanding analysis concepts (metric spaces, completeness, sequences, limits) and on writing structurally valid, rigorous proofs.`,
    String.raw`**Abstraction simplifies proofs:** Framing convergence and continuity in general metric spaces $(X, \di)$ strips away irrelevant coordinate algebra and leaves only the distance axioms (especially the triangle inequality).`,
    String.raw`**Treat proofs like structured code:** Just as Waterproof checks every logical step, exam graders check that every variable is introduced before use, every choice is verified, and every theorem hypothesis is checked.`,
    String.raw`**Build the proof framework first:** Before hunting for a clever $\eps$ or $N$ estimate, mechanically peel the outer quantifiers from the statement to write the full proof skeleton.`,
    String.raw`**Midterm study strategy:** Memorize exact definitions word-for-word, practice the Blue exercises until the framework feels automatic, then drill Orange exercises and past midterm problems under timed conditions.`,
  ],
  commonPitfalls: [
    {
      title: 'Relying on calculus intuition instead of exact definitions',
      mistake: String.raw`Arguing informally (e.g., saying "as $n$ gets huge, $a_n$ gets close to $L$") without unpacking the quantifier definition of convergence, boundedness, or supremum.`,
      fix: String.raw`Always start by expanding the exact lecture-note definition into quantifiers ($\forall, \exists$) and letting those quantifiers dictate your proof steps.`,
    },
    {
      title: 'Trying to write a proof linearly from top to bottom',
      mistake: String.raw`Staring at a blank page trying to guess the exact formula for $N$ or $\delta$ before writing a single line of the proof.`,
      fix: String.raw`Write the mechanical proof skeleton first, leave choices open as placeholders (like $?N?$), work out the required inequality on scratch paper, and then assemble the clean forward proof.`,
    },
    {
      title: 'Treating Waterproof syntax as separate from written proofs',
      mistake: String.raw`Skipping variable introductions or domain checks on written exams because you think they are "only needed for Waterproof."`,
      fix: String.raw`The written best practices in Chapter 2 and Appendix A are the exact paper-and-pencil counterpart of Waterproof. Habits like **Let ...**, **Choose ... Indeed, ...**, and **Obtain such a ...** directly earn full credit on exams.`,
    },
  ],
  sections: [
    {
      id: 'ch1-sec-1-1',
      number: '1.1',
      title: 'Goals of Analysis 1 & Metric Space Abstraction',
      summary: [
        String.raw`Analysis 1 focuses on both **understanding mathematical analysis** and **learning how to prove statements** rigorously.`,
        String.raw`The course is deliberately organized around **metric spaces** $(X, \di)$ because the right level of abstraction makes proofs *simpler* and more transparent.`,
        String.raw`The lecture notes are a living document centered on clear proof frameworks that carry across Chapters 2–6 (the midterm scope) and beyond.`,
      ],
      items: [
        {
          id: 'ch1-rem-1-1-1',
          number: 'Chapter 1',
          title: 'Dual Learning Objectives of Analysis 1',
          kind: 'remark',
          statement: String.raw`This course aims to help you:
1. Develop a rigorous understanding of mathematical analysis (metric spaces, real numbers, completeness, and sequences).
2. Learn how to construct and communicate **rigorous mathematical proofs** by turning statements into structured **proof frameworks**.`,
          intuition: String.raw`Knowing *why* a result feels true is only half the job; the other half is translating that insight into a step-by-step logical argument that leaves zero gaps.`,
          examFrequency: 'core',
          tags: ['course-philosophy', 'proof-framework', 'study-mindset'],
        },
        {
          id: 'ch1-rem-1-1-2',
          number: 'Chapter 1',
          title: 'Why Start with Metric Spaces?',
          kind: 'remark',
          statement: String.raw`Rather than developing analysis solely on $\R$ with $|x - y|$, Analysis 1 is set up around the abstract concept of a **metric space** $(X, \di)$ — a set $X$ equipped with a distance function $\di : X \times X \to \R$ satisfying positivity, non-degeneracy, symmetry, and the triangle inequality.

This abstraction makes things **simpler**: definitions like convergence ($\di(a_n, L) < \eps$) and uniqueness of limits work identically in $\R$, $\R^d$, and function spaces without repeating proofs.`,
          intuition: String.raw`Abstraction hides unnecessary details. When you only have a distance $\di$ and the triangle inequality, there are fewer tools to juggle, so the right proof step is often easier to spot.`,
          examFrequency: 'core',
          tags: ['abstraction', 'metric-spaces', 'motivation'],
        },
      ],
    },
    {
      id: 'ch1-sec-1-2',
      number: '1.2',
      title: 'Waterproof, Proof Frameworks & Midterm Study Playbook',
      summary: [
        String.raw`**Waterproof** is educational proof software built for this course to clarify what counts as a valid proof step.`,
        String.raw`Practicing in Waterproof trains you to get started immediately by mapping any mathematical statement to its **proof framework**, freeing your brain for the hard analytical estimates.`,
        String.raw`Midterm exams heavily reward clean proof architecture: explicit **Given / To Show**, exact definitions, verified witness choices, and clearly justified inequality chains.`,
      ],
      items: [
        {
          id: 'ch1-rem-1-2-1',
          number: 'Chapter 1',
          title: 'Role of Waterproof in Learning Proofs',
          kind: 'remark',
          statement: String.raw`The educational software **Waterproof** mirrors the course's proof conventions to help you:
- Understand exactly what is expected in a complete mathematical proof.
- Overcome blank-page paralysis by getting started immediately on any proof.
- Translate a mathematical statement mechanically into a **proof framework**.
- Focus your mental energy on the genuinely difficult creative steps (choosing $N$, $\delta$, or an upper bound) rather than logical bookkeeping.`,
          intuition: String.raw`Think of Waterproof as a strict compiler for mathematical proofs: once you internalize its error messages (undefined variable, unverified domain, missing case), your handwritten exam proofs become much cleaner.`,
          examFrequency: 'core',
          tags: ['waterproof', 'proof-framework', 'formal-proofs'],
        },
        {
          id: 'ch1-tpl-1-2-2',
          number: 'Study Playbook',
          title: 'Five-Step Workflow for Any Midterm Proof',
          kind: 'template',
          statement: String.raw`Use this repeatable workflow on every midterm proof problem:
1. **State Given & To Show:** List every hypothesis and write the target statement explicitly.
2. **Expand Definitions:** Replace terms like *bounded*, *supremum*, *converges*, or *metric* with their exact quantifier statements from Chapters 3–6.
3. **Peel Quantifiers into a Framework:** Introduce arbitrary variables (**Let ...**), make assumptions (**Assume ...**), and place placeholders for existential choices (**Choose $N := \_$**).
4. **Do Scratchwork Backwards:** Start from the desired final inequality (e.g., $\di(a_n, L) < \eps$) and work backwards to determine what choice (such as $N > 1/\eps$ or $\max(N_1, N_2)$) makes it hold.
5. **Write the Clean Forward Proof:** Fill in the choices in valid scope order, verify every domain (**Indeed, ...**), check all theorem hypotheses, and end with a clear conclusion.`,
          intuition: String.raw`Separating *structure* (Steps 1–3) from *discovery* (Step 4) prevents panic under exam time pressure — even before you solve the algebra, 60% of the proof is already on the page.`,
          waterproofSyntax: String.raw`(* Workflow inside Waterproof (.mv) *)
(* 1. Read the goal and assumptions in the context panel *)
(* 2. Expand definition_name. *)
(* 3. Peel quantifiers: Take ..., Assume that ..., Choose ... := _. *)
(* 4. Verify side conditions: { Indeed, ... } *)
(* 5. Finish with a chain: We conclude that & ... < ε. *)`,
          examFrequency: 'high',
          tags: ['midterm-strategy', 'workflow', 'proof-framework', 'waterproof'],
        },
      ],
    },
  ],
  exercises: [],
};
