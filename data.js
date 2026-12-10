
const plants = [
    { name: "Rose", daysSinceWater: 2, every: 3 },
    { name: "Sunflower", daysSinceWater: 4, every: 5 },
    { name: "Cactus", daysSinceWater: 6, every: 10 },
    { name: "Tulip", daysSinceWater: 3, every: 4 },
    { name: "Orchid", daysSinceWater: 1, every: 7 }
];

// QUESTION 1: What are the names of all plants?
const plantNames = plants.map((p) => p.name);

// QUESTION 2: Which plants need watering?
const thirstyPlants = plants.filter(
    (p) => p.daysSinceWater >= p.every - 1
);

// QUESTION 3: What is the total number of days since all plants were watered?
const totalDays = plants.reduce(
    (sum, p) => sum + p.daysSinceWater, 0
);

// Display results
console.log("=== PlantPal Plant Records ===");

console.log("\n1. All Plant Names:");
console.log(plantNames);

console.log("\n2. Plants That Need Watering:");
console.log(thirstyPlants.map((p) => p.name));

console.log("\n3. Total Days Since Watering:");
console.log(totalDays);


const plant = [
    { name: "Rose", daysSinceWater: 2, every: 3 },
    { name: "Sunflower", daysSinceWater: 4, every: 5 },
    { name: "Cactus", daysSinceWater: 6, every: 10 },
    { name: "Tulip", daysSinceWater: 3, every: 4 },
    { name: "Orchid", daysSinceWater: 1, every: 7 }
];

// Add a computed column: Days Left Before Watering
const report = plants.map((plant) => ({
    ...plant,
    daysLeft: plant.every - plant.daysSinceWater
}));

// Display the mini report
console.log("=== PlantPal Plant Care Report ===");
console.table(report);
