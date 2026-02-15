(function(){
    const MAX_LEVEL = 6;
    let stackCount = 1; 

    const badge = document.getElementById('stack-badge');
    const text = document.getElementById('level-text');
    const btn = document.getElementById('level-up-btn');

    function updateUI(){
        
        badge.textContent = stackCount;

        if(stackCount >= MAX_LEVEL){
            btn.disabled = true;
            btn.textContent = 'Max Level';
            text.innerHTML = 'You have reached the <strong>maximum level</strong>.';
        } else {
            btn.disabled = false;
            btn.textContent = 'Level Up';
            text.innerHTML = 'You are currently on level 3. Click <em>Level Up</em> to increase your level (maximum 6).';
        }
    }

    btn.addEventListener('click', function(){
        if(stackCount < MAX_LEVEL){
            stackCount += 1;
            updateUI();
        }
    });

    updateUI();
    
})();