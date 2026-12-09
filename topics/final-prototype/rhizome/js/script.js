/**
 * Rhizome
 * John Hanna
 * 
 * Deleuze's immanent space. 
 * Think about a city: so many things are just happening around us for the sake of it
 * That is what makes it an immanent space, a living space!
 */

"use strict";

/**
 * Defines a variable called song that will be used to the 
 * play the project's corresponding audio track called in preload
 */
let song;

/**
 * Defines an empty array through which various types of nodes get pushed into
 */
let nodes = [];

/**
 * Defines data for a plane object (rectangle)
 */
let plane = {
    // Position
    x: 300,
    y: 700,
    // Size
    w: 400,
    h: 200,
    text: 'Make a Rhizome: Spam "a" and "d" to add different hacceities, affects, speeds, longitudes and latitudes to the immanent space',
};

/**
 * Creates canvas and disables cursor when program window is focused
*/
function preload() {
    // Song is "Antennas to Heaven" by Godspeed You! Black Emperor
    song = createAudio('assets/sounds/heaven.mp3');
}

/**
 * Creates canvas and disables cursor when program window is focused
 * Background is drawn once: this is the secret ingredient :o
*/
function setup() {
    createCanvas(1000, 1000);
    noCursor();
    background(255);
}

/**
 * Draws the scene
*/
function draw() {

    drawPlane();
    // A "for of" loop is used to go through
    // all the nodes in the nodes array
    for (let node of nodes) {
        moveNode(node);
        drawNode(node);
    }
}

/**
 * Uses data from the plane variable for a plane function
*/
function drawPlane() {
    push();
    rect(plane.x, plane.y, plane.w, plane.h);
    fill("black");
    textSize(17.5);
    text(plane.text, plane.h - 200, plane.h + plane.y + 30);
    pop();
}

/**
 * Uses data from the node variable (found in createNode function) for a drawNode function
*/
function drawNode(node) {
    push();
    noStroke();
    fill(node.color);
    ellipse(node.x, node.y, node.size);
    pop();
}

/**
 * A function that explicitly defines the movement behavior of the nodes
*/
function moveNode(node) {

    // The nodes are constrained to a funnel across the whole canvas 
    node.y -= node.vy;
    node.x += node.vx;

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
        // Position and size:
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
    // Song also plays
    if (event.key === "a") {
        nodes.push(createNode(-1));
        song.play();
    }
    // If player presses "d", a node is drawn @ a random location within the constraints of the createNode function
    // This node is pushed into the nodes array and moves upward and to the right based on moveNode function
    // Song also plays
    else if (event.key === "d") {
        nodes.push(createNode(1));
        song.play();
    }
}

