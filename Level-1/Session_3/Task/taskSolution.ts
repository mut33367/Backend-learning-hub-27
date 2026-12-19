/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice() {
   console.log("Rice Starting");
   for (let i = 0; i < 5e7; i++) ;
   console.log("Rice Done");
}
// Non-blocking version
async function cookRiceAsync() {
   console.log("Rice Starting");
   setTimeout(console.log, 5000, "Rice Done");
}
// console.log("Am Farouk yells at the next customer");
// cookRice(); 
// // this one is done near instantanuously since modern computers are fast
// console.log("Am Farouk yells at the next customer");
// cookRiceAsync();
// // this takes a fixed amount of time, which makes him freeze mid-sentence 

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

// function orderRice(callback: (message: string)=> void) {
//    console.log("Calling the rice supplier...");

//    setTimeout(callback, 1000, "Rice Delivered");
// }

// orderRice((message) => {
//   console.log(message);
// });
// console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise((resolve, reject) => {
   setTimeout(resolve, 2000, "Order ready! 🍝");
});

koshariOrder
   .then((value) => console.log(value)) 
   .catch(()=>console.log("asfeen ya afandem"));

const sauceOrder = new Promise((resolve, reject) => {
   reject("We're out of da2a!");
});

sauceOrder
   .catch((ans) => console.log(ans));

// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

// /* 
//  * according to https://javascript.info/promise-basics
//  * promise resolve/reject takes only one parameter 
//  * (ignores other parameters if supplied with more than one)
//  * making an object type as a parameter for all promises
//  */
// type result = {
//    message: string,
//    item: string
// }

// function getRice(){
//    return new Promise<result>((resolve, reject) => {
//       let res: result = {
//          message: "Rice ready",
//          item: "White Rice"
//       }
//       setTimeout(resolve, 1000, res);
//    });
// }

// function getChickpeas(rice: string) {
//    return new Promise<result>((resolve: any, reject: any) => {
//       let chickpeas = "Kabuli chickpeas";
//       let res: result = {
//          message: "Chickpeas ready, rice was: " + rice,
//          item: chickpeas
//       };
//       setTimeout(resolve, 2000, res);
//    });
// }

// function getSauce(chickpeas:string) {
//    return new Promise<result>((resolve, reject) => {
//       let res: result = {
//          message: "Sauce added, previous: " + chickpeas,
//          item: "Classic Sauce"
//       }
//       setTimeout(resolve, 2000, res);
//    });
// }

// getRice()
//    .then((res) => {
//       console.log(res.message);
//       return getChickpeas(res.item!);
//    })
//    .then((res) => {
//       console.log(res.message);
//       return getSauce(res.item!);
//    })
//    .then((res) => console.log(res.message))
//    .catch(err => console.log(err))

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

// async function makeKoshari() {
//    try {
//       const riceRes = await getRice();
//       console.log(riceRes.message);
//       const chickRes = await getChickpeas(riceRes.item);
//       console.log(chickRes.message);
//       const sauceRes = await getSauce(chickRes.item);
//       console.log(sauceRes.message);
//    }
//    catch(err) {
//       console.error(err);
//    }  
// }

// makeKoshari();