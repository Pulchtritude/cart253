/**
 * Model of Object of Desire
 * John Hanna
 * 
 * Object of Desire in Freudian Psychoanalysis
 * 
 * Accompanied by Julian de Medieros by roughly 15 seconds
 */

"use strict";

/**
 * Defines a variable called "definition" that will be used to the 
 * play the project's corresponding audio track called in preload
 */
let definition;

/**
 * Defines data for a mother object (circle)
 */
let mother = {
    x: 0,
    y: 0,
    size: 100,
    color: "white",
    text: 'The "Mother"',
    velocity: {
        x: 2,
        y: 2,
    }
}

/**
 * Defines data for a subject object (rectangle)
 */
let subject = {
    x: undefined, // will be mouseX
    y: undefined, // will be mouseY
    size: 100,
    color: "blue",
    text: 'Subject Body (The Child)',
    velocity: {
        x: 2,
        y: 2,
    }
}

/**
 * Defines data for an object of desire (circle)
 */
let desire = {
    x: 500,
    y: 500,
    size: 100,
    color: "red",
    text: 'Object of Desire',
    velocity: {
        x: 1,
        y: 1,
    }
}


/**
 * A win variable that is used to calculate the project's current winstate. At start up, it is false
*/
let win = false;


let instructions = {
    text: 'Object of Desire: Try to attain to your object of desire // return to the mother',
};

/**
 * loads all relevent audio files
*/
function preload() {
    // Plays a "simple" defintion of Freud's Object of Desire
    // spoken by Julian de Medeiros
    definition = createAudio('assets/sounds/object.mp3');
}

/**
 * Creates canvas and disables cursor when program window is focused
*/
function setup() {
    createCanvas(windowWidth, windowHeight);
    noCursor();
}

/**
 * Draws the scene!
*/
function draw() {
    background(255);
    moveMother();
    moveDesire();
    winCheck();
    drawSubject();
    drawMother();
    drawDesire();
    drawText();
    checkOverlap();
    displayUI();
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
 * Uses data from the subject variable
*/
function drawSubject() {
    push();
    fill(subject.color);
    rect(mouseX, mouseY, subject.size);
    text(subject.text, mouseX, mouseY + 120);
    pop();
}

/**
 * Uses data from the desire variable
*/
function drawDesire() {
    push();
    fill(desire.color);
    ellipse(desire.x, desire.y, desire.size);
    textAlign(CENTER, CENTER);
    text(desire.text, desire.x, desire.y + 70);
    pop();
}

/**
 * Uses data from the mother variable
*/
function drawMother() {
    push();
    fill(mother.color);
    ellipse(mother.x, mother.y, mother.size);
    textAlign(CENTER, CENTER);
    fill(0);
    text(mother.text, mother.x, mother.y + 70);
    pop();
}

/**
 * Uses data from the mother variable to define movement
*/
function moveMother() {
    mother.x = lerp(mother.x, mouseX + random(-100, 100), 0.01);
    mother.y = lerp(mother.y, mouseY + random(-100, 100), 0.01);
}

/**
 * Uses data from the mother variable to define movement
*/
function moveDesire() {
    desire.x += desire.velocity.x;
    desire.y += desire.velocity.y;
}

/**
 * A function that when called,
 * creates a win screen
*/
function displayUI() {

    let displayText = 'You "Win!"';

    if (win) {
        push();
        textSize(48);
        textStyle(BOLD);
        textAlign(CENTER, CENTER);
        text(displayText, width / 2, height / 3);
        pop();
    }
}

/**
 * A function that when called,
 * makes win variable true
*/
function winState() {
    win = true;
}

/**
 * A function that when called,
 * checks overlap to manipulate the movement behavior
 * of the object of desire
*/
function checkOverlap() {

    // Friction baby wooooo!
    desire.velocity.x *= 0.99;
    desire.velocity.y *= 0.99;

    // If the mouse is in range it affects the object of desire
    const d = dist(mouseX, mouseY, desire.x, desire.y);
    if (d < desire.size * 2) {
        // Change the object of desire's velocity based on the mouse position. 
        // Object of desire will run away from the mouse
        desire.velocity.x += (desire.x - mouseX) * 0.1;
        desire.velocity.y += (desire.y - mouseY) * 0.1;
    }
    // It be like bouncing and stuff, just the melancholic model :)
    // When object of desire hits the edge of the canvas, flip its velocity on that axis
    if (desire.x > windowWidth || desire.x < 0) {
        desire.velocity.x *= -1;
    }
    if (desire.y > windowHeight || desire.y < 0) {
        desire.velocity.y *= -1;
    }
}

/**
 * A function that when called,
 * checks overlap check if winState can be triggered
*/
function winCheck() {

    // If the mouse is in range it triggers the winState
    const d = dist(mouseX, mouseY, desire.x, desire.y);
    const subjectIsOverlapping = d < desire.size;

    // if the player can properly catch the object of desire, 
    // they win
    // and they are presented with a defintion of the concept
    if (subjectIsOverlapping) {
        // You "win", 
        // and the defintion of the 
        winState();
        definition.play();
    }
}