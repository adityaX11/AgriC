// Pest data with information in both English and Hindi
const pestsData = {
    aphids: {
        name: {
            en: "Aphids",
            hi: "एफिड्स"
        },
        icon: "fas fa-bug",
        description: {
            en: "Small, soft-bodied insects that suck plant sap and can cause stunted growth",
            hi: "छोटे, नरम शरीर वाले कीट जो पौधों का रस चूसते हैं और विकास को रोक सकते हैं"
        },
        solutions: {
            en: [
                "Spray neem oil solution (2 tablespoons neem oil + 1 liter water)",
                "Use garlic-chili spray (crush 10 garlic cloves + 2 chilies in 1 liter water)",
                "Plant marigold flowers nearby to repel aphids naturally",
                "Introduce ladybugs which are natural predators of aphids"
            ],
            hi: [
                "नीम तेल घोल स्प्रे करें (2 बड़े चम्मच नीम तेल + 1 लीटर पानी)",
                "लहसुन-मिर्च स्प्रे का उपयोग करें (10 लहसुन की कलियां + 2 मिर्च 1 लीटर पानी में कुचलें)",
                "एफिड्स को प्राकृतिक रूप से दूर रखने के लिए पास में गेंदे के फूल लगाएं",
                "लेडीबग्स को पेश करें जो एफिड्स के प्राकृतिक शिकारी हैं"
            ]
        },
        prevention: {
            en: [
                "Regular inspection of plants for early detection",
                "Maintain good air circulation around plants",
                "Avoid over-fertilizing with nitrogen",
                "Use companion planting with repellent herbs"
            ],
            hi: [
                "जल्दी पता लगाने के लिए पौधों का नियमित निरीक्षण",
                "पौधों के आसपास अच्छा वायु परिसंचरण बनाए रखें",
                "नाइट्रोजन के साथ अधिक उर्वरक से बचें",
                "दूर भगाने वाली जड़ी-बूटियों के साथ साथी रोपण का उपयोग करें"
            ]
        }
    },
    caterpillars: {
        name: {
            en: "Caterpillars",
            hi: "कैटरपिलर"
        },
        icon: "fas fa-bug",
        description: {
            en: "Larval stage of butterflies and moths that feed on leaves and can defoliate plants",
            hi: "तितलियों और पतंगों का लार्वा चरण जो पत्तियों को खाते हैं और पौधों को नष्ट कर सकते हैं"
        },
        solutions: {
            en: [
                "Handpick caterpillars early in the morning",
                "Spray Bacillus thuringiensis (BT) solution",
                "Use neem oil spray to deter feeding",
                "Apply diatomaceous earth around plant base"
            ],
            hi: [
                "सुबह जल्दी कैटरपिलर को हाथ से उठाएं",
                "बैसिलस थुरिंजिएन्सिस (BT) घोल स्प्रे करें",
                "भोजन को रोकने के लिए नीम तेल स्प्रे का उपयोग करें",
                "पौधे के आधार के चारों ओर डायटोमेसियस अर्थ लगाएं"
            ]
        },
        prevention: {
            en: [
                "Use floating row covers to prevent egg laying",
                "Plant trap crops like nasturtium",
                "Encourage natural predators like birds",
                "Practice crop rotation to break life cycles"
            ],
            hi: [
                "अंडे देने को रोकने के लिए तैरते पंक्ति कवर का उपयोग करें",
                "नास्टर्टियम जैसी फंदा फसलें लगाएं",
                "पक्षियों जैसे प्राकृतिक शिकारियों को प्रोत्साहित करें",
                "जीवन चक्र को तोड़ने के लिए फसल चक्र का अभ्यास करें"
            ]
        }
    },
    whiteflies: {
        name: {
            en: "Whiteflies",
            hi: "व्हाइटफ्लाइज़"
        },
        icon: "fas fa-bug",
        description: {
            en: "Small, white, flying insects that suck plant sap and can transmit plant diseases",
            hi: "छोटे, सफेद, उड़ने वाले कीट जो पौधों का रस चूसते हैं और पौधों की बीमारियां फैला सकते हैं"
        },
        solutions: {
            en: [
                "Use yellow sticky traps to catch adult whiteflies",
                "Spray insecticidal soap solution",
                "Apply neem oil spray regularly",
                "Use garlic and pepper spray as deterrent"
            ],
            hi: [
                "वयस्क व्हाइटफ्लाइज़ को पकड़ने के लिए पीले चिपचिपे फंदे का उपयोग करें",
                "कीटनाशक साबुन घोल स्प्रे करें",
                "नियमित रूप से नीम तेल स्प्रे लगाएं",
                "निवारक के रूप में लहसुन और काली मिर्च स्प्रे का उपयोग करें"
            ]
        },
        prevention: {
            en: [
                "Maintain good plant spacing for air circulation",
                "Remove and destroy infected plant parts",
                "Use reflective mulches to deter whiteflies",
                "Plant companion crops that repel whiteflies"
            ],
            hi: [
                "वायु परिसंचरण के लिए अच्छा पौधा अंतराल बनाए रखें",
                "संक्रमित पौधे के हिस्सों को हटाएं और नष्ट करें",
                "व्हाइटफ्लाइज़ को रोकने के लिए परावर्तक मल्च का उपयोग करें",
                "व्हाइटफ्लाइज़ को दूर भगाने वाली साथी फसलें लगाएं"
            ]
        }
    },
    spider_mites: {
        name: {
            en: "Spider Mites",
            hi: "स्पाइडर माइट्स"
        },
        icon: "fas fa-bug",
        description: {
            en: "Tiny arachnids that feed on plant cells, causing yellowing and stippling of leaves",
            hi: "छोटे अरचिनिड जो पौधों की कोशिकाओं को खाते हैं, पत्तियों को पीला और धब्बेदार बनाते हैं"
        },
        solutions: {
            en: [
                "Spray plants with strong water stream to dislodge mites",
                "Apply neem oil solution every 3-4 days",
                "Use insecticidal soap spray",
                "Introduce predatory mites for biological control"
            ],
            hi: [
                "माइट्स को हटाने के लिए मजबूत पानी की धारा से पौधों को स्प्रे करें",
                "हर 3-4 दिन नीम तेल घोल लगाएं",
                "कीटनाशक साबुन स्प्रे का उपयोग करें",
                "जैविक नियंत्रण के लिए शिकारी माइट्स को पेश करें"
            ]
        },
        prevention: {
            en: [
                "Maintain high humidity around plants",
                "Regularly mist plants to increase moisture",
                "Avoid over-fertilizing with nitrogen",
                "Inspect plants regularly for early detection"
            ],
            hi: [
                "पौधों के आसपास उच्च आर्द्रता बनाए रखें",
                "नमी बढ़ाने के लिए नियमित रूप से पौधों को स्प्रे करें",
                "नाइट्रोजन के साथ अधिक उर्वरक से बचें",
                "जल्दी पता लगाने के लिए नियमित रूप से पौधों का निरीक्षण करें"
            ]
        }
    },
    mealybugs: {
        name: {
            en: "Mealybugs",
            hi: "मिलीबग्स"
        },
        icon: "fas fa-bug",
        description: {
            en: "Small, soft-bodied insects covered with white, waxy material that suck plant sap",
            hi: "छोटे, नरम शरीर वाले कीट जो सफेद, मोमी सामग्री से ढके होते हैं और पौधों का रस चूसते हैं"
        },
        solutions: {
            en: [
                "Remove mealybugs manually with cotton swab dipped in alcohol",
                "Spray neem oil solution thoroughly",
                "Use insecticidal soap solution",
                "Apply horticultural oil for suffocation"
            ],
            hi: [
                "एल्कोहल में डूबे कपास के स्वाब से मिलीबग्स को मैन्युअली हटाएं",
                "नीम तेल घोल को अच्छी तरह से स्प्रे करें",
                "कीटनाशक साबुन घोल का उपयोग करें",
                "दम घुटने के लिए बागवानी तेल लगाएं"
            ]
        },
        prevention: {
            en: [
                "Inspect new plants before bringing them home",
                "Maintain good air circulation",
                "Avoid overwatering which attracts mealybugs",
                "Use systemic organic treatments"
            ],
            hi: [
                "घर लाने से पहले नए पौधों का निरीक्षण करें",
                "अच्छा वायु परिसंचरण बनाए रखें",
                "अधिक पानी देने से बचें जो मिलीबग्स को आकर्षित करता है",
                "सिस्टमिक जैविक उपचार का उपयोग करें"
            ]
        }
    },
    thrips: {
        name: {
            en: "Thrips",
            hi: "थ्रिप्स"
        },
        icon: "fas fa-bug",
        description: {
            en: "Tiny, slender insects that feed on plant tissue and can cause distorted growth",
            hi: "छोटे, पतले कीट जो पौधों के ऊतकों को खाते हैं और विकृत विकास का कारण बन सकते हैं"
        },
        solutions: {
            en: [
                "Use blue sticky traps to monitor and catch thrips",
                "Spray neem oil solution regularly",
                "Apply insecticidal soap solution",
                "Use garlic and onion spray as natural repellent"
            ],
            hi: [
                "थ्रिप्स की निगरानी और पकड़ने के लिए नीले चिपचिपे फंदे का उपयोग करें",
                "नियमित रूप से नीम तेल घोल स्प्रे करें",
                "कीटनाशक साबुन घोल लगाएं",
                "प्राकृतिक निवारक के रूप में लहसुन और प्याज स्प्रे का उपयोग करें"
            ]
        },
        prevention: {
            en: [
                "Remove weeds and plant debris regularly",
                "Use reflective mulches to deter thrips",
                "Maintain good plant health and vigor",
                "Practice crop rotation and diversity"
            ],
            hi: [
                "नियमित रूप से खरपतवार और पौधे के मलबे को हटाएं",
                "थ्रिप्स को रोकने के लिए परावर्तक मल्च का उपयोग करें",
                "अच्छा पौधा स्वास्थ्य और जोश बनाए रखें",
                "फसल चक्र और विविधता का अभ्यास करें"
            ]
        }
    }
};

// Function to create pest cards
function createPestCards(language = 'en') {
    const pestGrid = document.getElementById('pestGrid');
    if (!pestGrid) return;
    
    pestGrid.innerHTML = '';
    
    Object.keys(pestsData).forEach(pestKey => {
        const pest = pestsData[pestKey];
        const pestCard = document.createElement('div');
        pestCard.className = 'pest-card';
        pestCard.setAttribute('data-pest', pestKey);
        
        pestCard.innerHTML = `
            <div class="pest-icon">
                <i class="${pest.icon}"></i>
            </div>
            <h3>${pest.name[language]}</h3>
            <p>${pest.description[language]}</p>
        `;
        
        pestCard.addEventListener('click', () => showPestDetails(pestKey, language));
        pestGrid.appendChild(pestCard);
    });
}

// Function to show pest details in modal
function showPestDetails(pestKey, language = 'en') {
    const pest = pestsData[pestKey];
    const modal = document.getElementById('pestModal');
    const modalTitle = document.getElementById('pestModalTitle');
    const pestIcon = document.getElementById('pestIcon');
    const pestName = document.getElementById('pestName');
    const pestDescription = document.getElementById('pestDescription');
    const pestSolutions = document.getElementById('pestSolutions');
    const preventionTips = document.getElementById('preventionTips');
    
    if (!modal || !pest) return;
    
    // Update modal content
    modalTitle.textContent = pest.name[language];
    pestIcon.className = pest.icon;
    pestName.textContent = pest.name[language];
    pestDescription.textContent = pest.description[language];
    
    // Update solutions
    pestSolutions.innerHTML = '';
    pest.solutions[language].forEach(solution => {
        const li = document.createElement('li');
        li.textContent = solution;
        pestSolutions.appendChild(li);
    });
    
    // Update prevention tips
    preventionTips.innerHTML = '';
    pest.prevention[language].forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        preventionTips.appendChild(li);
    });
    
    // Show modal
    modal.style.display = 'block';
}

// Function to close pest modal
function closePestModal() {
    const modal = document.getElementById('pestModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Function to update pest display for language switching
function updatePestDisplay(language) {
    createPestCards(language);
}

// Initialize pest functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create initial pest cards
    createPestCards();
    
    // Add event listener for modal close button
    const pestModalClose = document.getElementById('pestModalClose');
    if (pestModalClose) {
        pestModalClose.addEventListener('click', closePestModal);
    }
    
    // Close modal when clicking outside
    const pestModal = document.getElementById('pestModal');
    if (pestModal) {
        pestModal.addEventListener('click', function(e) {
            if (e.target === pestModal) {
                closePestModal();
            }
        });
    }
}); 