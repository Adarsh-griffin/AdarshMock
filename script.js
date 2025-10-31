document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('colorToggleButton');
    const body = document.body;
    const clickCountDisplay = document.getElementById('clickCount');
    let clickCounter = 0;

    function updateClickCount() {
        clickCounter++;
        clickCountDisplay.textContent = `Total Clicks: ${clickCounter}`;
    }

    toggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            toggleButton.textContent = 'Switch to Light Theme';
        } else {
            toggleButton.textContent = 'Switch to Dark Theme';
        }

        updateClickCount();
    });

    // Initialize button text
    if (body.classList.contains('dark-theme')) {
        toggleButton.textContent = 'Switch to Light Theme';
    } else {
        toggleButton.textContent = 'Switch to Dark Theme';
    }

});