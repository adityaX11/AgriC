// Sustainable Farming Tips Array
const sustainableTips = [
    {
        en: "Collect rainwater for irrigation to conserve water and reduce costs",
        hi: "पानी बचाने और लागत कम करने के लिए सिंचाई के लिए बारिश का पानी इकट्ठा करें"
    },
    {
        en: "Use cow dung as natural compost to improve soil fertility",
        hi: "मिट्टी की उर्वरता बढ़ाने के लिए गोबर को प्राकृतिक खाद के रूप में उपयोग करें"
    },
    {
        en: "Plant marigold flowers near crops to repel pests naturally",
        hi: "कीटों को प्राकृतिक रूप से दूर रखने के लिए फसलों के पास गेंदे के फूल लगाएं"
    },
    {
        en: "Water plants early morning or evening to reduce evaporation",
        hi: "वाष्पीकरण कम करने के लिए सुबह या शाम को पौधों को पानी दें"
    },
    {
        en: "Rotate crops yearly to prevent soil depletion and pest buildup",
        hi: "मिट्टी की कमी और कीटों के जमाव को रोकने के लिए सालाना फसलें बदलें"
    },
    {
        en: "Use neem oil spray for natural pest control without chemicals",
        hi: "रसायनों के बिना प्राकृतिक कीट नियंत्रण के लिए नीम तेल स्प्रे का उपयोग करें"
    },
    {
        en: "Plant companion crops like basil with tomatoes for better growth",
        hi: "बेहतर विकास के लिए टमाटर के साथ तुलसी जैसी साथी फसलें लगाएं"
    },
    {
        en: "Use mulch to retain soil moisture and prevent weed growth",
        hi: "मिट्टी की नमी बनाए रखने और खरपतवार के विकास को रोकने के लिए मल्च का उपयोग करें"
    },
    {
        en: "Create a small pond to attract beneficial insects and frogs",
        hi: "लाभकारी कीटों और मेंढकों को आकर्षित करने के लिए एक छोटा तालाब बनाएं"
    },
    {
        en: "Use kitchen waste to make organic compost for your garden",
        hi: "अपने बगीचे के लिए जैविक खाद बनाने के लिए रसोई के कचरे का उपयोग करें"
    },
    {
        en: "Plant trees around your farm to provide shade and wind protection",
        hi: "छाया और हवा संरक्षण प्रदान करने के लिए अपने खेत के आसपास पेड़ लगाएं"
    },
    {
        en: "Use garlic and chili spray to deter pests from your vegetables",
        hi: "अपनी सब्जियों से कीटों को दूर रखने के लिए लहसुन और मिर्च स्प्रे का उपयोग करें"
    },
    {
        en: "Practice intercropping to maximize space and improve soil health",
        hi: "जगह को अधिकतम करने और मिट्टी के स्वास्थ्य में सुधार के लिए मिश्रित खेती का अभ्यास करें"
    },
    {
        en: "Use bamboo stakes instead of plastic for supporting plants",
        hi: "पौधों को सहारा देने के लिए प्लास्टिक के बजाय बांस के खूंटे का उपयोग करें"
    },
    {
        en: "Save seeds from your best plants for next year's planting",
        hi: "अगले साल की बुवाई के लिए अपने सर्वश्रेष्ठ पौधों से बीज बचाएं"
    }
];

// Function to get a random tip
function getRandomTip() {
    const randomIndex = Math.floor(Math.random() * sustainableTips.length);
    return sustainableTips[randomIndex];
}

// Function to display tip in current language
function displayTip(language = 'en') {
    const tip = getRandomTip();
    const tipElement = document.getElementById('dailyTip');
    if (tipElement) {
        tipElement.textContent = tip[language];
    }
}

// Function to get new tip
function getNewTip() {
    const currentLanguage = document.documentElement.lang || 'en';
    displayTip(currentLanguage);
}

// Initialize tip on page load
document.addEventListener('DOMContentLoaded', function() {
    displayTip();
    
    // Add event listener for new tip button
    const newTipBtn = document.getElementById('newTipBtn');
    if (newTipBtn) {
        newTipBtn.addEventListener('click', getNewTip);
    }
}); 