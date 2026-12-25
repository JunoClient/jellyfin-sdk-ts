import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const { name, version } = JSON.parse(readFileSync("package.json", "utf8"));
const tag = `v${version}`;
const mode = process.argv[2];

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

async function publishedVersion() {
  const packagePath = encodeURIComponent(name).replace(/^%40/, "@");
  const url = `https://registry.npmjs.org/${packagePath}/${encodeURIComponent(version)}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `npm registry lookup failed for ${name}@${version}: HTTP ${response.status}`,
    );
  }

  return response.json();
}

try {
  const tagExists = git("tag", "--list", tag) === tag;

  switch (mode) {
    case "check": {
      const base = JSON.parse(
        git("show", `${process.env.BASE_SHA}:package.json`),
      );

      if (version === base.version) {
        throw new Error(
          "Bump the SDK version with npm version <patch|minor|major> --no-git-tag-version.",
        );
      }

      if (tagExists || (await publishedVersion())) {
        throw new Error(
          `${name}@${version} already has a Git tag or an npm publication. Choose a new version.`,
        );
      }

      break;
    }

    case "release":
      if (
        tagExists &&
        git("rev-parse", `${tag}^{commit}`) !== git("rev-parse", "HEAD")
      ) {
        throw new Error(`Tag ${tag} already points to another commit.`);
      }

      break;

    case "stage": {
      const tarball = process.env.TARBALL;
      const published = await publishedVersion();

      if (published) {
        const integrity = createHash("sha512")
          .update(readFileSync(tarball))
          .digest("base64");

        if (published.dist?.integrity !== `sha512-${integrity}`) {
          throw new Error(
            `${name}@${version} already exists on npm with a different tarball.`,
          );
        }

        console.log(
          `${name}@${version} is already published with the same tarball.`,
        );
        break;
      }

      const distTag = version.split("+")[0].includes("-") ? "next" : "latest";
      execFileSync(
        "npm",
        [
          "stage",
          "publish",
          `./${tarball}`,
          "--access",
          "public",
          "--tag",
          distTag,
        ],
        { stdio: "inherit" },
      );

      break;
    }

    default:
      throw new Error(`Unknown release command: ${mode}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
