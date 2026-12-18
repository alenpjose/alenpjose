import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { publishedArticles } from "../content/writing.ts";

const host = "127.0.0.1";
const port = 43117;
const baseUrl = `http://${host}:${port}`;

async function waitForServer(server, logs) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`next start exited before becoming ready:\n${logs()}`);
    }

    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await delay(250);
  }

  throw new Error(`next start did not become ready:\n${logs()}`);
}

test("static Next.js portfolio routes", { timeout: 90_000 }, async () => {
  let output = "";
  const nextBin = fileURLToPath(
    new URL("../scripts/serve-export.mjs", import.meta.url),
  );
  const server = spawn(
    process.execPath,
    [nextBin],
    {
      cwd: new URL("..", import.meta.url),
      env: { ...process.env, NODE_ENV: "production", PORT: String(port) },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  server.stdout.on("data", (chunk) => {
    output += chunk;
  });
  server.stderr.on("data", (chunk) => {
    output += chunk;
  });

  try {
    await waitForServer(server, () => output);

    const routes = new Map([
      ["/", "I run production and build the systems behind it"],
      ["/work", "Additive manufacturing operations"],
      ["/work/additive-application-judgment", "The printer alone does not determine"],
      ["/work/production-workflow-control", "Leading a manufacturing ERP rollout"],
      ["/work/maintenance-error-traceability", "scan a QR code"],
      ["/work/production-leadership", "Planning a mixed build"],
      ["/work/slip-maker", "Llama 3.2"],
      ["/projects", "Ideas I’m testing"],
      ["/projects/utilityops-readiness", "synthetic work-order examples"],
      ["/projects/rolodex", "record text, links, PDFs"],
      ["/about", "For the love of learning"],
      ["/twin.md", "This is an AI representation"],
      ["/llms.txt", "Professional profile"],
      ["/robots.txt", "OAI-SearchBot"],
      ["/sitemap.xml", "https://alenpjose.ca/twin.md"],
      ["/google4320e5646f442af9.html", "google-site-verification: google4320e5646f442af9.html"],
    ]);
    if (publishedArticles.length) {
      routes.set("/writing", "Writing");
      for (const { slug } of publishedArticles) routes.set(`/writing/${slug}`, "← Writing");
    }

    const pages = (await readdir(new URL("../out/", import.meta.url), { recursive: true }))
      .map((path) => path.replaceAll("\\", "/"))
      .filter((path) => path.endsWith(".html") && !["404.html", "_not-found.html"].includes(path))
      .map((path) => path === "index.html" ? "/" : routes.has(`/${path}`) ? `/${path}` : `/${path.slice(0, -5)}`);
    assert.deepEqual(new Set(pages), new Set([...routes.keys()].filter((route) => !route.includes(".") || route.endsWith(".html"))), "Every exported HTML route must be registered");

    for (const [route, expectedText] of routes) {
      const response = await fetch(`${baseUrl}${route}`);
      assert.equal(response.status, 200, route);
      const expectedType = route === "/twin.md" ? /^text\/plain\b/i : route.endsWith(".txt") ? /^text\/plain\b/i : route.endsWith(".xml") ? /^(?:application|text)\/xml\b/i : /^text\/html\b/i;
      assert.match(response.headers.get("content-type") ?? "", expectedType);
      const html = await response.text();
      assert.match(html, new RegExp(expectedText, "i"), route);
      assert.doesNotMatch(html, /href=["']\/settings["']/i);
      assert.doesNotMatch(html, /four production staff/i);
    }

    const versionedProfile = await fetch(`${baseUrl}/twin.md?v=2`);
    assert.equal(versionedProfile.status, 200);
    assert.match(versionedProfile.headers.get("content-type"), /^text\/plain\b/i);
    assert.equal(await versionedProfile.text(), await (await fetch(`${baseUrl}/twin.md`)).text());

    const home = await (await fetch(baseUrl)).text();
    assert.ok(home.includes('href="/projects">Independent projects</a>'));
    assert.match(home, /href="\/resume.pdf" download="Alen Jose Resume.pdf">Download résumé<\/a>/);
    assert.match(home, /Production Manager · Toronto, Canada/);
    assert.match(home, /href="\/#contact"/);
    assert.match(home, /approximately 70,000 parts a year/);
    assert.match(home, /href="\/work\/production-leadership"/);
    const map = home.match(/<nav class="production-map".*?<\/nav>/s)?.[0];
    assert.ok(map);
    const destinations = [...map.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    const caseLinks = [...home.matchAll(/<a [^>]*href="(\/work\/[^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(caseLinks, [...new Set(destinations)], "Each case study should appear only once, in the diagram");
    assert.deepEqual(new Set(destinations), new Set([...routes.keys()].filter((path) => path.startsWith("/work/"))));
    for (const article of publishedArticles) {
      assert.ok(home.includes(`href="/writing/${article.slug}"`));
      const page = await (await fetch(`${baseUrl}/writing/${article.slug}`)).text();
      assert.ok(page.includes(article.title));
      for (const section of article.sections) {
        if (section.heading) assert.ok(page.includes(section.heading));
      }
    }

    const journey = ["Technical writing",
      "AI and automation on the shop floor", "An in-house ERP prototype", "Keeping order data local", "A live shift handover",
      "Career progression", "Professional profile · Beta"];
    let previous = -1;
    for (const label of journey) {
      const position = home.indexOf(label);
      assert.ok(position > previous, label);
      previous = position;
    }

    const erp = await (await fetch(`${baseUrl}/work/production-workflow-control`)).text();
    const dashboard = erp.indexOf('<figure class="dashboard-reconstruction"');
    const walkthroughCaption = erp.indexOf("<figcaption>Earlier workflow prototype.");
    const walkthrough = erp.indexOf("<video");
    const disclosures = erp.indexOf('<details class="case-evidence"');
    assert.match(erp, /At shift change, the next person needed to know/);
    assert.match(erp, /split a batch into separate shipments/);
    assert.ok(dashboard > erp.indexOf("I built a dashboard that pulls live job data"));
    assert.ok(dashboard < walkthroughCaption && walkthroughCaption < walkthrough && disclosures > walkthrough);

    const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    assert.equal(sitemap.includes("https://alenpjose.ca/writing</loc>"), publishedArticles.length > 0);
    for (const { slug } of publishedArticles) assert.ok(sitemap.includes(`https://alenpjose.ca/writing/${slug}</loc>`));
    if (!publishedArticles.length) {
      assert.doesNotMatch(home, /href="\/writing"/);
      assert.equal((await fetch(`${baseUrl}/writing`)).status, 404);
    }
    const { powderBedBuildsDraft } = await import("../content/drafts/powder-bed-builds.ts").catch((error) => {
      if (error.code !== "ERR_MODULE_NOT_FOUND") throw error;
      return {};
    });

    if (powderBedBuildsDraft) {
      assert.equal((await fetch(`${baseUrl}/writing/${powderBedBuildsDraft.slug}`)).status, 404);
      const exportDirectory = new URL("../out/", import.meta.url);
      const files = (await readdir(exportDirectory, { recursive: true })).filter((path) => /\.(?:html|js|txt|md|xml)$/.test(path));
      const draftText = [powderBedBuildsDraft.slug, powderBedBuildsDraft.title, powderBedBuildsDraft.takeaway, ...powderBedBuildsDraft.sections.flatMap(({ paragraphs }) => paragraphs ?? [])];
      for (const path of files) {
        const contents = await readFile(new URL(path.replaceAll("\\", "/"), exportDirectory), "utf8");
        for (const excerpt of draftText) assert.ok(!contents.includes(excerpt), `Draft content in ${path}`);
      }
    }

    const resume = await fetch(`${baseUrl}/resume.pdf`);
    assert.equal(resume.status, 200);
    assert.match(resume.headers.get("content-type") ?? "", /^application\/pdf\b/i);
    const resumeBytes = Buffer.from(await resume.arrayBuffer());
    assert.equal(resumeBytes.subarray(0, 5).toString(), "%PDF-");
    assert.deepEqual(resumeBytes, await readFile(new URL("../public/resume.pdf", import.meta.url)));

    const settings = await fetch(`${baseUrl}/settings`);
    assert.equal(settings.status, 404);

    const invalidWork = await fetch(`${baseUrl}/work/not-a-public-entry`);
    assert.equal(invalidWork.status, 404);

    const conceptDetail = await fetch(`${baseUrl}/projects/present`);
    assert.equal(conceptDetail.status, 404);
  } finally {
    server.kill();
  }
});
