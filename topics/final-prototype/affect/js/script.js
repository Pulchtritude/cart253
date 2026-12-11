/**
 * Affect
 * John Hanna
 * 
 * Model of Affect
 * 
 * The impingement of one body on another, minus the impinging bodies. 
 * It cannot be abstract, though it may feel that way, 
 * because the language used to describe it is not concrete, nor is it singular.  
 */

"use strict";

/**
 * Defines data for a subject object
 */
const subjectBody = {
    x: 700,
    y: 400,
    size: 100,
    color: "blue",
    text: 'Subject Body',
    velocity: 0,
    alpha: 255,
};

/**
 * Defines data for an impinging object
 */
const impingingBody = {
    x: 300,
    y: 400,
    size: 100,
    color: "red",
    text: 'Impinging Body',
    velocity: 10,
    alpha: 255,
};

/**
 * Defines data for a extra body object
 */
const extraBody = {
    x: 450,
    y: 200,
    size: 100,
    color: "magenta",
    text: 'Extra Body',
    velocity: 0,
    alpha: 0,
};

let maxPosition = {
    x: 700,
};

let minPosition = {
    x: 300,
}

let instructions = {
    text: 'Affect: Press "d" repeatedly to impinge upon the body of the subject',
};

/**
 * Creates Canvas and sets alignments for text and shapes
*/
function setup() {
    createCanvas(1000, 1000);
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
}

/**
 * Draws the scene
 * Encompasses the animation framework and all three shapes in the program
 * Draws the background every frame
*/
function draw() {
    background(255);
    drawImpingement();
    drawBody(subjectBody);
    drawBody(impingingBody);
    drawBody(extraBody);
    drawText();
}

/**
 * Draws all the bodies using any data
 * that follows with the term (body)
*/
function drawBody(body) {

    // To have control over the alpha,
    // we have to corolate it with our fill value from the body variables 
    const c = color(body.color);
    c.setAlpha(body.alpha);

    push();
    noStroke();
    fill(c);
    rect(body.x, body.y, body.size);
    text(body.text, body.x, body.y + 70);
    pop();
}

/**
 * Defines a function that groups the textbox information to be called in draw
 * Instructions
 */
function drawText() {
    push();
    textSize(17.5);
    text(instructions.text, 500, 930);
    pop();
}

/**
 * A function that explicitly defines the movement behavior of the bodies
*/
function moveBody(body) {
    body.x += body.velocity;
    // Movement is contrained to the width of the subject body object
    body.x = constrain(body.x, minPosition.x, maxPosition.x);
}

/**
 * Our singular function of interaction
*/
function keyPressed(event) {
    // For once, we are "in control" of how quickly we are impinged upon
    if (event.key === "d") {
        moveBody(impingingBody);
    }
}

/**
 * A checkOverlap that manipulates alpha
*/
function drawImpingement() {
    // Distance is mapped between the positions of the impinging and subject bodies
    const d = dist(impingingBody.x, impingingBody.y, subjectBody.x, subjectBody.y);
    // Division of 5 ensures full overlap 
    const impingingBodyIsOverlapping = d < subjectBody.size / 5;

    // If impinging body is overlapping with the subject body,
    // the extra body will "come into being" a random rate
    // Randomness simulates "naturalness"
    if (impingingBodyIsOverlapping) {
        extraBody.alpha += random(0, 5);
    }

    // If extra body is fully visible, 
    // the subject and impinging bodies will fade away at a random rate
    // Randomness simulates "naturalness"
    if (extraBody.alpha >= 255) {
        subjectBody.alpha -= random(0, 1);
        impingingBody.alpha -= random(0, 1);
    }
}