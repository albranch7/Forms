       // JavaScript code for form validation
	   // Prevent form from submitting
       // 1. Retrieve the input field and form elements
       let myForm = document.getElementById('myForm');
       let myInput = document.getElementById('inputField');
       // Event Listener
       myForm.addEventListener('submit', function(event) {
       // Retrieve the input field value
        let inputValue = myInput.value;
       // Regular expression pattern for alphanumeric input
        let alphanumericRegex = /^[a-zA-Z0-9]+$/;
       // Check if the input value matches the pattern
        if (alphanumericRegex.test(inputValue)) {
        // Valid input: display confirmation and submit the form
        alert("Success! Your input '" + inputValue + "' is valid and submitted.");
        } else {
        // Invalid input: display error message
        alert("Error: Input must be alphanumeric (letters and numbers only).");
        event.preventDefault()
        }
        });