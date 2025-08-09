// ====== PART 2: JavaScript Functions with Parameters & Return Values ======

// Global variable (for scope demonstration)
let animationCount = 0;

// Function with parameters & return value
function calculateAnimationDuration(baseTime, multiplier) {
    return baseTime * multiplier;
}

// Function to trigger box animation
function triggerBoxAnimation(elementId) {
    const box = document.getElementById(elementId);
    box.classList.add("animate");

    // Remove animation class after animation ends
    setTimeout(() => {
        box.classList.remove("animate");
    }, calculateAnimationDuration(500, 4)); // Uses function with return value
}

// Function demonstrating local vs global scope
function increaseAnimationCount() {
    let localCount = 1; // Local variable
    animationCount += localCount; // Modify global variable
    console.log(`Animation triggered ${animationCount} times`);
}

// ====== PART 3: DOM Event Listeners to Trigger CSS Animations ======

// Animate Box Button
document.getElementById("animateBtn").addEventListener("click", () => {
    triggerBoxAnimation("animateBox");
    increaseAnimationCount();
});

// Modal Logic with smooth fade
const modal = document.getElementById("modal");
document.getElementById("openModalBtn").addEventListener("click", () => {
    modal.classList.remove("hide");
    modal.classList.add("show");
});
document.getElementById("closeModalBtn").addEventListener("click", () => {
    modal.classList.remove("show");
    modal.classList.add("hide");
    setTimeout(() => { modal.style.display = "none"; }, 500);
});
