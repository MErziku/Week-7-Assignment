// ==============================================
// JavaScript Functionality Demonstrations
// ==============================================

// GLOBAL SCOPE: Variables declared outside any function
const globalVar = "I'm a global variable";

// Function demonstrating parameters and return values
function calculateSquare(number) {
    // LOCAL SCOPE: Variables declared inside a function
    const squared = number * number;
    return squared; // Returning a value
}

// Function to demonstrate animation triggers
function toggleAnimations(action) {
    const elements = {
        bounce: document.getElementById('bounce'),
        rotate: document.getElementById('rotate'),
        fade: document.getElementById('fade')
    };
    
    // Using a parameter to determine action
    if (action === 'start') {
        elements.bounce.classList.add('animate-bounce');
        elements.rotate.classList.add('animate-rotate');
        elements.fade.classList.add('animate-fade');
    } else if (action === 'stop') {
        elements.bounce.classList.remove('animate-bounce');
        elements.rotate.classList.remove('animate-rotate');
        elements.fade.classList.remove('animate-fade');
    }
}

// Function demonstrating variable scope
function demonstrateScope() {
    // LOCAL SCOPE: This variable is only accessible within this function
    const localVar = "I'm a local variable";
    
    // BLOCK SCOPE: Using let for block-scoped variable
    if (true) {
        let blockScopedVar = "I'm block-scoped (let)";
        var functionScopedVar = "I'm function-scoped (var)";
        
        // This will work because var is function-scoped
        console.log("Inside block:", functionScopedVar);
        
        // This will work because we're still in the same block
        console.log("Inside block:", blockScopedVar);
    }
    
    // This will work - var is accessible throughout the function
    console.log("Outside block:", functionScopedVar);
    
    // This would cause an error - let is block-scoped
    // console.log("Outside block:", blockScopedVar);
    
    return {
        global: globalVar,    // Accessing global variable
        local: localVar       // Returning local variable
    };
}

// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
    // ==============================================
    // Animation Control Event Listeners
    // ==============================================
    
    // Start animations button
    document.getElementById('start-animations').addEventListener('click', function() {
        // Calling function with parameter
        toggleAnimations('start');
    });
    
    // Stop animations button
    document.getElementById('stop-animations').addEventListener('click', function() {
        // Calling function with parameter
        toggleAnimations('stop');
    });
    
    // ==============================================
    // Calculate Square Event Listener
    // ==============================================
    
    document.getElementById('calculate').addEventListener('click', function() {
        // Get input value
        const input = document.getElementById('number-input');
        const number = parseFloat(input.value);
        
        // Validate input
        if (isNaN(number)) {
            document.getElementById('result').textContent = "Please enter a valid number!";
            return; // Early return if invalid
        }
        
        // Call function and use return value
        const squared = calculateSquare(number);
        
        // Display result
        document.getElementById('result').textContent = 
            `The square of ${number} is ${squared}`;
    });
    
    // ==============================================
    // Scope Demonstration Event Listener
    // ==============================================
    
    document.getElementById('scope-test').addEventListener('click', function() {
        // Call function that demonstrates scope
        const scopeResults = demonstrateScope();
        
        // Display results
        document.getElementById('scope-output').textContent = 
            `Global: ${scopeResults.global}, Local: ${scopeResults.local}`;
    });
});