/**
 * Rhizome
 * John Hanna
 * 
 * Deleuze's immanent space
 */

"use strict";

let song;

let nodes = [];

let plane = {
    x: 300,
    y: 700,
    w: 400,
    h: 200,
    text: 'Make a Rhizome: Spam "a" and "d" to add different hacceities, affects, speeds, longitudes and latitudes to the immanent space',
};

function preload() {
    song = createAudio('assets/sounds/heaven.mp3');
}

/**
 * Creates canvas and disables cursor when program window is focused
*/
function setup() {
    createCanvas(1000, 1000);
    noCursor();
    background(255);
}

/**
 * 
*/
function draw() {

    drawPlane();

    for (let node of nodes) {
        moveNode(node);
        drawNode(node);
    }
}

function drawPlane() {
    push();
    rect(plane.x, plane.y, plane.w, plane.h);
    fill("black");
    textSize(17.5);
    text(plane.text, plane.h - 200, plane.h + plane.y + 30);
    pop();
}

function drawNode(node) {
    push();
    noStroke();
    fill(node.color);
    ellipse(node.x, node.y, node.size);
    pop();
}

function moveNode(node) {
    node.y -= node.vy;
    node.x += node.vx;

    // The nodes are constrained to a funnel across the whole canvas 
    let r = node.size / 2

    // If the nodes hit the right or left wall of the plane,
    // which extends past the height of the plane,
    // then the node will bounce off that wall and continue moving. 
    if (node.x + r >= plane.w + plane.x || node.x - r <= plane.x) {
        node.vx *= -1;
    }
    // If the node hits the bottom wall/floor of the plane,
    // then the node will bounce off that wall and continue moving. 
    // The nodes are always afforded an infinite upward movement -- funnel baby!
    if (node.y - r > plane.y + plane.h) {
        node.vy *= -1;
    }
}

function createNode(direction) {
    // Velocity is a random value between the two chosen number below
    let velocity = random(0.001, 0.01);
    let node = {
        // Position and size 
        // using the 20 modifier will ensure that all nodes that get drawn
        // will be firmly within the bounds of the plane
        x: random(plane.x + 20, plane.x + plane.w - 20),
        y: random(plane.y + 20, plane.y + plane.h - 20),
        size: random(5, 20),
        // "vx" is a random value pulled from velocity variable and multipled by a direction function value
        // For example, if direction value is -1 (as you can see in the keyPressed function below),
        // then this random value is negative, forcing a "left" motion to the node applied
        vx: velocity * direction,
        // "vy" is a random value pulled from velocity variable
        // Based on moveNode function, nodes will always move upwards
        vy: velocity,
        // Fill
        color: color(random(255), random(255), random(255)),
    };
    return node;
}

function keyPressed(event) {
    // If player presses "a", a node is drawn @ a random location within the constraints of the createNode function
    // This node is pushed into the nodes array and moves upward and to the left based on moveNode function
    if (event.key === "a") {
        nodes.push(createNode(-1));
        song.play();
    }
    // If player presses "d", a node is drawn @ a random location within the constraints of the createNode function
    // This node is pushed into the nodes array and moves upward and to the right based on moveNode function
    else if (event.key === "d") {
        nodes.push(createNode(1));
        song.play();
    }
}

