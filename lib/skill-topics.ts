export const skillTopics = [
  {
    slug: "engineering",
    label: "Software engineering",
    title: "AI Agent Skills for Software Engineering",
    description: "Compare AI agent workflows for debugging recorded runs, designing approval gates, and taking an existing app through release.",
    brief: "Start with the evidence for the job. For a replay, include the recorded events and the checkpoint where behavior first differs. For tool approvals, describe which actions write to external systems, who can approve them, and what a retry should do. For a release, give the agent the repository, the primary user journey, and the checks the deployment must pass.",
    choices: [
      { slug: "rewind", task: "Trace a divergence in a recorded agent run", note: "Provide the recording and checkpoints. Use the offline replay to compare the first mismatch without executing live tools." },
      { slug: "writeguard", task: "Review an approval workflow before it writes", note: "Describe the proposed action, reviewer roles, and retry behavior. Inspect how the workflow handles lost receipts and repeated requests." },
      { slug: "launchrail", task: "Prepare an existing app for release", note: "Bring the repository and a working journey to verify. Use the workflow to inspect failures, check deployment readiness, and document open issues." },
    ],
  },
  {
    slug: "design",
    label: "Product and design",
    title: "AI Agent Skills for Product Design",
    description: "Choose a skill for product handoff, frontend design refinement, or technical publishing. See what to provide and what each workflow produces.",
    brief: "Describe the audience, the decision they need to make, and the intended deliverable. Include the existing interface or brand references where relevant. For a handoff, list the interaction states the implementation needs to cover. For a redesign or document, give the agent examples of content that is awkward to read or use today.",
    choices: [
      { slug: "shipbrief", task: "Hand a product idea to a coding agent", note: "Start with the user journey and constraints. The handoff captures interaction states, a prototype, and fixtures an implementation can use." },
      { slug: "stillform", task: "Improve an interface that already works", note: "Supply the project and identify the primary task. Review how the revised interface handles responsive layouts, focus, and the states people encounter." },
      { slug: "nightpress", task: "Turn engineering notes into a shareable PDF", note: "Provide source notes, the intended audience, and an output format. Review diagrams for technical accuracy and check the finished pages at reading size." },
    ],
  },
  {
    slug: "creative-production",
    label: "Creative production",
    title: "AI Agent Skills for Creative Production",
    description: "Compare workflows for motion comics, music driven animation, and photographic composition. Choose a skill based on the source material you have.",
    brief: "Specify which reference files the agent can use and what should carry into the result. For animation, include timing and the desired export format. For photography, identify the reference images, the intended lighting and composition, and the final crop or print size.",
    choices: [
      { slug: "inkframe", task: "Redraw supplied footage as a motion comic", note: "Use the footage as the reference for shot order, framing, and movement. Compare the resulting frames against the source and check the timing of the export." },
      { slug: "pulsecut", task: "Plan new animation around musical cues", note: "Provide the authorized audio or timing notes and specify which cues should drive scene changes. Review the synthetic example to see how timing is represented." },
      { slug: "framebind", task: "Compose a portrait from photographic references", note: "Supply references and state the intended crop. Check perspective, complexion, lighting, and how the composition reads at its final size." },
    ],
  },
]

export function skillTopicPath(slug: string) {
  return `/skills/topics/${slug}`
}
