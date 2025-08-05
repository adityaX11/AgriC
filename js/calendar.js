// Monthly farming calendar data
const calendarData = {
    1: { // January
        en: {
            month: "January",
            planting: [
                "Wheat (if not already planted)",
                "Peas and beans",
                "Winter vegetables like spinach"
            ],
            harvesting: [
                "Winter vegetables",
                "Early wheat varieties",
                "Root crops"
            ],
            care: [
                "Protect crops from frost",
                "Apply organic mulch",
                "Monitor for winter pests"
            ],
            tips: [
                "Use straw mulch to protect soil from cold",
                "Plan crop rotation for next season",
                "Prepare seed beds for spring planting"
            ]
        },
        hi: {
            month: "जनवरी",
            planting: [
                "गेहूं (अगर पहले से नहीं लगाया गया)",
                "मटर और बीन्स",
                "सर्दियों की सब्जियां जैसे पालक"
            ],
            harvesting: [
                "सर्दियों की सब्जियां",
                "जल्दी पकने वाली गेहूं की किस्में",
                "जड़ वाली फसलें"
            ],
            care: [
                "फसलों को ठंड से बचाएं",
                "जैविक मल्च लगाएं",
                "सर्दियों के कीटों की निगरानी करें"
            ],
            tips: [
                "ठंड से मिट्टी को बचाने के लिए पुआल मल्च का उपयोग करें",
                "अगले मौसम के लिए फसल चक्र की योजना बनाएं",
                "वसंत बुवाई के लिए बीज बेड तैयार करें"
            ]
        }
    },
    2: { // February
        en: {
            month: "February",
            planting: [
                "Early spring vegetables",
                "Potatoes",
                "Onions and garlic"
            ],
            harvesting: [
                "Winter crops",
                "Early peas",
                "Leafy greens"
            ],
            care: [
                "Start preparing for spring",
                "Apply compost to soil",
                "Check irrigation systems"
            ],
            tips: [
                "Start seeds indoors for early transplanting",
                "Test soil pH and fertility",
                "Plan companion planting strategies"
            ]
        },
        hi: {
            month: "फरवरी",
            planting: [
                "जल्दी वसंत की सब्जियां",
                "आलू",
                "प्याज और लहसुन"
            ],
            harvesting: [
                "सर्दियों की फसलें",
                "जल्दी मटर",
                "पत्तेदार सब्जियां"
            ],
            care: [
                "वसंत के लिए तैयारी शुरू करें",
                "मिट्टी में खाद लगाएं",
                "सिंचाई प्रणालियों की जांच करें"
            ],
            tips: [
                "जल्दी रोपण के लिए घर के अंदर बीज शुरू करें",
                "मिट्टी का pH और उर्वरता जांचें",
                "साथी रोपण रणनीतियों की योजना बनाएं"
            ]
        }
    },
    3: { // March
        en: {
            month: "March",
            planting: [
                "Tomatoes and peppers",
                "Corn and beans",
                "Herbs and spices"
            ],
            harvesting: [
                "Early spring vegetables",
                "Winter wheat",
                "Fresh herbs"
            ],
            care: [
                "Regular watering as temperatures rise",
                "Apply organic fertilizers",
                "Monitor for spring pests"
            ],
            tips: [
                "Use row covers to protect young plants",
                "Practice crop rotation to prevent diseases",
                "Start composting kitchen waste"
            ]
        },
        hi: {
            month: "मार्च",
            planting: [
                "टमाटर और मिर्च",
                "मक्का और बीन्स",
                "जड़ी-बूटियां और मसाले"
            ],
            harvesting: [
                "जल्दी वसंत की सब्जियां",
                "सर्दियों का गेहूं",
                "ताजी जड़ी-बूटियां"
            ],
            care: [
                "तापमान बढ़ने के साथ नियमित पानी दें",
                "जैविक उर्वरक लगाएं",
                "वसंत के कीटों की निगरानी करें"
            ],
            tips: [
                "युवा पौधों की रक्षा के लिए पंक्ति कवर का उपयोग करें",
                "बीमारियों को रोकने के लिए फसल चक्र का अभ्यास करें",
                "रसोई के कचरे से खाद बनाना शुरू करें"
            ]
        }
    },
    4: { // April
        en: {
            month: "April",
            planting: [
                "Summer vegetables",
                "Rice (in suitable regions)",
                "Flowers for pest control"
            ],
            harvesting: [
                "Spring vegetables",
                "Early fruits",
                "Fresh herbs"
            ],
            care: [
                "Increase irrigation frequency",
                "Apply mulch to retain moisture",
                "Monitor for heat stress"
            ],
            tips: [
                "Plant shade trees for future protection",
                "Use drip irrigation to conserve water",
                "Attract beneficial insects with flowers"
            ]
        },
        hi: {
            month: "अप्रैल",
            planting: [
                "गर्मियों की सब्जियां",
                "चावल (उपयुक्त क्षेत्रों में)",
                "कीट नियंत्रण के लिए फूल"
            ],
            harvesting: [
                "वसंत की सब्जियां",
                "जल्दी फल",
                "ताजी जड़ी-बूटियां"
            ],
            care: [
                "सिंचाई की आवृत्ति बढ़ाएं",
                "नमी बनाए रखने के लिए मल्च लगाएं",
                "गर्मी के तनाव की निगरानी करें"
            ],
            tips: [
                "भविष्य की सुरक्षा के लिए छाया वाले पेड़ लगाएं",
                "पानी बचाने के लिए ड्रिप सिंचाई का उपयोग करें",
                "फूलों से लाभकारी कीटों को आकर्षित करें"
            ]
        }
    },
    5: { // May
        en: {
            month: "May",
            planting: [
                "Monsoon crops preparation",
                "Perennial vegetables",
                "Medicinal herbs"
            ],
            harvesting: [
                "Summer vegetables",
                "Early grains",
                "Fresh produce"
            ],
            care: [
                "Prepare for monsoon season",
                "Strengthen plant supports",
                "Apply preventive pest control"
            ],
            tips: [
                "Create drainage systems for monsoon",
                "Use raised beds to prevent waterlogging",
                "Plant wind-resistant crops"
            ]
        },
        hi: {
            month: "मई",
            planting: [
                "मानसून फसलों की तैयारी",
                "बारहमासी सब्जियां",
                "औषधीय जड़ी-बूटियां"
            ],
            harvesting: [
                "गर्मियों की सब्जियां",
                "जल्दी अनाज",
                "ताजा उत्पाद"
            ],
            care: [
                "मानसून सीजन के लिए तैयारी करें",
                "पौधों के सहारे को मजबूत करें",
                "निवारक कीट नियंत्रण लगाएं"
            ],
            tips: [
                "मानसून के लिए जल निकासी प्रणालियां बनाएं",
                "जलभराव को रोकने के लिए ऊंचे बेड का उपयोग करें",
                "हवा प्रतिरोधी फसलें लगाएं"
            ]
        }
    },
    6: { // June
        en: {
            month: "June",
            planting: [
                "Rice and paddy crops",
                "Monsoon vegetables",
                "Fast-growing crops"
            ],
            harvesting: [
                "Pre-monsoon crops",
                "Early summer produce",
                "Herbs and spices"
            ],
            care: [
                "Monitor for monsoon pests",
                "Ensure proper drainage",
                "Protect from heavy rains"
            ],
            tips: [
                "Use organic pest control methods",
                "Practice crop rotation",
                "Maintain soil health with compost"
            ]
        },
        hi: {
            month: "जून",
            planting: [
                "चावल और धान फसलें",
                "मानसून सब्जियां",
                "तेजी से बढ़ने वाली फसलें"
            ],
            harvesting: [
                "पूर्व-मानसून फसलें",
                "जल्दी गर्मियों का उत्पाद",
                "जड़ी-बूटियां और मसाले"
            ],
            care: [
                "मानसून के कीटों की निगरानी करें",
                "उचित जल निकासी सुनिश्चित करें",
                "भारी बारिश से बचाएं"
            ],
            tips: [
                "जैविक कीट नियंत्रण विधियों का उपयोग करें",
                "फसल चक्र का अभ्यास करें",
                "खाद के साथ मिट्टी का स्वास्थ्य बनाए रखें"
            ]
        }
    },
    7: { // July
        en: {
            month: "July",
            planting: [
                "Late monsoon crops",
                "Green manure crops",
                "Cover crops"
            ],
            harvesting: [
                "Early monsoon vegetables",
                "Rice varieties",
                "Fresh herbs"
            ],
            care: [
                "Manage excess water",
                "Apply organic fertilizers",
                "Monitor crop health"
            ],
            tips: [
                "Use floating gardens for waterlogged areas",
                "Plant nitrogen-fixing crops",
                "Practice sustainable water management"
            ]
        },
        hi: {
            month: "जुलाई",
            planting: [
                "देर से मानसून फसलें",
                "हरी खाद फसलें",
                "कवर फसलें"
            ],
            harvesting: [
                "जल्दी मानसून सब्जियां",
                "चावल की किस्में",
                "ताजी जड़ी-बूटियां"
            ],
            care: [
                "अतिरिक्त पानी का प्रबंधन करें",
                "जैविक उर्वरक लगाएं",
                "फसल स्वास्थ्य की निगरानी करें"
            ],
            tips: [
                "जलभराव वाले क्षेत्रों के लिए तैरते बगीचों का उपयोग करें",
                "नाइट्रोजन-फिक्सिंग फसलें लगाएं",
                "स्थायी जल प्रबंधन का अभ्यास करें"
            ]
        }
    },
    8: { // August
        en: {
            month: "August",
            planting: [
                "Post-monsoon crops",
                "Winter preparation",
                "Perennial plants"
            ],
            harvesting: [
                "Monsoon crops",
                "Rice harvest",
                "Vegetables"
            ],
            care: [
                "Prepare for winter season",
                "Apply compost and manure",
                "Plan crop rotation"
            ],
            tips: [
                "Start preparing seed banks",
                "Use crop residues for composting",
                "Plan winter vegetable garden"
            ]
        },
        hi: {
            month: "अगस्त",
            planting: [
                "मानसून के बाद की फसलें",
                "सर्दियों की तैयारी",
                "बारहमासी पौधे"
            ],
            harvesting: [
                "मानसून फसलें",
                "चावल की कटाई",
                "सब्जियां"
            ],
            care: [
                "सर्दियों के मौसम के लिए तैयारी करें",
                "खाद और गोबर लगाएं",
                "फसल चक्र की योजना बनाएं"
            ],
            tips: [
                "बीज बैंक तैयार करना शुरू करें",
                "खाद बनाने के लिए फसल अवशेषों का उपयोग करें",
                "सर्दियों के सब्जी बगीचे की योजना बनाएं"
            ]
        }
    },
    9: { // September
        en: {
            month: "September",
            planting: [
                "Winter vegetables",
                "Wheat and barley",
                "Cool-season crops"
            ],
            harvesting: [
                "Late monsoon crops",
                "Summer vegetables",
                "Grains and pulses"
            ],
            care: [
                "Reduce irrigation as temperatures cool",
                "Apply organic mulch",
                "Monitor for autumn pests"
            ],
            tips: [
                "Use cold frames for early winter crops",
                "Practice crop rotation",
                "Prepare soil for winter planting"
            ]
        },
        hi: {
            month: "सितंबर",
            planting: [
                "सर्दियों की सब्जियां",
                "गेहूं और जौ",
                "ठंडे मौसम की फसलें"
            ],
            harvesting: [
                "देर से मानसून फसलें",
                "गर्मियों की सब्जियां",
                "अनाज और दालें"
            ],
            care: [
                "तापमान ठंडा होने के साथ सिंचाई कम करें",
                "जैविक मल्च लगाएं",
                "शरद ऋतु के कीटों की निगरानी करें"
            ],
            tips: [
                "जल्दी सर्दियों की फसलों के लिए कोल्ड फ्रेम का उपयोग करें",
                "फसल चक्र का अभ्यास करें",
                "सर्दियों की बुवाई के लिए मिट्टी तैयार करें"
            ]
        }
    },
    10: { // October
        en: {
            month: "October",
            planting: [
                "Winter wheat",
                "Root vegetables",
                "Leafy greens"
            ],
            harvesting: [
                "Autumn vegetables",
                "Grains and pulses",
                "Herbs and spices"
            ],
            care: [
                "Protect from early frost",
                "Apply winter mulch",
                "Prepare for cold weather"
            ],
            tips: [
                "Use row covers for frost protection",
                "Plan next year's crop rotation",
                "Store harvested produce properly"
            ]
        },
        hi: {
            month: "अक्टूबर",
            planting: [
                "सर्दियों का गेहूं",
                "जड़ वाली सब्जियां",
                "पत्तेदार सब्जियां"
            ],
            harvesting: [
                "शरद ऋतु की सब्जियां",
                "अनाज और दालें",
                "जड़ी-बूटियां और मसाले"
            ],
            care: [
                "जल्दी ठंड से बचाएं",
                "सर्दियों का मल्च लगाएं",
                "ठंडे मौसम के लिए तैयारी करें"
            ],
            tips: [
                "ठंड से सुरक्षा के लिए पंक्ति कवर का उपयोग करें",
                "अगले साल के फसल चक्र की योजना बनाएं",
                "काटी गई फसल को उचित रूप से संग्रहित करें"
            ]
        }
    },
    11: { // November
        en: {
            month: "November",
            planting: [
                "Winter crops",
                "Perennial herbs",
                "Cover crops"
            ],
            harvesting: [
                "Late autumn vegetables",
                "Winter grains",
                "Stored produce"
            ],
            care: [
                "Maintain winter protection",
                "Monitor soil moisture",
                "Apply organic fertilizers"
            ],
            tips: [
                "Use greenhouses for winter growing",
                "Practice crop rotation planning",
                "Maintain soil health with compost"
            ]
        },
        hi: {
            month: "नवंबर",
            planting: [
                "सर्दियों की फसलें",
                "बारहमासी जड़ी-बूटियां",
                "कवर फसलें"
            ],
            harvesting: [
                "देर से शरद ऋतु की सब्जियां",
                "सर्दियों के अनाज",
                "संग्रहित उत्पाद"
            ],
            care: [
                "सर्दियों की सुरक्षा बनाए रखें",
                "मिट्टी की नमी की निगरानी करें",
                "जैविक उर्वरक लगाएं"
            ],
            tips: [
                "सर्दियों में बढ़ने के लिए ग्रीनहाउस का उपयोग करें",
                "फसल चक्र योजना का अभ्यास करें",
                "खाद के साथ मिट्टी का स्वास्थ्य बनाए रखें"
            ]
        }
    },
    12: { // December
        en: {
            month: "December",
            planting: [
                "Winter vegetables",
                "Perennial crops",
                "Planning for spring"
            ],
            harvesting: [
                "Winter crops",
                "Stored grains",
                "Fresh winter vegetables"
            ],
            care: [
                "Protect from severe cold",
                "Maintain soil health",
                "Plan for next season"
            ],
            tips: [
                "Use cold frames and row covers",
                "Plan crop rotation for next year",
                "Maintain compost piles for spring"
            ]
        },
        hi: {
            month: "दिसंबर",
            planting: [
                "सर्दियों की सब्जियां",
                "बारहमासी फसलें",
                "वसंत के लिए योजना"
            ],
            harvesting: [
                "सर्दियों की फसलें",
                "संग्रहित अनाज",
                "ताजी सर्दियों की सब्जियां"
            ],
            care: [
                "कड़ाके की ठंड से बचाएं",
                "मिट्टी का स्वास्थ्य बनाए रखें",
                "अगले मौसम के लिए योजना बनाएं"
            ],
            tips: [
                "कोल्ड फ्रेम और पंक्ति कवर का उपयोग करें",
                "अगले साल के लिए फसल चक्र की योजना बनाएं",
                "वसंत के लिए खाद के ढेर बनाए रखें"
            ]
        }
    }
};

// Function to update calendar content
function updateCalendarContent(month = 1, language = 'en') {
    const monthData = calendarData[month];
    if (!monthData) return;
    
    const data = monthData[language];
    
    // Update month title
    const monthTitle = document.getElementById('monthTitle');
    if (monthTitle) {
        monthTitle.textContent = data.month;
    }
    
    // Update planting list
    const plantingList = document.getElementById('plantingList');
    if (plantingList) {
        plantingList.innerHTML = '';
        data.planting.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            plantingList.appendChild(li);
        });
    }
    
    // Update harvesting list
    const harvestingList = document.getElementById('harvestingList');
    if (harvestingList) {
        harvestingList.innerHTML = '';
        data.harvesting.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            harvestingList.appendChild(li);
        });
    }
    
    // Update care list
    const careList = document.getElementById('careList');
    if (careList) {
        careList.innerHTML = '';
        data.care.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            careList.appendChild(li);
        });
    }
    
    // Update tips
    const monthlyTips = document.getElementById('monthlyTips');
    if (monthlyTips) {
        monthlyTips.innerHTML = '';
        data.tips.forEach(tip => {
            const tipCard = document.createElement('div');
            tipCard.className = 'tip-card-small';
            tipCard.innerHTML = `<p>${tip}</p>`;
            monthlyTips.appendChild(tipCard);
        });
    }
}

// Function to handle month selection
function handleMonthChange() {
    const monthSelect = document.getElementById('monthSelect');
    const currentLanguage = document.documentElement.lang || 'en';
    
    if (monthSelect) {
        const selectedMonth = parseInt(monthSelect.value);
        updateCalendarContent(selectedMonth, currentLanguage);
    }
}

// Initialize calendar functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set current month as default
    const currentMonth = new Date().getMonth() + 1;
    const monthSelect = document.getElementById('monthSelect');
    
    if (monthSelect) {
        monthSelect.value = currentMonth;
        monthSelect.addEventListener('change', handleMonthChange);
    }
    
    // Initialize with current month
    updateCalendarContent(currentMonth);
}); 