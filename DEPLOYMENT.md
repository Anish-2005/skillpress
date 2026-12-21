# Deploy Skillpress

The application, documentation, and generated ZIPs ship together in one Next.js project. The intended production domain is `skills.anishseth.in`.

## Local setup

From the repository root, use Node.js 22.18 or newer with npm.

~~~sh
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). For the production build, stop the dev server and run:

~~~sh
npm run build
npm start
~~~

The build validates skill metadata and generates ZIPs. The site requires no environment variables, database, or API keys.

## Vercel project configuration

1. In the authorized Vercel account, select **Add New → Project** and import [Anish-2005/skillpress](https://github.com/Anish-2005/skillpress).
2. Set the Framework Preset to **Next.js** and leave Root Directory at the repository root. Use Node.js 22.x.
3. Use the generated defaults or set Install Command to `npm ci` and Build Command to `npm run build`. Leave Output Directory at the Next.js default.
4. Set the production branch to `main`. Deploy and open the URL Vercel assigns to the project.
5. Smoke-test the skill index, a skill detail page, individual and collection ZIP downloads, and the documentation before assigning the custom domain.

[Vercel Git integration](https://vercel.com/docs/git)

## Connect skills.anishseth.in

1. In the Skillpress project, open **Settings → Domains** and add `skills.anishseth.in` to **Production**.
2. In BigRock DNS for `anishseth.in`, add the record shown by Vercel for the host `skills`. Vercel’s current instruction for this project is an **A** record pointing to `76.76.21.21`. If the Domains page later specifies a project-specific **CNAME**, use that target instead. DNS forms that require a full name accept `skills.anishseth.in`.
3. Add the verification TXT record using the name and value shown by Vercel if the project requests one.
4. Wait for the domain panel to show valid DNS and a certificate. Keep the existing portfolio project and DNS records for its names as configured.
5. Confirm `https://skills.anishseth.in` serves the expected Skillpress deployment over HTTPS. Open `/skills/inkframe`, extract its ZIP, and check `/sitemap.xml` and `/robots.txt` against the production origin.

[Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) · [Vercel DNS verification](https://vercel.com/docs/domains/set-up-custom-domain)

## Redeploy and roll back

A commit pushed to the configured production branch triggers a new deployment. Use the Vercel **Deployments** menu to redeploy an existing revision when repeating a build, or open a pull request to check an update on a Preview URL before merging.

For a failed production release, select the last healthy, eligible production deployment and choose **Instant Rollback**, then recheck the primary routes and downloads on the custom domain. After testing a fix, promote a healthy deployment to resume automatic assignment of the production domain.

[Vercel rollback and recovery](https://vercel.com/docs/instant-rollback)

## Publish a new skill

Create it with `python press.py new my-skill engineering`, complete the instructions and review cases, and ensure the optional metadata lists each supporting file intended for public distribution. Candidate and verified entries appear automatically. Update the collection index and add a changelog entry when appropriate. Run the [repository checks](README.md#contribute-a-workflow), push the change, and test the built download on the next deployment.
