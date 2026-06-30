import createItem from "./services/item.js";
import {addItem, removeItem, deleteItem, calculateTotal, displayCart} from "./services/cart.js";

const myCart = [];
const myWishlist = [];

console.log ('Bem-vindo ao carrinho de compras da Shopee!');

const item1 = await createItem('Camiseta', 100, 2);
const item2 = await createItem('Calça', 100, 1);

await addItem(myCart, item1);
await addItem(myCart, item2);
await removeItem(myCart, 'Camiseta');

console.log(item1.subtotal(myCart)); // 100
console.log(item2.subtotal(myCart)); // 100

await displayCart(myCart);