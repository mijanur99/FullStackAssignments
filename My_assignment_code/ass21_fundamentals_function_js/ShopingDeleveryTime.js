//  You are building a shipping application. Write a program that takes the type of package ("standard", 
// "express", or "overnight") and uses a switch statement to calculate and print the estimated delivery time 
// based on the package type. For example, "standard" might take 3-5 days, "express" 1-2 days, and 
// "overnight" would be delivered the next day.




// Here’s a simple JavaScript program that simulates a shipping application. 
// It takes a package type as input and uses a switch statement to calculate and print the estimated delivery time.


function getDeliveryEstimate(packageType) {
  let deliveryTime;

  switch (packageType.toLowerCase()) {
    case "standard":
      deliveryTime = "Estimated delivery: 3-5 business days.";
      break;

    case "express":
      deliveryTime = "Estimated delivery: 1-2 business days.";
      break;

    case "overnight":
      deliveryTime = "Estimated delivery: Next business day.";
      break;

    default:
      deliveryTime = "Invalid package type. Please choose standard, express, or overnight.";
  }

  console.log(deliveryTime);
}

// 🧪 Test the function
getDeliveryEstimate("standard");   // Output: 3-5 business days
getDeliveryEstimate("express");    // Output: 1-2 business days
getDeliveryEstimate("overnight");  // Output: Next business day
getDeliveryEstimate("priority");   // Output: Invalid package type



// 🧠 How it works
// The input packageType is converted to lowercase using .toLowerCase() to handle case-insensitive input (like "Express" or "EXPRESS").

// The switch statement selects the appropriate estimated delivery time based on the type.

// If the type doesn't match any known option, a default message is shown.