document.addEventListener('DOMContentLoaded', () => {
    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');
    const submitBtn = document.getElementById('submit-btn');
    const greetingMsg = document.getElementById('greeting-msg');

    submitBtn.addEventListener('click', () => {
        const first = firstNameInput.value.trim();
        const last = lastNameInput.value.trim();

        if (first === "" || last === "") {
            
            greetingMsg.textContent = "Error: Please fill in both fields.";
            greetingMsg.style.color = "#dc3545";
        } else {
            
            greetingMsg.textContent = "Hi " + first + " " + last;
            greetingMsg.style.color = "#28a745"; 
        }
    });
});