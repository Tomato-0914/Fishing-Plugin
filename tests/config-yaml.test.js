import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import YAML from "yaml"

const DEF_DIR = path.join(import.meta.dirname, "..", "config", "default_config")

// { ... } 里没加引号的值碰到「空格 + #」会被当成注释，连 } 一起吃掉，
// #钓鱼帮助 就因此整个打不开过。有 # 的值记得加引号
test("默认配置都能正常解析", () => {
  for (const file of fs.readdirSync(DEF_DIR).filter(f => /\.ya?ml$/i.test(f))) {
    const doc = YAML.parseDocument(fs.readFileSync(path.join(DEF_DIR, file), "utf8"))
    assert.deepEqual(doc.errors.map(e => e.message.split("\n")[0]), [], file)
  }
})
