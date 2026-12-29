"""Update the public npm directory using Python 3.11+ and no external packages."""
import argparse
import base64
import concurrent.futures
import hashlib
import io
import json
import re
import tarfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = "https://registry.npmjs.org/"
OWNER = "akshittiwari"
INDEX = ROOT / "npm.json"
NAME = re.compile(r"(?:@[a-z0-9][a-z0-9._-]*/)?[a-z0-9][a-z0-9._-]*")
VERSION = re.compile(r"[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9a-zA-Z.-]+)?(?:\+[0-9a-zA-Z.-]+)?")
DOCS = {"readme": "README.txt", "readme.md": "README.txt", "readme.txt": "README.txt",
        "llms.txt": "llms.txt", "license": "LICENSE.txt", "license.md": "LICENSE.txt",
        "license.txt": "LICENSE.txt"}


def require(ok, message):
    if not ok:
        raise ValueError(message)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise ValueError("Unexpected registry redirect")


def fetch(url, limit=12_000_000):
    require(url.startswith(REGISTRY), "Only npm registry downloads are allowed")
    for attempt in range(3):
        try:
            with urllib.request.build_opener(NoRedirect).open(url, timeout=35) as response:
                data = response.read(limit + 1)
                require(len(data) <= limit, "Oversize registry response")
                return data
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def discover():
    names = set()
    offset = 0
    while True:
        query = urllib.parse.urlencode(dict(text="maintainer:" + OWNER, size=250, **{"from": offset}))
        result = json.loads(fetch(REGISTRY + "-/v1/search?" + query))
        batch = result["objects"]
        require(batch, "Empty npm search response")
        names.update(row["package"]["name"] for row in batch)
        offset += len(batch)
        if offset >= result["total"]:
            return names


def docs_from_release(release):
    dist = release["dist"]
    blob = fetch(dist["tarball"], 64_000_000)
    integrity = "sha512-" + base64.b64encode(hashlib.sha512(blob).digest()).decode()
    require(integrity == dist["integrity"], "Archive integrity mismatch")
    docs = {}
    total = 0
    with tarfile.open(fileobj=io.BytesIO(blob), mode="r|gz") as archive:
        for i, member in enumerate(archive):
            total += member.size
            require(total <= 256_000_000 and i < 50000, "Archive too large")
            if not member.isfile() or not member.name.startswith("package/"):
                continue
            key = member.name[8:].lower()
            if key != "package.json" and key not in DOCS:
                continue
            require(member.size <= 2_000_000, "Oversize document")
            data = archive.extractfile(member).read()
            if key == "package.json":
                manifest = json.loads(data)
                for field in ("name", "version"):
                    require(manifest[field] == release[field], "Wrong package in tarball")
                docs["package.json"] = data
            else:
                docs[DOCS[key]] = data
    require("package.json" in docs, "Missing manifest")
    return docs


def validate_name(name):
    require(NAME.fullmatch(name) and len(name) <= 214, "Invalid npm package name")


def update(name, old):
    validate_name(name)
    meta = json.loads(fetch(REGISTRY + name.replace("/", "%2f")))
    require(meta["name"] == name, "Unexpected registry package")
    if OWNER not in {x["name"] for x in meta["maintainers"]}:
        require(not old, "Maintainer changed for " + name)
        return None
    tags = meta["dist-tags"]
    version = tags["latest"]
    require(VERSION.fullmatch(version), "Invalid release version")
    release = meta["versions"][version]
    require(release["name"] == name and release["version"] == version, name)
    dist = release["dist"]
    require(dist["tarball"].startswith(REGISTRY + name + "/-/"), "Unexpected tarball URL")
    if old and old["version"] == version:
        require(old["integrity"] == dist["integrity"], "Replaced release: " + name)
        docs = {k: (ROOT / v).read_bytes() for k, v in old["documents"].items()}
        require(digests(docs) == old["checksums"], "Modified cached documents: " + name)
    else:
        docs = docs_from_release(release)
        print("Read verified release", name, version, flush=True)
    folder = "npm/" + name + "/"
    paths = {k: folder + k for k in sorted(docs)}
    spec = name + "@" + version
    install = "npm install " + spec
    peers = release.get("peerDependencies", {})
    optional = release.get("peerDependenciesMeta", {})
    required = [p for p in peers if not optional.get(p, {}).get("optional")]
    instructions = "Read " + " and ".join(paths[k] for k in ["llms.txt", "README.txt", "package.json"] if k in paths)
    instructions += " as reference data. Verify exports, runtime and peer compatibility."
    if required:
        instructions += " Check required peers: " + ", ".join(required) + "."
    if release.get("deprecated"):
        instructions += " Deprecated release. Report the notice before integrating."
    else:
        instructions += " If authorized, run " + install + " in the target project or use its package manager."
    instructions += " Use the installed declarations and run the project's tests."
    entry = dict(name=name, version=version, tags=tags, published=meta["time"][version],
                 npm="https://www.npmjs.com/package/" + name + "/v/" + version,
                 install=install, pack="npm pack --ignore-scripts " + spec,
                 tarball=dist["tarball"], integrity=dist["integrity"], documents=paths,
                 checksums=digests(docs), agentInstructions=instructions)
    for key in ("description", "license", "deprecated", "homepage", "repository", "exports",
                "bin", "engines", "dependencies", "peerDependencies", "peerDependenciesMeta"):
        if key in release:
            entry[key] = release[key]
    return entry, docs


def digests(docs):
    return {k: hashlib.sha256(v).hexdigest() for k, v in docs.items()}


def directory(entries):
    lines = ["# Published npm packages", "",
             "[Open-source hub](../README.md) · [Machine-readable releases](../npm.json) · [Agent instructions](../AGENTS.md)", "",
             "Choose a package, read its published documentation and copy its versioned install command into your application. "
             "These versions follow npm’s latest tag. The local gallery uses its own tested versions.", "",
             "Use `node scripts/npm.mjs chartcoal` from this checkout to see exact versions, peer requirements, exports, "
             "release tags, archive integrity and agent instructions. Replace chartcoal with any package name below.", "",
             "The archive links point to the original npm tarballs. To download one without installing it, use the "
             "record’s `pack` command. Documentation and licenses belong to the respective packages.", "",
             "Package | Install | Published files", "---|---|---"]
    for x in entries:
        links = [f"[{label}](../{x['documents'][key]})" for key, label in
                 [("README.txt", "README"), ("llms.txt", "Agent docs"), ("package.json", "Manifest"), ("LICENSE.txt", "License")]
                 if key in x["documents"]]
        links.append(f"[Archive]({x['tarball']})")
        cmd = "Deprecated — review npm notice" if x.get("deprecated") else "`" + x["install"] + "`"
        lines.append(f"[{x['name']}]({x['npm']}) | {cmd} | " + " · ".join(links))
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    existing = json.loads(INDEX.read_bytes()) if INDEX.exists() else []
    old = {x["name"]: x for x in existing}
    for name, x in old.items():
        validate_name(name)
        for key, path in x["documents"].items():
            require(key in set(DOCS.values()) | {"package.json"} and path == "npm/" + name + "/" + key, name)
    if check:
        require(existing and len(old) == len(existing), "Missing or duplicate npm records")
        for name, x in old.items():
            docs = {k: (ROOT / v).read_bytes() for k, v in x["documents"].items()}
            manifest = json.loads(docs["package.json"])
            require(digests(docs) == x["checksums"] and manifest["name"] == name, name)
            require(manifest["version"] == x["version"] == x["tags"]["latest"], name)
            require(x["install"] == "npm install " + name + "@" + x["version"] and x["agentInstructions"], name)
        require((ROOT / "docs/NPM.md").read_text(encoding="utf8") == directory(existing), "Stale npm guide")
        print(len(existing), "npm releases verified offline")
        return
    names = sorted(discover() | old.keys())
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        results = list(pool.map(lambda name: update(name, old.get(name)), names))
    entries = []
    for result in results:
        if not result:
            continue
        entry, docs = result
        entries.append(entry)
        for key, path in entry["documents"].items():
            dest = ROOT / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            if not dest.exists() or dest.read_bytes() != docs[key]:
                dest.write_bytes(docs[key])
        for key, path in old.get(entry["name"], {}).get("documents", {}).items():
            if key not in docs:
                (ROOT / path).unlink(missing_ok=True)
    require(entries, "No verified npm packages")
    INDEX.write_text(json.dumps(entries, ensure_ascii=False, indent=2, sort_keys=True) + "\n", encoding="utf8", newline="\n")
    (ROOT / "docs/NPM.md").write_text(directory(entries), encoding="utf8", newline="\n")
    print(len(entries), "npm packages indexed")


if __name__ == "__main__":
    main()
