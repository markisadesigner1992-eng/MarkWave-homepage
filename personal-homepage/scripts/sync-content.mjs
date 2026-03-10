import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(process.cwd(), "..");
const siteRoot = process.cwd();
const postsDirectory = path.join(siteRoot, "site/content/posts");
const contentMapPath = path.join(siteRoot, "site/config/content-map.json");
const moduleDefinitionsPath = path.join(
  siteRoot,
  "site/config/module-definitions.json",
);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function parseScalar(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }

  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed
      .slice(1, -1)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return trimmed;
}

function parseFrontmatter(raw) {
  if (!raw.startsWith("---\n")) {
    return { data: {}, content: raw };
  }

  const endMarker = raw.indexOf("\n---\n", 4);
  if (endMarker === -1) {
    return { data: {}, content: raw };
  }

  const frontmatterBlock = raw.slice(4, endMarker);
  const content = raw.slice(endMarker + 5);
  const data = {};
  let currentKey = null;

  for (const line of frontmatterBlock.split("\n")) {
    if (!line.trim()) {
      continue;
    }

    if (line.startsWith("  - ") || line.startsWith("- ")) {
      if (!currentKey) {
        continue;
      }

      const item = line.replace(/^\s*-\s*/, "").trim();
      if (!Array.isArray(data[currentKey])) {
        data[currentKey] = [];
      }
      data[currentKey].push(item);
      continue;
    }

    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      currentKey = null;
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1);
    data[key] = parseScalar(value);
    currentKey = key;
  }

  return { data, content };
}

function stringifyFrontmatter(data, content) {
  const lines = ["---"];

  for (const [key, value] of Object.entries(data)) {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push(`${key}: []`);
        continue;
      }

      lines.push(`${key}:`);
      for (const item of value) {
        lines.push(`  - ${item}`);
      }
      continue;
    }

    lines.push(`${key}: ${value ?? ""}`);
  }

  lines.push("---", "", content.trim(), "");
  return lines.join("\n");
}

function extractTitle(filePath, frontmatterData) {
  if (typeof frontmatterData.title === "string" && frontmatterData.title.trim()) {
    return frontmatterData.title.trim();
  }

  return path.basename(filePath, path.extname(filePath));
}

function cleanupDirectory(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }

  for (const file of fs.readdirSync(dir)) {
    fs.unlinkSync(path.join(dir, file));
  }
}

function toArray(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean).map(String);
  }

  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function resolveCategory(frontmatterData, moduleId, moduleDefinitions) {
  const frontmatterCategory = frontmatterData.categories || frontmatterData.category;

  if (typeof frontmatterCategory === "string" && frontmatterCategory.trim()) {
    return frontmatterCategory.trim();
  }

  const moduleDefinition = moduleDefinitions.modules.find((item) => item.id === moduleId);
  return moduleDefinition?.name ?? "未分类";
}

function main() {
  const contentMap = readJson(contentMapPath);
  const moduleDefinitions = readJson(moduleDefinitionsPath);

  ensureDir(postsDirectory);
  cleanupDirectory(postsDirectory);

  const manifest = [];

  for (const source of contentMap.sources) {
    const absoluteSourcePath = path.join(repoRoot, source.file);

    if (!fs.existsSync(absoluteSourcePath)) {
      console.warn(`Skip missing file: ${source.file}`);
      continue;
    }

    const raw = fs.readFileSync(absoluteSourcePath, "utf8");
    const { data, content } = parseFrontmatter(raw);
    const title = source.title || extractTitle(absoluteSourcePath, data);
    const summary = source.summary || "";
    const tags = source.tags?.length ? source.tags : toArray(data.tags);
    const publishDate = source.publishDate || data.publishDate || data.date || "";
    const category = resolveCategory(data, source.module, moduleDefinitions);

    const nextMarkdown = stringifyFrontmatter({
      title,
      summary,
      category,
      tags,
      publishDate,
      sourceFile: source.file,
    }, content);

    const targetPath = path.join(postsDirectory, `${source.slug}.md`);
    fs.writeFileSync(targetPath, nextMarkdown);

    manifest.push({
      slug: source.slug,
      title,
      category,
      publishDate,
      sourceFile: source.file,
      module: source.module,
    });
  }

  fs.writeFileSync(
    path.join(siteRoot, "site/content/manifest.json"),
    JSON.stringify(manifest, null, 2),
  );

  console.log(`Synced ${manifest.length} posts into personal-homepage/site/content/posts`);
}

main();
