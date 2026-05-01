// Structure for a node in the adjacency list
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Structure for the adjacency list
class List {
    constructor() {
        this.head = null;
    }
}

// Structure for the graph
class Graph {
    constructor(vertices) {
        this.vertices = vertices;
        this.array = new Array(vertices).fill().map(() => new List());
    }
}

// Function to add an edge to the graph
function addEdge(graph, src, dest) {
    let newNode = new Node(dest);
    newNode.next = graph.array[src].head;
    graph.array[src].head = newNode;
}

// Function to perform Depth
// First Search (DFS) from a given vertex
function DFS(graph, vertex, visited) {
    visited[vertex] = true;
    console.log(vertex);

    let currentNode = graph.array[vertex].head;
    while (currentNode) {
        let adjacentVertex = currentNode.data;
        if (!visited[adjacentVertex]) {
            DFS(graph, adjacentVertex, visited);
        }
        currentNode = currentNode.next;
    }
}

// Function to perform DFS traversal
// from a given vertex in a specified order
function DFSTraversal(graph, order) {
    let visited = new Array(graph.vertices).fill(false);
    for (let i = 0; i < order.length; i++) {
        if (!visited[order[i]]) {
            DFS(graph, order[i], visited);
        }
    }
}

// Main function
function main() {
    let vertices = 4;
    let graph = new Graph(vertices);

    addEdge(graph, 2, 0);
    addEdge(graph, 0, 2);
    addEdge(graph, 1, 2);
    addEdge(graph, 0, 1);
    addEdge(graph, 3, 3);
    addEdge(graph, 1, 3);

    let order = [2, 0, 1, 3];

    console.log("Following is Depth First Traversal (starting from vertex 2):");
    DFSTraversal(graph, order);
}

// Invoke the main function
main();
