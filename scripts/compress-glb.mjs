// Draco-compress assets/base.glb -> public/aivora-emblem.glb
// Run: node scripts/compress-glb.mjs
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { draco, prune, dedup } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { mkdirSync } from "node:fs";

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "draco3d.decoder": await draco3d.createDecoderModule(),
    "draco3d.encoder": await draco3d.createEncoderModule(),
  });

const doc = await io.read("assets/base.glb");
await doc.transform(dedup(), prune(), draco());
mkdirSync("public", { recursive: true });
await io.write("public/aivora-emblem.glb", doc);
console.log("wrote public/aivora-emblem.glb");
