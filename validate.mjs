import { ok } from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { isDeepStrictEqual } from "node:util"

const SERVER = "https://mcp.notane.app/mcp"
const REPOSITORY = "https://github.com/vaalslabs/notane-plugin"

function read(path) {
  ok(existsSync(path), `Missing ${path}`)
  return readFileSync(path, "utf8")
}

function json(path) {
  const source = read(path)
  try {
    return JSON.parse(source)
  } catch {
    throw new Error(`Invalid JSON in ${path}`)
  }
}

const servers = (path, expected) =>
  ok(isDeepStrictEqual(json(path).mcpServers, { notane: expected }), `${path}: use only the public Notane server and let the app handle OAuth`)

const standard = json("plugin.json")
for (const path of ["plugin.json", ".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
  const manifest = json(path)
  ok(manifest.name === "notane" && manifest.repository === REPOSITORY, `${path}: check the name and repository`)
  ok(manifest.description === standard.description && manifest.version === standard.version, `${path}: match plugin.json's description and version`)
}
const gemini = json("gemini-extension.json")
ok(gemini.name === "notane" && gemini.version === standard.version && gemini.description === standard.description, "gemini-extension.json: match plugin.json")

servers("mcp.json", { type: "streamable-http", url: SERVER })
servers(".mcp.json", { type: "http", url: SERVER })
servers("gemini-extension.json", { httpUrl: SERVER })

for (const path of [".claude-plugin/marketplace.json", ".cursor-plugin/marketplace.json", ".agents/plugins/marketplace.json"]) {
  const market = json(path)
  ok(market.name === "notane-plugin" && market.plugins?.length === 1, `${path}: name the marketplace and list one plugin`)
  const [entry] = market.plugins
  ok(entry.name === "notane" && (entry.source.path ?? entry.source) === "./", `${path}: point Notane at the repository root`)
}

ok(readdirSync("skills").filter(name => !name.startsWith(".")).length === 1, "Ship one skill")
const parts = /^---\n([\s\S]*?)\n---\n([\s\S]+)$/.exec(read("skills/notane/SKILL.md").replaceAll("\r\n", "\n"))
ok(parts && parts[2].trim(), "Include skill metadata and instructions")
ok(/^name: notane$/m.test(parts[1]) && /^description: \S.+$/m.test(parts[1]), "Name and describe the Notane skill")

ok(read("assets/icon.svg").trimStart().startsWith("<svg "), "Include the SVG mark")
ok(readFileSync("assets/icon.png").subarray(1, 4).toString() === "PNG", "Include the PNG mark")

console.log("Static checks passed for every app's manifest, the MCP server, the skill and the icons.")
