document.addEventListener('DOMContentLoaded', () => {
    
    const correctDoor = Math.floor(Math.random() * 3) + 1;
    
    const buttons = document.querySelectorAll('.door-btn');
    const resultMsg = document.getElementById('door-result');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const userSelection = parseInt(button.getAttribute('data-door'));

            if (userSelection === correctDoor) {
                resultMsg.textContent = "Success! You found the right door! 🎉";
                resultMsg.style.color = "#28a745";
                button.style.background = "#28a745";
            } else {
                resultMsg.textContent = "Error: Wrong door! Try again. ❌";
                resultMsg.style.color = "#dc3545";
                button.style.background = "#dc3545";
            }
            
            buttons.forEach(btn => btn.disabled = true);
        });
    });
});