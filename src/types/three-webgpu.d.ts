// The Liquid Glass runtime (controls/glass/runtime.ts) expects three's WebGPU and TSL entry points
// untyped; three ships no types of its own, and @types/three is stricter than that code is written for.
declare module "three/webgpu";
declare module "three/tsl";
