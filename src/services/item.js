// USER CASES: ITENS
// Listar os itens disponíveis
// Adicionar um item
// Remover um item (qtd)
// Deletar um item

// USER CASES: Listar os itens disponíveis
async function listAvailableItems() { }

// USER CASES: Adicionar um item
async function addItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    }
}

// USER CASES: Remover um item (qtd)
async function removeItem(name, quantity) { }

// USER CASES: Deletar um item
async function deleteItem(name) { }

export default addItem;