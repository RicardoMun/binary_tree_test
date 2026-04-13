
class Node {
    constructor(valor) {
        this.valor = valor;
        this.left = null;
        this.right = null;
    }
}

class binaryTree {
    constructor() {
        this.root = null;
    }

    insert(valor) {

        const newNode = new Node(valor);

        if (!this.root) { //Base Case
            this.root = newNode;
            return;
        }
        this.insertNode(this.root, newNode); //If there is already a root
    }

    insertNode(actualNode, newNode) { //Use recursion to insert nodes

        // If the node already exists then ignore it
        if (actualNode.valor === newNode.valor) {
            return;
        }else if (newNode.valor > actualNode.valor) {
            if (!actualNode.right) {
                actualNode.right = newNode
            } else {
                this.insertNode(actualNode.right, newNode)
            }
        } else if (newNode.valor < actualNode.valor) {
            if (!actualNode.left) {
                actualNode.left = newNode
            } else {
                this.insertNode(actualNode.left, newNode)
            }

        }
    }

    search(valor) {
        return this.searchNode(this.root, valor)
    }

    searchNode(actualNode, valor) { // Recursion to search nodes

        // If there are no nodes
        if (!actualNode) {
            return false
        }

        if (valor === actualNode.valor) { // If found at the current node position
            return true
        } else if (valor > actualNode.valor) {
            return this.searchNode(actualNode.right, valor);
        } else {
            return this.searchNode(actualNode.left, valor);
        }
    }

    inOrder(nodo = this.root, result = []) {
        if (nodo) {
            this.inOrder(nodo.left, result); 
            result.push(nodo.valor); 
            this.inOrder(nodo.right, result); 
        }
        return result;
    }

    preOrder(nodo = this.root, result = []) {
        if (nodo) {
            result.push(nodo.valor); 
            this.preOrder(nodo.left, result); 
            this.preOrder(nodo.right, result); 
        }
        return result;
    }

    postOrder(nodo = this.root, result = []) {
        if (nodo) {
            this.postOrder(nodo.left, result);
            this.postOrder(nodo.right, result); 
            result.push(nodo.valor);
        }
        return result;
    }

}

const bst = new binaryTree();

bst.insert(5);
bst.insert(3);
bst.insert(12);
bst.insert(2);
bst.insert(4);
bst.insert(9);
bst.insert(14);
bst.insert(8);
bst.insert(13);
bst.insert(11);
bst.insert(19);

console.log("Nodo busqueda: ", bst.search(1));
console.log("In order: ", bst.inOrder());
console.log("Pre order: ", bst.preOrder());
console.log("Post order: ", bst.postOrder())