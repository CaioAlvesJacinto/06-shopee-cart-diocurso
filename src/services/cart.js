// Quais ações meu carrinho pode fazer?
// Adicionar um item
// Remover um item (qtd)
// Deletar um item
// Listar os itens do carrinho
// Limpar o carrinho
// Calcular o total do carrinho

// USER CASES: Adicionar um item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}

// USER CASES: Remover um item do carrinho
async function removeItem(userCart, item) {

    const indexFound = userCart.findIndex((p) => p.name === item.name);

    if (indexFound === -1) {
        console.log("Item não encontrado no carrinho.");
        return;
    }

    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
        return;
    }
}

// USER CASES: Deletar um item do carrinho
async function deleteItem(userCart, index) {

    const removedIndex = index - 1; // Ajusta o índice para corresponder à posição do item na lista

    if (index >= 0 && index < userCart.length) {
        userCart.splice(removedIndex, 1);
    }
}

// USER CASES: Listar os itens do carrinho
async function listItems(userCart) {
    console.log("Itens no carrinho:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$${item.price} x ${item.quantity} (Subtotal: R$${item.subtotal()})`);
    });
}

// USER CASES: Limpar o carrinho
async function clearCart(userCart) {

}

// USER CASES: Calcular o total do carrinho
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`Total do carrinho: ${result}`);
}

export {
    addItem,
    removeItem,
    deleteItem,
    listItems,
    clearCart,
    calculateTotal
};