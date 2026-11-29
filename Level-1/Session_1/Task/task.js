/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";
// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "308 Negra Arroyo Lane, Albuquerque, New Mexico, 87104.";
console.log(`type of hungerLevel: ${typeof(hungerLevel)}`); 
console.log(`type of isPizzaHot: ${typeof(isPizzaHot)}`); 
console.log(`type of deliveryAddress: ${typeof(deliveryAddress)}`); 
// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let orderTotal = "85";
orderTotal = Number(orderTotal);
let tip = 15;
orderTotal += true;
// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill = orderTotal + tip;
let minutesWaiting = 45 + 15;
console.log(`Is minutesWaiting Even? ${!(minutesWaiting % 2)}`);
// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
console.log(`${2 + 3 * 4 - 1} is likely 13`);
console.log(`${(2 + 3) * (4 - 1)} is likely 15`);
// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if (isPizzaHot && hungerLevel > 7) console.log("OPEN THE DOOR AND SPRINT");
else if (hungerLevel >= 5 && hungerLevel <= 7) console.log("Walk, you have dignity");
else console.log("Order sushi next time");
// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
// the expression (hungerLevel > 5) produces a boolean (true in this instance)
console.log(`hungerLevel is higher than 5? ${hungerLevel > 5}`);
// the statement performs an action based on the expression embedded 
// (in this instance, performs the first log)
if (hungerLevel > 5) console.log("the hungerLevel is higher than 5");
else console.log("he's not that hungry");
// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(`pizzaFlavor length is ${pizzaFlavor.length}`);
console.log(`i did${pizzaFlavor.includes("pepper")? "" : " NOT"} order pineapple`);
// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`Name: ${studentName}
    Pizza flavor: ${pizzaFlavor}
    Total: ${totalBill}
    Status: Waiting for ${minutesWaiting} minutes
    `);
// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings = ["margherita", "pepperoni", "veggie"];
const order = {
    customer: studentName,
    flavor: pizzaFlavor,
    isDelivered: false
};
// after pizza arrives
// order.isDelivered = true;
// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
// calculates the order total
function calculateTotal(pizzaPrice, pizzaTip) {
    return pizzaPrice + pizzaTip;
}
const arrowCalculateTotal = (pizzaPrice, pizzaTip) => pizzaPrice + pizzaTip;
console.log(calculateTotal(orderTotal, tip));
console.log(arrowCalculateTotal(orderTotal, tip));
console.log("Same:", calculateTotal(orderTotal, tip) == arrowCalculateTotal(orderTotal, tip));
// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {
    console.log(`Delivering to ${stops[i]}...`);
    if (stops[i] == "Ahmed") break;
}
// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================
// done
// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕