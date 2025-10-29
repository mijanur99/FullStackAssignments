// 2. The following is an array of 10 students ages:
// => const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];
//  Sort the array and find the min and max age
//  Find the median age(one middle item or two middle items divided by two
//  Find the average age(all items divided by number of items
//  Find the range of the ages(max minus min)
//  Compare the value of (min - average) and (max - average), use abs() method


const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];

// Sort the array
ages.sort((a, b) => a - b);

// Find min and max age
const minAge = ages[0];
const maxAge = ages[ages.length - 1];

// Find the median age
let median;
const mid = Math.floor(ages.length / 2);
if (ages.length % 2 === 0) {
    median = (ages[mid - 1] + ages[mid]) / 2;
} else {
    median = ages[mid];
}

// Find the average age
const sum = ages.reduce((acc, val) => acc + val, 0);
const average = sum / ages.length;

// Find the range of the ages
const range = maxAge - minAge;

// Compare (min - average) and (max - average) using abs()
const minDiff = Math.abs(minAge - average);
const maxDiff = Math.abs(maxAge - average);

console.log("Sorted ages:", ages);
console.log("Min age:", minAge);
console.log("Max age:", maxAge);
console.log("Median age:", median);
console.log("Average age:", average);
console.log("Range of ages:", range);
console.log("Min diff:", minDiff);
console.log("Max diff:", maxDiff);