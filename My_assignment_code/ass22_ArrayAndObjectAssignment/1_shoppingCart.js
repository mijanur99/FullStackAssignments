// 1. In the following shopping cart add, remove, and edit items
// => const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey']
//  add 'Meat' in the beginning of your shopping cart if it has not been already added.
//  add Sugar at the end of you shopping cart if it has not been already added.
//  remove 'Honey' if you are allergic to honey.
//  modify Tea to 'Green Tea'


const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];

// Add 'Meat' at the beginning if not already present
if (!shoppingCart.includes('Meat')) {
    shoppingCart.unshift('Meat');
}

// Add 'Sugar' at the end if not already present
if (!shoppingCart.includes('Sugar')) {
    shoppingCart.push('Sugar');
}

// Remove 'Honey' if allergic
const allergicToHoney = true;
if (allergicToHoney) {
    const honeyIndex = shoppingCart.indexOf('Honey');
    if (honeyIndex !== -1) {
        shoppingCart.splice(honeyIndex, 1);
    }
}

// Modify 'Tea' to 'Green Tea'
const teaIndex = shoppingCart.indexOf('Tea');
if (teaIndex !== -1) {
    shoppingCart[teaIndex] = 'Green Tea';
}

console.log(shoppingCart);
// Output: [ 'Meat', 'Milk', 'Coffee', 'Green Tea',