import { daysLeft } from "./careUtils.js";

const plant = {
    name: "Rose",
    daysSinceWater: 2,
    every: 3
};

console.log(`Plant: ${plant.name}`);
console.log(`Days left before watering: ${daysLeft(plant)}`);
