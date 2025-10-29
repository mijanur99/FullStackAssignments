//  Create a JavaScript program that takes a regex pattern and a string as input. Write a function that not 
// only checks if there is a match but also extracts specific parts of the matched text using groups. Test the 
// function with patterns that include groups to capture different parts of a date (e.g., day, month, and year)  from a given string.






// Here’s a JavaScript program that demonstrates how to:

// Take a regex pattern and a string as input.

// Use capturing groups in regular expressions.

// Extract and return specific parts of a match — in this case, day, month, and year from a date string.

function extractDateParts(dateString, regexPattern) {
  const regex = new RegExp(regexPattern);
  const match = regex.exec(dateString);

  if (match) {
    return {
      fullMatch: match[0],
      day: match[1],
      month: match[2],
      year: match[3]
    };
  } else {
    return "No match found.";
  }
}

// 🧪 Test the function with different date formats
const inputString1 = "Today's date is 14-06-2025.";
const pattern1 = /(\d{2})-(\d{2})-(\d{4})/;  // Captures day-month-year

const inputString2 = "The event is on 2025/06/14.";
const pattern2 = /(\d{4})\/(\d{2})\/(\d{2})/; // Captures year/month/day

// Run tests
const result1 = extractDateParts(inputString1, pattern1);
const result2 = extractDateParts(inputString2, pattern2);

// Display Results
console.log("Test 1:", result1);
console.log("Test 2:", result2);


// 🧠 Explanation
// Regex Pattern 1: /(\d{2})-(\d{2})-(\d{4})/

// (\d{2}) → Captures two-digit day

// (\d{2}) → Captures two-digit month

// (\d{4}) → Captures four-digit year

// Regex Pattern 2: /(\d{4})\/(\d{2})\/(\d{2})/

// (\d{4}) → Year

// (\d{2}) → Month

// (\d{2}) → Day




// Note: The returned day, month, and year keys refer to group positions in the match — you can customize the labels depending on the pattern.