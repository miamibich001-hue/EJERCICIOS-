let a = 4;
let b = 5;

console.log("--- ANTES ---");
console.log(`A vale: ${a}`);
console.log(`B vale: ${b}`);

[a, b] = [b, a];

console.log("\n--- DESPUÉS ---");
console.log(`A vale: ${a}`);
console.log(`B vale: ${b}`);