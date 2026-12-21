import Link from "next/link";
import { collectionDownload } from "@/lib/site";

export const guides = [
  { slug: "getting-started", title: "Getting started", description: "Choose a skill and give your agent a brief it can act on." },
  { slug: "installing", title: "Installing skills", description: "Download an archive, keep its resources together, and hand it to your agent." },
  { slug: "contributing", title: "Contributing", description: "Add a workflow to the collection and document what it can do." },
] as const;

export const guideContent = {
  "getting-started": (
    <>
      <h2>Choose by the work you need done</h2>
      <p>Start in the <Link href="/skills">collection</Link>. Open a skill to read its inputs, dependencies, and expected output. For example, <Link href="/skills/inkframe">Inkframe</Link> works from existing footage, while <Link href="/skills/pulsecut">Pulsecut</Link> uses music as the starting point for an original sequence.</p>
      <h2>Give the agent the whole brief</h2>
      <ol>
        <li>Download and extract the skill folder.</li>
        <li>Provide the folder and the source material your agent needs.</li>
        <li>Copy the starter prompt from the skill page. Add the exact deliverable, constraints, and any decisions already made.</li>
        <li>Review the result against the skill’s quality checks. Ask for corrections against the original inputs.</li>
      </ol>
      <p>For a software release, provide the repo, the main user journey, and the environment where the agent may run tests. For a creative workflow, provide the permitted source material and specify the output format.</p>
      <h2>Review the maturity label</h2>
      <p>A candidate has collection metadata and review cases. A verified skill needs recorded comparative evaluation. A passing repository check establishes structural validity. Use the skill’s review notes to judge the actual output.</p>
    </>
  ),
  installing: (
    <>
      <h2>Download and extract</h2>
      <p>Choose <strong>Download skill</strong> on a skill page. Extract the archive and keep <code>SKILL.md</code> alongside the bundled resources so its relative links work. You can also <a href={collectionDownload} download>download the full collection</a>.</p>
      <h2>Provide it as a folder</h2>
      <p>If your agent accepts skill directories, follow that agent’s instructions for its skill location and copy the entire extracted folder there. If it accepts project or attachment files, make the folder available and ask it to read <code>SKILL.md</code> before starting.</p>
      <p>For an instructions-only workflow, use the copy action on the skill page. Include relevant supporting files separately if your agent can only accept pasted text.</p>
      <h2>Export from a local checkout</h2>
      <p>From the repository root, use Python 3.10 or newer. The following exports the Pulsecut candidate to <code>dist/pulsecut</code>.</p>
      <pre><code>python press.py export pulsecut dist --preview</code></pre>
      <p>Change <code>pulsecut</code> to the skill’s folder name. The exporter requires a fresh destination and filters review material. The hosted ZIP is assembled from the skill’s published resources.</p>
      <h2>Check tool requirements</h2>
      <p>Skill files contain instructions and may include helpers. Read the prerequisites before running them locally. For example, Pulsecut’s audio helper uses NumPy and FFmpeg. The Skillpress website publishes the files for use in your own environment.</p>
    </>
  ),
  contributing: (
    <>
      <h2>Start from a workflow you’ve used</h2>
      <p>Write down the trigger, inputs, decisions, dependencies, outputs, and failure handling. Include a worked example and a case where the skill should stay out of scope. Use sanitized fixtures with permission for public distribution.</p>
      <pre><code>{"python press.py new my-skill engineering\npython press.py index\npython press.py check"}</code></pre>
      <h2>Prepare the public package</h2>
      <p>Use <code>metadata.json</code> for optional website details and an explicit <code>publicFiles</code> list of supporting resources. Keep the name and description in <code>SKILL.md</code> and the review status and version in <code>review.json</code>. Candidate and verified skills appear in the public catalog.</p>
      <p>Use a lowercase, hyphenated folder name and slash-separated paths relative to the skill folder. Review records, evaluation evidence, and caches are excluded from the ZIP. Keep secrets, personal media, and private traces out of the repository.</p>
      <p>Optional metadata supports a starter prompt, tags, inputs, outputs, requirements, limitations, and related skill slugs. Only supply a release date when it is documented. Add a preview only when the asset is approved for public distribution and included in <code>publicFiles</code>.</p>
      <h2>Validate the work</h2>
      <pre><code>{"python -m pip install numpy\npython -m unittest discover -s tests -v\nnpm ci\nnpm run build"}</code></pre>
      <p>Open the built skill page and extract its ZIP. Check that the archive includes every file used by the instructions. Follow the <a href="https://github.com/Anish-2005/skillpress/blob/main/docs/PLAN.md">evaluation guide</a> before proposing a verified status. Include validation results in your pull request.</p>
    </>
  ),
};
