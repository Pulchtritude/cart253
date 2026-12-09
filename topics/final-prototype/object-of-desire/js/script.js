/**
 * Model of Object of Desire
 * John Hanna
 * 
 * Object of Desire in Freudian Psychoanalysis
 */

"use strict";

let definition;

let mother = { // Will be a circle
    x: 0, // will be relative to mouseX
    y: 0, // will be relative to mouseY
    size: 100,
    color: "white",
    text: 'The "Mother"',
    velocity: {
        x: 2,
        y: 2,
    }
}

let subject = { // Will be a square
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

let desire = { // Will be a circle
    x: 500, // will be relative to mouseX
    y: 500, // will be mouseY
    size: 100,
    color: "red",
    text: 'Object of Desire',
    velocity: {
        x: 1,
        y: 1,
    }
}

let win = false;

function preload() {
    definition = createAudio('assets/sounds/object.mp3');
}
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(windowWidth, windowHeight);
    noCursor();
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(255);
    moveMother();
    moveDesire();
    winCheck();
    drawSubject();
    drawMother();
    drawDesire();
    checkOverlap();
    displayUI();
}

function drawSubject() {
    push();
    fill(subject.color);
    rect(mouseX, mouseY, subject.size);
    text(subject.text, mouseX, mouseY + 120);
    pop();
}

function drawDesire() {
    push();
    fill(desire.color);
    ellipse(desire.x, desire.y, desire.size);
    textAlign(CENTER, CENTER);
    text(desire.text, desire.x, desire.y + 70);
    pop();
}

function drawMother() {
    push();
    fill(mother.color);
    ellipse(mother.x, mother.y, mother.size);
    textAlign(CENTER, CENTER);
    fill(0);
    text(mother.text, mother.x, mother.y + 70);
    pop();
}

function moveMother() {
    mother.x = lerp(mother.x, mouseX + random(-100, 100), 0.01);
    mother.y = lerp(mother.y, mouseY + random(-100, 100), 0.01);
}

function moveDesire() {
    desire.x += desire.velocity.x;
    desire.y += desire.velocity.y;
}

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

function winState() {
    win = true;
}

function checkOverlap() {

    desire.velocity.x *= 0.99;
    desire.velocity.y *= 0.99;

    // If the mouse is in range it affects the circle objects in the model
    const d = dist(mouseX, mouseY, desire.x, desire.y);
    if (d < desire.size * 2) {
        // Change the desire object's velocity based on the mouse position 
        // desire object will run away from the mouse
        desire.velocity.x += (desire.x - mouseX) * 0.1;
        desire.velocity.y += (desire.y - mouseY) * 0.1;
    }
    // It be like bouncing and stuff, just the melancholic model :)
    // When desire hits the edge of the canvas, flip its velocity on that axis
    if (desire.x > windowWidth || desire.x < 0) {
        desire.velocity.x *= -1;
    }
    if (desire.y > windowHeight || desire.y < 0) {
        desire.velocity.y *= -1;
    }
}

function winCheck() {
    const d = dist(mouseX, mouseY, desire.x, desire.y);
    const subjectIsOverlapping = d < desire.size;

    if (subjectIsOverlapping) {
        winState();
        definition.play();
    }
}