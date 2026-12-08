/**
 * Rhizome
 * John Hanna
 * 
 * Deleuze's immanent space
 */

"use strict";

let nodes = [];

let plane = {
    x: 300,
    y: 700,
    w: 400,
    h: 200,
};

/**
 * Creates canvas and disables cursor when program window is focused
*/
function setup() {
    createCanvas(1000, 1000);
    noCursor();
}

/**
 * 
*/
function draw() {
    background(255);
    drawPlane();

    for (let node of nodes) {
        moveNode(node);
        drawNode(node);
    }
}

function drawPlane() {
    push();
    rect(plane.x, plane.y, plane.w, plane.h);
    pop();
}

function drawNode(node) {
    push();
    fill(node.color);
    ellipse(node.x, node.y, node.size);
    pop();
}

function moveNode(node) {
    node.y -= node.velocity;
    // node.x += node.velocity;
}

function createNode() {
    let node = {
        // Position and size 
        // using the 20 modifier will ensure that all nodes that get drawn
        // will be firmly within the bounds of the plane
        x: random(plane.x + 20, plane.x + plane.w - 20),
        y: random(plane.y + 20, plane.y + plane.h - 20),
        size: 12,
        // Variable movement
        velocity: random(0.0000001, 0.1),
        // Fill
        color: color(random(255), random(255), random(255)),
    }
    return node;
}

function mousePressed() {
    nodes.push(createNode());
}


