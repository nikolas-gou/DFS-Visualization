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

/* ==================== VISUALIZATION ==================== */

const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");
// Define the points
const [xStart, xMid, xEnd] = [200, 350, 500];
const [yStart, yMid, yEnd] = [100, 200, 300];

// Vertex positions
const vertexPositions = [
    { x: xStart, y: yStart },
    { x: xEnd, y: yStart },
    { x: xMid, y: yMid },
    { x: xStart, y: yEnd },
    { x: xEnd, y: yEnd },
];

// Graph state
let graph = null;
let visited = [];
let currentVertex = -1;
let traversalOrder = [];
let isRunning = false;

// Initialize graph
function initGraph() {
    graph = new Graph(5);

    addEdge(graph, 0, 1);
    addEdge(graph, 0, 2);
    addEdge(graph, 0, 3);
    addEdge(graph, 2, 3);
    addEdge(graph, 2, 4);
}

// Draw the graph
function drawGraph() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges first
    for (let i = 0; i < graph.vertices; i++) {
        let currentNode = graph.array[i].head;
        while (currentNode) {
            const start = vertexPositions[i];
            const end = vertexPositions[currentNode.data];

            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.strokeStyle = "#00d4ff";
            ctx.lineWidth = 3;
            ctx.stroke();

            currentNode = currentNode.next;
        }
    }

    // Draw vertices
    for (let i = 0; i < graph.vertices; i++) {
        const pos = vertexPositions[i];

        // Determine color based on state
        let fillColor = "#444";
        let strokeColor = "#666";
        let glowColor = "transparent";

        if (visited[i]) {
            fillColor = "#00d4ff";
            strokeColor = "#00a8cc";
            glowColor = "#00d4ff";
        } else if (currentVertex === i) {
            fillColor = "#ffd700";
            strokeColor = "#ffed4a";
            glowColor = "#ffd700";
        }

        // Draw glow effect
        if (glowColor !== "transparent") {
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 35, 0, Math.PI * 2);
            ctx.fillStyle = glowColor + "40";
            ctx.fill();
        }

        // Draw vertex circle
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 25, 0, Math.PI * 2);
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw vertex number
        ctx.fillStyle = "#fff";
        ctx.font = "bold 20px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(i.toString(), pos.x, pos.y);
    }
}

// Async DFS with visualization delay
async function DFSVisualize(graph, vertex, visited) {
    visited[vertex] = true;
    currentVertex = vertex;
    traversalOrder.push(vertex);

    // Update result display
    document.getElementById("result").textContent = traversalOrder.join(" → ");

    // Redraw and wait
    drawGraph();
    await sleep(1000);

    let currentNode = graph.array[vertex].head;
    while (currentNode) {
        let adjacentVertex = currentNode.data;
        if (!visited[adjacentVertex]) {
            await DFSVisualize(graph, adjacentVertex, visited);
        }
        currentNode = currentNode.next;
    }

    currentVertex = -1;
    drawGraph();
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Run DFS
async function runDFS() {
    if (isRunning) return;

    isRunning = true;
    const startVertex = parseInt(document.getElementById("startVertex").value);

    visited = new Array(graph.vertices).fill(false);
    traversalOrder = [];
    currentVertex = -1;

    document.getElementById("result").textContent = "Running...";

    await DFSVisualize(graph, startVertex, visited);

    document.getElementById("result").textContent = traversalOrder.join(" → ");
    isRunning = false;
}

// Reset
function reset() {
    visited = new Array(5).fill(false);
    traversalOrder = [];
    currentVertex = -1;
    document.getElementById("result").textContent = "";
    drawGraph();
}

document.getElementById("runBtn").addEventListener("click", runDFS);
document.getElementById("resetBtn").addEventListener("click", reset);

initGraph();
drawGraph();
