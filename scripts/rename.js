const fs = require("fs");
const path = require("path");

const projectRoot = process.cwd();
const appDirName = path.basename(projectRoot);

const packageJsonPath = path.join(projectRoot, "package.json");

const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
pkg.name = appDirName.toLowerCase();

fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2));
console.log(`✅ package.json name set to: ${pkg.name}`);
