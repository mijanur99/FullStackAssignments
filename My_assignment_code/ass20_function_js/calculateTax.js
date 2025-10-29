
//❓❓❓❓ Write a JavaScript function called calculateTax that takes an income as an argument and returns the amount of tax to be paid.
//  Use a closure to handle different tax rates based on income ranges.
//  Test the function with various incomes.



function calculateTax() {
    // Closure with tax rate logic
    return function(income) {
        let rate;
        if (income <= 50000) {
            rate = 0.1; // 10%
        } else if (income <= 100000) {
            rate = 0.2; // 20%
        } else {
            rate = 0.3; // 30%
        }
        return income * rate;
    };
}

const taxCalculator = calculateTax();

console.log("Tax on 40000:", taxCalculator(40000));   // 10% of 40000 = 4000
console.log("Tax on 75000:", taxCalculator(75000));   // 20% of 75000 = 15000
console.log("Tax on 150000:", taxCalculator(150000)); // 30% of 150000 = 45000