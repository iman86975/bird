// 1. Tell JavaScript to find the important elements on our webpage
const submitButton = document.getElementById('submit-btn');
const nameInput = document.getElementById('name-input');
const attendanceToggle = document.getElementById('attendance-toggle');
const attendeeList = document.getElementById('attendee-list');

// 2. Set up an event listener to wait for the user to click 'Submit RSVP'
submitButton.addEventListener('click', function() {
    
    // Get the exact text the user typed and remove extra spaces
    const enteredName = nameInput.value.trim();
    
    // Check if the user left the name box blank
    if (enteredName === "") {
        alert("Please enter your name before submitting!");
        return; // Stop the code right here if there is no name
    }

    // 3. Check the state of the toggle (true = Yes, false = No)
    const isAttending = attendanceToggle.checked;

    // If they selected 'No', we don't add them to the attendee list
    if (!isAttending) {
        alert("RSVP Received. Sorry you can't make it, " + enteredName + "!");
        nameInput.value = ""; // Clear the box for the next person
        return; // Stop the code here
    }

    // 4. Remove the "No one has RSVP'd yet" message if it's visible
    const emptyMessage = document.querySelector('.empty-msg');
    if (emptyMessage) {
        emptyMessage.remove();
    }

    // 5. Create a brand new list item (<li>) out of thin air
    const newAttendee = document.createElement('li');
    newAttendee.textContent = enteredName; // Set its text to the user's name

    // 6. Push that new list item onto our bulleted list in the HTML
    attendeeList.appendChild(newAttendee);

    // 7. Clean up: reset the name input field so the next person can type
    nameInput.value = "";
});