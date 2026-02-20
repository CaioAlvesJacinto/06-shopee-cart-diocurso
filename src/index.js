import addItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const myCart = [];

console.log("Welcome to your Shopee Cart!");

const item1 = await addItem("Shirt", 49.90, 1);
const item2 = await addItem("Pants", 79.90, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
// await cartService.deleteItem(myCart, 2);
await cartService.removeItem(myCart, item1);
await cartService.listItems(myCart);
await cartService.calculateTotal(myCart);

// await cartService.deleteItem(myCart, item1.name);

