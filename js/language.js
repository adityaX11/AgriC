// Language switching functionality
let currentLanguage = 'en';

// Language data object
const languageData = {
    en: {
        langText: 'हिंदी',
        langCode: 'hi'
    },
    hi: {
        langText: 'English',
        langCode: 'en'
    }
};

// Function to switch language
function switchLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    
    // Update language button text
    const langTextElement = document.getElementById('langText');
    if (langTextElement) {
        langTextElement.textContent = languageData[currentLanguage].langText;
    }
    
    // Update document language
    document.documentElement.lang = currentLanguage;
    
    // Update all elements with data attributes
    updatePageContent();
    
    // Update tips if on homepage
    if (document.getElementById('dailyTip')) {
        displayTip(currentLanguage);
    }
    
    // Update calendar content if on calendar page
    if (document.getElementById('monthSelect')) {
        updateCalendarContent();
    }
    
    // Update crop content if on crop guide page
    if (document.getElementById('cropGrid')) {
        updateCropContent();
    }
    
    // Update pest content if on pest page
    if (document.getElementById('pestGrid')) {
        updatePestContent();
    }
}

// Function to update page content based on language
function updatePageContent() {
    const elements = document.querySelectorAll('[data-en][data-hi]');
    
    elements.forEach(element => {
        if (currentLanguage === 'en') {
            element.textContent = element.getAttribute('data-en');
        } else {
            element.textContent = element.getAttribute('data-hi');
        }
    });
}

// Function to update calendar content
function updateCalendarContent() {
    const monthSelect = document.getElementById('monthSelect');
    const monthTitle = document.getElementById('monthTitle');
    
    if (monthSelect && monthTitle) {
        const selectedMonth = monthSelect.value;
        const monthNames = {
            en: ['January', 'February', 'March', 'April', 'May', 'June', 
                 'July', 'August', 'September', 'October', 'November', 'December'],
            hi: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 
                 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर']
        };
        
        monthTitle.textContent = monthNames[currentLanguage][selectedMonth - 1];
        
        // Update dropdown options
        const options = monthSelect.querySelectorAll('option');
        options.forEach((option, index) => {
            option.textContent = monthNames[currentLanguage][index];
        });
    }
}

// Function to update crop content
function updateCropContent() {
    // This will be handled by crops.js
    if (typeof updateCropDisplay === 'function') {
        updateCropDisplay(currentLanguage);
    }
}

// Function to update pest content
function updatePestContent() {
    // This will be handled by pests.js
    if (typeof updatePestDisplay === 'function') {
        updatePestDisplay(currentLanguage);
    }
}

// Initialize language functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener to language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', switchLanguage);
    }
    
    // Set initial language
    currentLanguage = 'en';
    document.documentElement.lang = 'en';
    
    // Update initial content
    updatePageContent();
}); 