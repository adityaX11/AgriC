// Crop data with information in both English and Hindi
const cropsData = {
    wheat: {
        name: {
            en: "Wheat",
            hi: "गेहूं"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Essential grain crop for bread and flour",
            hi: "रोटी और आटे के लिए आवश्यक अनाज फसल"
        },
        soil: {
            en: "Well-drained loamy soil with good organic matter",
            hi: "अच्छे जैविक पदार्थ के साथ अच्छी जल निकासी वाली दोमट मिट्टी"
        },
        water: {
            en: "Water every 3-4 days, more during flowering stage",
            hi: "हर 3-4 दिन पानी दें, फूल आने के दौरान अधिक"
        },
        pest: {
            en: "Use neem oil spray and plant marigold as companion crop",
            hi: "नीम तेल स्प्रे का उपयोग करें और साथी फसल के रूप में गेंदा लगाएं"
        },
        fertilizer: {
            en: "Use cow dung compost and green manure for organic nutrition",
            hi: "जैविक पोषण के लिए गोबर खाद और हरी खाद का उपयोग करें"
        },
        tips: {
            en: "Plant in rows with proper spacing, rotate with legumes",
            hi: "उचित अंतराल के साथ पंक्तियों में लगाएं, दालों के साथ घुमाएं"
        }
    },
    rice: {
        name: {
            en: "Rice",
            hi: "चावल"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Staple food crop requiring flooded conditions",
            hi: "बाढ़ की स्थिति की आवश्यकता वाली मुख्य खाद्य फसल"
        },
        soil: {
            en: "Clay loam soil that can hold water well",
            hi: "दोमट मिट्टी जो पानी को अच्छी तरह रोक सके"
        },
        water: {
            en: "Keep field flooded with 2-3 inches of water",
            hi: "खेत को 2-3 इंच पानी से भरा रखें"
        },
        pest: {
            en: "Use fish in paddy fields to control mosquito larvae",
            hi: "मच्छर के लार्वा को नियंत्रित करने के लिए धान के खेतों में मछली का उपयोग करें"
        },
        fertilizer: {
            en: "Apply green manure and azolla for natural nitrogen",
            hi: "प्राकृतिक नाइट्रोजन के लिए हरी खाद और अजोला लगाएं"
        },
        tips: {
            en: "Practice SRI method for better yields with less water",
            hi: "कम पानी के साथ बेहतर उपज के लिए SRI विधि का अभ्यास करें"
        }
    },
    tomato: {
        name: {
            en: "Tomato",
            hi: "टमाटर"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Popular vegetable crop with high nutritional value",
            hi: "उच्च पोषण मूल्य वाली लोकप्रिय सब्जी फसल"
        },
        soil: {
            en: "Well-drained sandy loam with pH 6.0-7.0",
            hi: "pH 6.0-7.0 के साथ अच्छी जल निकासी वाली रेतीली दोमट"
        },
        water: {
            en: "Water twice a week, avoid wetting leaves",
            hi: "सप्ताह में दो बार पानी दें, पत्तियों को गीला न करें"
        },
        pest: {
            en: "Plant basil nearby and use garlic-chili spray",
            hi: "पास में तुलसी लगाएं और लहसुन-मिर्च स्प्रे का उपयोग करें"
        },
        fertilizer: {
            en: "Use vermicompost and bone meal for organic growth",
            hi: "जैविक विकास के लिए वर्मीकम्पोस्ट और हड्डी का भोजन उपयोग करें"
        },
        tips: {
            en: "Prune suckers and provide support with bamboo stakes",
            hi: "सकर्स को काटें और बांस के खूंटे से सहारा दें"
        }
    },
    sugarcane: {
        name: {
            en: "Sugarcane",
            hi: "गन्ना"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Tall perennial grass used for sugar production",
            hi: "चीनी उत्पादन के लिए उपयोग की जाने वाली लंबी बारहमासी घास"
        },
        soil: {
            en: "Deep, well-drained loamy soil rich in organic matter",
            hi: "गहरी, अच्छी जल निकासी वाली दोमट मिट्टी जो जैविक पदार्थ से समृद्ध हो"
        },
        water: {
            en: "Requires regular irrigation, especially during growth",
            hi: "नियमित सिंचाई की आवश्यकता, विशेष रूप से विकास के दौरान"
        },
        pest: {
            en: "Use neem cake and encourage natural predators",
            hi: "नीम खली का उपयोग करें और प्राकृतिक शिकारियों को प्रोत्साहित करें"
        },
        fertilizer: {
            en: "Apply farmyard manure and green manure crops",
            hi: "गोबर की खाद और हरी खाद फसलें लगाएं"
        },
        tips: {
            en: "Plant in trenches and practice crop rotation",
            hi: "खाइयों में लगाएं और फसल चक्र का अभ्यास करें"
        }
    },
    potato: {
        name: {
            en: "Potato",
            hi: "आलू"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Tuber crop rich in carbohydrates and vitamins",
            hi: "कार्बोहाइड्रेट और विटामिन से भरपूर कंद फसल"
        },
        soil: {
            en: "Loose, well-drained sandy loam soil",
            hi: "ढीली, अच्छी जल निकासी वाली रेतीली दोमट मिट्टी"
        },
        water: {
            en: "Keep soil moist but not waterlogged",
            hi: "मिट्टी को नम रखें लेकिन पानी से भरा नहीं"
        },
        pest: {
            en: "Use marigold companion planting and neem spray",
            hi: "गेंदा साथी रोपण और नीम स्प्रे का उपयोग करें"
        },
        fertilizer: {
            en: "Apply well-rotted compost and wood ash",
            hi: "अच्छी तरह से सड़ी हुई खाद और लकड़ी की राख लगाएं"
        },
        tips: {
            en: "Hill soil around plants and avoid planting in same spot",
            hi: "पौधों के चारों ओर मिट्टी लगाएं और एक ही जगह लगाने से बचें"
        }
    },
    cotton: {
        name: {
            en: "Cotton",
            hi: "कपास"
        },
        icon: "fas fa-seedling",
        description: {
            en: "Fiber crop used for textile production",
            hi: "कपड़ा उत्पादन के लिए उपयोग की जाने वाली रेशा फसल"
        },
        soil: {
            en: "Well-drained black cotton soil or loamy soil",
            hi: "अच्छी जल निकासी वाली काली कपास मिट्टी या दोमट मिट्टी"
        },
        water: {
            en: "Moderate irrigation, avoid waterlogging",
            hi: "मध्यम सिंचाई, जलभराव से बचें"
        },
        pest: {
            en: "Use trap crops and neem-based pesticides",
            hi: "फंदा फसलें और नीम आधारित कीटनाशकों का उपयोग करें"
        },
        fertilizer: {
            en: "Apply farmyard manure and green manure",
            hi: "गोबर की खाद और हरी खाद लगाएं"
        },
        tips: {
            en: "Practice intercropping with pulses for better yields",
            hi: "बेहतर उपज के लिए दालों के साथ मिश्रित खेती का अभ्यास करें"
        }
    }
};

// Function to create crop cards
function createCropCards(language = 'en') {
    const cropGrid = document.getElementById('cropGrid');
    if (!cropGrid) return;
    
    cropGrid.innerHTML = '';
    
    Object.keys(cropsData).forEach(cropKey => {
        const crop = cropsData[cropKey];
        const cropCard = document.createElement('div');
        cropCard.className = 'crop-card';
        cropCard.setAttribute('data-crop', cropKey);
        
        cropCard.innerHTML = `
            <div class="crop-icon">
                <i class="${crop.icon}"></i>
            </div>
            <h3>${crop.name[language]}</h3>
            <p>${crop.description[language]}</p>
        `;
        
        cropCard.addEventListener('click', () => showCropDetails(cropKey, language));
        cropGrid.appendChild(cropCard);
    });
}

// Function to show crop details in modal
function showCropDetails(cropKey, language = 'en') {
    const crop = cropsData[cropKey];
    const modal = document.getElementById('cropModal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modal || !crop) return;
    
    // Update modal title
    modalTitle.textContent = crop.name[language];
    
    // Update crop details
    document.getElementById('soilInfo').textContent = crop.soil[language];
    document.getElementById('waterInfo').textContent = crop.water[language];
    document.getElementById('pestInfo').textContent = crop.pest[language];
    document.getElementById('fertilizerInfo').textContent = crop.fertilizer[language];
    document.getElementById('tipsInfo').textContent = crop.tips[language];
    
    // Show modal
    modal.style.display = 'block';
}

// Function to close modal
function closeModal() {
    const modal = document.getElementById('cropModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Function to update crop display for language switching
function updateCropDisplay(language) {
    createCropCards(language);
}

// Initialize crop functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create initial crop cards
    createCropCards();
    
    // Add event listener for modal close button
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    const modal = document.getElementById('cropModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}); 