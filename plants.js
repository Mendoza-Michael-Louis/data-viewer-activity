const plants = [
    { name: "Sunflower", daysSinceWater: 1, every: 2 },
    { name: "Rose", daysSinceWater: 2, every: 3 },
    { name: "Tulip", daysSinceWater: 3, every: 5 }
];

//destructuring the first plant
const { name, daysSinceWater, every } = plants[0];

console.log("First plant:", name, daysSinceWater, every)

//spread to add fourth plant
const updatedPlants = [
    ...plants,
    { name: "Lavender", daysSinceWater: 5, every: 6}
];

//map: get plant names
const names = updatedPlants.map((p) => p.name);

//filter: find thirsty plant
const thirsty = updatedPlants.filter(
    (p) => p.daysSinceWater >= p.every - 1
);

//reduce: calculate total days since watering
const total = updatedPlants.reduce(
    (sum, p) => sum + p.daysSinceWater, 0
);

//display
console.log("Plant names:", names)
console.log("Thirsty plants:", thirsty)
console.log("Total days:", total)