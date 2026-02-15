document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('coin-display');
    const plusBtn = document.getElementById('plus-btn');
    const minusBtn = document.getElementById('minus-btn');
    
    let coins = 1;

    plusBtn.addEventListener('click', () => {
        coins++;
        display.textContent = coins;
    });

    minusBtn.addEventListener('click', () => {
        
        if (coins > 1) {
            coins--;
            display.textContent = coins;
        } else {
            
            display.style.transform = "scale(1.1)";
            display.style.color = "#dc3545";
            setTimeout(() => {
                display.style.transform = "scale(1)";
                display.style.color = "#2b7be4";
            }, 200);
        }
    });
});