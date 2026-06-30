//ações que meu carrinho pode realizar

//casos de uso

//adicionar item
async function addItem(userCart, item){
    userCart.push(item);
}
//remover item
async function removeItem(userCart, name){
    //1. Encontrar o índice do item no carrinho
    const indexFound = userCart.findIndex((p) => p.name === name);
    //2. Caso não encontre o item, retornar uma mensagem de erro
    if (indexFound === -1) {
        console.log(`O item ${name} não foi encontrado no carrinho.`);
        return;
    }
    //3. Caso o item for > 1, decrementar a quantidade do item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }
    //4. Caso a quantidade seja 1, deletar o item do carrinho
    await deleteItem(userCart, name);
}
//deletar item
async function deleteItem(userCart, name){
    const index = userCart.findIndex(item => item.name === name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
}
async function calculateTotal(userCart){
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(result);
};

async function displayCart(userCart){
    console.log('Itens no carrinho:');
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - Preço: ${item.price} - Quantidade: ${item.quantity} - Subtotal: ${item.subtotal()}`);
    });
}
export { addItem, removeItem, deleteItem, calculateTotal, displayCart };