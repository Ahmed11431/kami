/*
    ============================================
    ملاعبنا - Football Pitch Booking System
    External JavaScript File (script.js)
    ============================================

    This file demonstrates ALL required JavaScript features:
    - var variables and typeof()
    - Functions with parameters
    - Control flow (if/else if/else, switch)
    - Loops (for, while, do...while)
    - Array methods (push, pop, shift, unshift, reverse, length)
    - String methods (toUpperCase, toLowerCase, indexOf, replace, split, substring)
    - DOM manipulation (getElementById, innerHTML, value, style)
    - All 7 HTML events (onclick, onload, onscroll, onchange, onsubmit, onfocus, onblur)
*/

// ============================================
// GLOBAL VARIABLES
// ============================================
var playersList = []; // Array for player management demo
var pitchCount = 5; // Number of pitches
var siteName = "ملاعبنا"; // Site name in Arabic
var isOpen = true; // Site status

// Check data types using typeof()
console.log("Type of playersList: " + typeof(playersList)); // object
console.log("Type of pitchCount: " + typeof(pitchCount)); // number
console.log("Type of siteName: " + typeof(siteName)); // string
console.log("Type of isOpen: " + typeof(isOpen)); // boolean

// ============================================
// EVENT 1: onload - Page loaded
// ============================================
function pageLoaded() {
    console.log("Page loaded successfully!");

    // Update any dynamic content
    var welcomeMsg = "أهلاً بك في " + siteName;
    console.log(welcomeMsg);

    // Initialize displays
    updatePlayersDisplay();
}

function ownerPageLoaded() {
    console.log("Owner page loaded!");

    // Set today's date
    var today = new Date();
    var dateElement = document.getElementById("todayDate");
    if (dateElement) {
        dateElement.innerHTML = today.toLocaleDateString('ar-EG');
    }

    // Animate stats
    animateStats();
}

// ============================================
// EVENT 2: onclick - Button clicks
// ============================================

// Array manipulation functions
function addPlayer() {
    var name = prompt("أدخل اسم اللاعب الجديد:");
    if (name && name.trim() !== "") {
        playersList.push(name); // Add to end
        updatePlayersDisplay();
        alert("تم إضافة " + name + " بنجاح!");
    }
}

function removeLastPlayer() {
    if (playersList.length > 0) {
        var removed = playersList.pop(); // Remove from end
        alert("تم حذف " + removed);
        updatePlayersDisplay();
    } else {
        alert("القائمة فارغة!");
    }
}

function removeFirstPlayer() {
    if (playersList.length > 0) {
        var removed = playersList.shift(); // Remove from beginning
        alert("تم حذف " + removed + " من البداية");
        updatePlayersDisplay();
    } else {
        alert("القائمة فارغة!");
    }
}

function addPlayerFirst() {
    var name = prompt("أدخل اسم اللاعب (سيتم إضافته في البداية):");
    if (name && name.trim() !== "") {
        playersList.unshift(name); // Add to beginning
        updatePlayersDisplay();
        alert("تم إضافة " + name + " في البداية!");
    }
}

function reversePlayers() {
    if (playersList.length > 0) {
        playersList.reverse(); // Reverse array order
        updatePlayersDisplay();
        alert("تم عكس ترتيب القائمة!");
    } else {
        alert("القائمة فارغة!");
    }
}

function updatePlayersDisplay() {
    var display = document.getElementById("playersDisplay");
    var count = document.getElementById("playerCount");

    if (display) {
        display.innerHTML = "[" + playersList.join(", ") + "]";
    }
    if (count) {
        count.innerHTML = playersList.length; // Array length property
    }
}

// ============================================
// EVENT 3: onscroll - Scroll position tracking
// ============================================
function updateScrollStatus() {
    var scrollBox = document.querySelector(".scroll-box");
    var status = document.getElementById("scrollStatus");

    if (scrollBox && status) {
        var scrollTop = scrollBox.scrollTop;
        var scrollHeight = scrollBox.scrollHeight - scrollBox.clientHeight;
        var scrollPercent = Math.round((scrollTop / scrollHeight) * 100);

        status.innerHTML = "حالة التمرير: " + scrollPercent + "%";

        // Change color based on scroll position
        if (scrollPercent > 50) {
            status.style.color = "#00aa00"; // Green when past halfway
        } else {
            status.style.color = "#333"; // Default color
        }
    }
}

// ============================================
// EVENT 4: onchange - Select dropdown change
// ============================================
function updateTimeDisplay() {
    var select = document.getElementById("timeSlot");
    var display = document.getElementById("timeDisplay");

    if (select && display) {
        var selectedValue = select.value;
        var selectedText = select.options[select.selectedIndex].text;

        display.innerHTML = "الوقت المختار: " + selectedText;
        display.style.color = "#0066cc";
    }
}

// ============================================
// EVENT 5: onsubmit - Form validation
// ============================================
function validateForm() {
    var fullname = document.getElementById("fullname").value;
    var password = document.getElementById("password").value;
    var timeSlot = document.getElementById("timeSlot").value;

    // Validation using if/else if/else
    if (fullname.length < 3) {
        alert("الاسم يجب أن يكون 3 أحرف على الأقل!");
        return false;
    } else if (password.length < 6) {
        alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل!");
        return false;
    } else if (timeSlot === "") {
        alert("الرجاء اختيار وقت الحجز!");
        return false;
    } else {
        // Success - show confirmation
        var result = document.getElementById("formResult");
        result.innerHTML = "<strong>تم استلام طلبك!</strong><br>الاسم: " + fullname + "<br>شكراً لحجزك معنا!";
        result.style.backgroundColor = "#d4edda";

        alert("تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً.");
        return false; // Prevent actual form submission for demo
    }
}

// ============================================
// EVENT 6: onfocus - Input focus
// ============================================
function highlightInput(element) {
    element.style.backgroundColor = "#ffffcc"; // Yellow highlight
    element.style.borderColor = "#ff6600";
}

// ============================================
// EVENT 7: onblur - Input blur (lose focus)
// ============================================
function unhighlightInput(element) {
    element.style.backgroundColor = ""; // Remove highlight
    element.style.borderColor = "";

    // Validate on blur
    if (element.value.length > 0 && element.value.length < 3) {
        alert("النص قصير جداً! أدخل 3 أحرف على الأقل.");
    }
}

// ============================================
// STRING MANIPULATION FUNCTIONS
// ============================================
function analyzeText() {
    var input = document.getElementById("textInput");
    var result = document.getElementById("textResult");

    if (input && result) {
        var text = input.value;

        if (text === "") {
            result.innerHTML = "الرجاء إدخال نص أولاً!";
            return;
        }

        var analysis = "<strong>تحليل النص:</strong><br>";
        analysis += "الطول: " + text.length + " حرف<br>";
        analysis += "أول 5 أحرف: " + text.substring(0, 5) + "<br>";
        analysis += "موقع 'كرة': " + text.indexOf("كرة") + "<br>";
        analysis += "عدد الكلمات: " + text.split(" ").length;

        result.innerHTML = analysis;
    }
}

function convertCase(type) {
    var input = document.getElementById("textInput");
    var result = document.getElementById("textResult");

    if (input && result) {
        var text = input.value;

        // Using switch statement
        switch(type) {
            case 'upper':
                result.innerHTML = "<strong>حروف كبيرة:</strong> " + text.toUpperCase();
                break;
            case 'lower':
                result.innerHTML = "<strong>حروف صغيرة:</strong> " + text.toLowerCase();
                break;
            default:
                result.innerHTML = "نوع غير معروف!";
        }
    }
}

function replaceText() {
    var input = document.getElementById("textInput");
    var result = document.getElementById("textResult");

    if (input && result) {
        var text = input.value;
        var oldWord = prompt("الكلمة المراد استبدالها:");
        var newWord = prompt("الكلمة الجديدة:");

        if (oldWord && newWord) {
            var newText = text.replace(oldWord, newWord);
            result.innerHTML = "<strong>بعد الاستبدال:</strong> " + newText;
        }
    }
}

function splitText() {
    var input = document.getElementById("textInput");
    var result = document.getElementById("textResult");

    if (input && result) {
        var text = input.value;
        var words = text.split(" "); // Split by space

        var output = "<strong>الكلمات المنفصلة:</strong><br>";
        for (var i = 0; i < words.length; i++) {
            output += (i + 1) + ". " + words[i] + "<br>";
        }

        result.innerHTML = output;
    }
}

// ============================================
// VISIBILITY TOGGLE
// ============================================
function toggleSecret() {
    var secret = document.getElementById("secretMessage");

    if (secret) {
        // Toggle visibility class
        if (secret.className.indexOf("visible") > -1) {
            secret.className = "secret-message";
        } else {
            secret.className = "secret-message visible";
        }
    }
}

// ============================================
// LOOPS DEMONSTRATION
// ============================================
function showPitchesWithLoops() {
    var result = document.getElementById("loopsResult");

    if (!result) return;

    var pitches = ["ملعب 1 - عشب طبيعي", "ملعب 2 - عشب صناعي", "ملعب 3 - خماسي", "ملعب 4 - عشب طبيعي", "ملعب 5 - صناعي"];
    var output = "<strong>عرض الملاعب بثلاث حلقات مختلفة:</strong><br><br>";

    // 1. FOR LOOP
    output += "<u>1. حلقة FOR:</u><br>";
    for (var i = 0; i < pitches.length; i++) {
        output += "• " + pitches[i] + "<br>";
    }

    // 2. WHILE LOOP
    output += "<br><u>2. حلقة WHILE:</u><br>";
    var j = 0;
    while (j < pitches.length) {
        output += "→ " + pitches[j] + "<br>";
        j++;
    }

    // 3. DO...WHILE LOOP
    output += "<br><u>3. حلقة DO...WHILE:</u><br>";
    var k = 0;
    do {
        output += "★ " + pitches[k] + "<br>";
        k++;
    } while (k < pitches.length);

    result.innerHTML = output;
}

// ============================================
// PRICE CALCULATOR
// ============================================
function calculatePrice() {
    var timeSlot = document.getElementById("timeSlot").value;
    var pitchType = document.querySelector('input[name="pitchtype"]:checked');

    if (!pitchType) {
        alert("الرجاء اختيار نوع الملعب!");
        return;
    }

    var basePrice = 0;
    var type = pitchType.value;

    // Using if/else if/else
    if (type === "natural") {
        basePrice = 400;
    } else if (type === "artificial") {
        basePrice = 350;
    } else if (type === "indoor") {
        basePrice = 300;
    }

    // Adjust for time slot
    switch(timeSlot) {
        case "morning":
            basePrice = basePrice * 0.8; // 20% discount
            break;
        case "afternoon":
            // No change
            break;
        case "evening":
            basePrice = basePrice * 1.3; // 30% increase
            break;
    }

    var result = document.getElementById("formResult");
    result.innerHTML = "<strong>السعر المقدر:</strong> " + Math.round(basePrice) + " جنيه مصري";
    result.style.backgroundColor = "#fff3cd";
}

// ============================================
// OWNER PAGE FUNCTIONS
// ============================================
function animateStats() {
    // Animate numbers using setInterval
    var bookings = 0;
    var targetBookings = 24;
    var bookingsEl = document.getElementById("totalBookings");

    if (bookingsEl) {
        var interval = setInterval(function() {
            bookings++;
            bookingsEl.innerHTML = bookings;
            if (bookings >= targetBookings) {
                clearInterval(interval);
            }
        }, 50);
    }

    // Set static values
    var revenueEl = document.getElementById("todayRevenue");
    var occupancyEl = document.getElementById("occupancyRate");

    if (revenueEl) revenueEl.innerHTML = "8,450 ج.م";
    if (occupancyEl) occupancyEl.innerHTML = "75%";
}

function calculateRevenue() {
    var morning = parseInt(document.getElementById("morningCount").value) || 0;
    var afternoon = parseInt(document.getElementById("afternoonCount").value) || 0;
    var evening = parseInt(document.getElementById("eveningCount").value) || 0;

    var morningPrice = 300;
    var afternoonPrice = 450;
    var eveningPrice = 600;

    var total = (morning * morningPrice) + (afternoon * afternoonPrice) + (evening * eveningPrice);

    var result = document.getElementById("revenueResult");
    result.innerHTML = "<strong>إجمالي الإيرادات:</strong> " + total + " جنيه مصري";
}

function addNewPitch() {
    var name = document.getElementById("newPitchName").value;
    var type = document.getElementById("newPitchType").value;
    var price = document.getElementById("newPitchPrice").value;

    var list = document.getElementById("pitchList");
    var currentContent = list.innerHTML;

    list.innerHTML = currentContent + "<br>✓ " + name + " (" + type + ") - " + price + " ج.م/ساعة";

    alert("تم إضافة الملعب بنجاح!");
    return false; // Prevent form submission
}

function markMaintenance() {
    var result = document.getElementById("actionResult");
    result.innerHTML = "تم وضع الملعب 1 في وضع الصيانة حتى الساعة 12:00";
}

function viewAllBookings() {
    var result = document.getElementById("actionResult");
    result.innerHTML = "<strong>جميع الحجوزات:</strong><br>1. أحمد محمد - 6:00 ص<br>2. فريق النجوم - 7:00 ص<br>3. محمد علي - 9:00 ص";
}

function generateReport() {
    var result = document.getElementById("actionResult");
    var month = new Date().toLocaleDateString('ar-EG', { month: 'long' });
    result.innerHTML = "<strong>تقرير شهر " + month + ":</strong><br>إجمالي الحجوزات: 156<br>الإيرادات: 45,000 ج.م<br>نسبة الإشغال: 82%";
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function getPitchInfo(pitchNumber) {
    // Function with parameter
    var pitches = {
        1: { type: "عشب طبيعي", price: 400 },
        2: { type: "عشب صناعي", price: 350 },
        3: { type: "خماسي", price: 300 }
    };

    return pitches[pitchNumber] || null;
}

// Console log for debugging
console.log("ملاعبنا JavaScript loaded successfully!");
console.log("Ready to serve you ⚽");
