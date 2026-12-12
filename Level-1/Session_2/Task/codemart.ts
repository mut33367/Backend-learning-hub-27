/*
 * Part 0 - The Buggy JavaScript
 *
 * 
 * 
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(items: {price: number, quantity: number}[], discount: number) {
//     let total = 0;
//     for (let i = 0; i < items.length; i++) {
//         total += items[i].price * items[i].quantity; 
//     }
//     return total - discount;
// } // function is commented out after part 4e
// const order = {
//     customer: "Layla",
//     items: [
//         { price: "250 EGP", quantity: 2 },
//         { price: 100, quantity: 1 }
//     ]
// }
// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending"|"shipped"|"delivered"|"cancelled";

function canCancelOrder(status: OrderStatus): boolean {
    if (status === "pending" || status === "shipped")
        return true;
    return false;
}
// canCancelOrder("refunded"); 
// Argument of type '"refunded"' is not assignable to parameter of type 'OrderStatus'.

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [aisle:number, shelf:number];

let whb:WarehouseBin = [4, 12];
console.log(whb);

// let faulty:WarehouseBin = [12, "A"]; 
// Error: Type 'string' is not assignable to type 'number'.

// ============================================================
// Part 4 - Products and Orders
// ============================================================

// a) Interfaces //
interface Product {
    id: string,
    name: string,
    price: number,
    costPrice: number
}
interface OrderItem {
    product: Product,
    quantity: number
}

interface Order {
    id: string,
    customer: string,
    items: OrderItem[],
    status: OrderStatus,
    shippedAt?: string,
    readonly createdAt: string
}

// b) Create some data //

let p1: Product = {
    id: "101",
    name: "Ahmed Tea Mango",
    price: 120,
    costPrice: 120
}

let item1: OrderItem = {
    product: p1,
    quantity: 3
}

let pendingOrder: Order = {
    id: "1",
    customer: "Layla",
    items: [item1],
    status: "pending",
    createdAt: new Date().toISOString()
}

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);

// pendingOrder.status = "refunded"
// Error: Type '"refunded"' is not assignable to type 'OrderStatus'.

// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01";
// Error: Cannot assign to 'createdAt' because it is a read-only property.

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0) {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].product.price * items[i].quantity; 
    }
    return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

// it's too late to ask about this part so here's 2 implementations(?)
// this one iterates over some catalog (array of products)
function findProductById(id:string|number, list:Product[]): Partial<Product> {
        if (typeof id === "number") id = String(id);
        for (let i = 0; i < list.length; i++) 
            if (id === list[i].id) return list[i];
        let empty:Partial<Product> = {name: "Not Found"}
        return empty;
}
let catalog = [p1];
console.log(findProductById("101", catalog));
console.log(findProductById(101, catalog));
console.log(findProductById("102", catalog));

// // this one iterates over an order's items
// function findProductById(id:string|number, list:OrderItem[]): Partial<Product> {
//         if (typeof id === "number") id = String(id);
//         for (let i = 0; i < list.length; i++) 
//             if (id === list[i].product.id) return list[i].product;
//         let empty:Partial<Product> = {name: "Not Found"}
//         return empty;
// }
// console.log(findProductById("101", pendingOrder.items));
// console.log(findProductById(101, pendingOrder.items));
// console.log(findProductById("102", pendingOrder.items));

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(arr:T[]): T|void {
    if (arr.length == 0) return;
    return arr[0];
}

let str:String[] = ["Hi", "Bye"];
let empty:String[] = [];

console.log(getFirst(pendingOrder.items));
console.log(getFirst(str));
console.log(getFirst(empty));

interface ApiResponse<T> {
  data: T;
  message: string;
}

let OrderResponse:ApiResponse<Order> = {
    data: pendingOrder,
    message: "Order Found"
}

let ProductResponse:ApiResponse<Product> = {
    data: p1,
    message: "Product Found"
}

// let FaultyResponse:ApiResponse<Order> = {
//     data: "Hello",
//     message: ""
// }
// Error: Type 'string' is not assignable to type 'Order'.

console.log(OrderResponse);
console.log(ProductResponse);

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id"|"name">;
type ProductUpdate = Readonly<Pick<Product, "id">> & Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

let nextId = 102;
function createProduct(input: NewProduct): Product {
    return {...input, id: String(nextId++)};
}

function updateProduct(product: Product, changes: ProductUpdate): Product {
    let updated:Product = {...product, ...changes};
    return updated;
}

function toPublicProduct(product: Product): PublicProduct {
    return {
        id: product.id,
        name: product.name,
        price: product.price
    };
}

let test:Product = createProduct({
    name: "Ahmed Tea Peach",
    price: 120,
    costPrice: 100
});

let updateTest:Product = updateProduct(test, {
    id: test.id,
    name: "Ahmed Tea raspberry"
});

let publicTest:PublicProduct = toPublicProduct(test);
// console.log(publicTest.costPrice);
// Error: Property 'costPrice' does not exist on type 'PublicProduct'.

console.log("Test: ", test);
console.log("updated Test: ", updateTest);
console.log("public Test: ", publicTest);