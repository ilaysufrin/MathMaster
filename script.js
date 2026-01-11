let currentTopicKey = null;

const topics = {
    slope: {
        title: "מציאת שיפוע משתי נקודות",
        text:
`השיפוע מתאר כמה הישר עולה או יורד.
כדי לחשב שיפוע בין שתי נקודות משתמשים בנוסחה:

שיפוע = (y2 − y1) / (x2 − x1)

דוגמה:
הנקודות (2,3) ו־(6,11)

השינוי ב־Y: 11 − 3 = 8  
השינוי ב־X: 6 − 2 = 4  

8 ÷ 4 = 2  

השיפוע הוא 2.`
    },

    slopeMeaning: {
        title: "משמעות השיפוע",
        text:
`השיפוע מראה את הקשר בין X ל־Y.

שיפוע חיובי – הישר עולה  
שיפוע שלילי – הישר יורד  
שיפוע 0 – הישר אופקי  

אם השיפוע 3, כל עלייה של 1 ב־X מעלה את Y ב־3.`
    },

    lineEquation: {
        title: "משוואת הישר",
        text:
`משוואת ישר:
y = mx + b

m הוא השיפוע  
b הוא החיתוך עם ציר Y  

דוגמה:
y = 2x + 3  
השיפוע 2, החיתוך עם Y הוא 3.`
    },

    intercepts: {
        title: "חיתוך עם הצירים",
        text:
`חיתוך עם ציר Y:
מציבים x = 0

חיתוך עם ציר X:
מציבים y = 0

דוגמה:
y = 2x + 4  
חיתוך עם Y: (0,4)  
חיתוך עם X: (−2,0)`
    },

    pointOnLine: {
        title: "בדיקת נקודה על ישר",
        text:
`מציבים את ערכי הנקודה במשוואה.

אם מתקבל שוויון – הנקודה על הישר.

דוגמה:
y = x + 2  
נקודה (3,5) → 5 = 3 + 2 ✔`
    },

    parallel: {
        title: "ישרים מקבילים",
        text:
`ישרים מקבילים הם ישרים עם אותו שיפוע.

אם השיפועים שווים – הישרים לא ייפגשו.`
    },

    linearEquation: {
        title: "משוואה עם נעלם אחד",
        text:
`המטרה היא לבודד את הנעלם.

דוגמה:
2x + 4 = 10  
2x = 6  
x = 3`
    },

    transposing: {
        title: "העברת אגפים",
        text:
`כאשר מעבירים איבר אגף:
חיבור נהיה חיסור  
כפל נהיה חילוק  

דוגמה:
x + 7 = 12  
x = 5`
    },

    triangles: {
        title: "משולשים חופפים",
        text:
`משולשים חופפים הם משולשים זהים לגמרי.

צלעות שוות וזוויות שוות.`
    },

    theorems: {
        title: "משפטי חפיפה",
        text:
`משפטים נפוצים:
צלע־זווית־צלע  
זווית־צלע־זווית  
צלע־צלע־צלע`
    },

    angles: {
        title: "זוויות",
        text:
`זווית חדה קטנה מ־90°
זווית ישרה היא 90°
זווית קהה גדולה מ־90°`
    },

    graphs: {
        title: "קריאת גרפים",
        text:
`ציר X אופקי, ציר Y אנכי.

גרף מראה קשר בין משתנים.`
    }
};

function loadTopic(key) {
    currentTopicKey = key;
    document.getElementById("topicTitle").innerText = topics[key].title;
    document.getElementById("explanation").innerText = topics[key].text;
}

/* AI Assistant */

const aiBody = document.querySelector(".ai-body");
const aiInput = document.querySelector(".ai-assistant input");

aiInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && aiInput.value.trim() !== "") {
        const userText = aiInput.value.trim();
        addMessage(userText, "user");
        aiInput.value = "";

        setTimeout(() => {
            const response = getAIResponse(userText);
            addMessage(response, "ai");
        }, 400);
    }
});

function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = `ai-message ${type}`;
    msg.innerText = text;
    aiBody.appendChild(msg);
    aiBody.scrollTop = aiBody.scrollHeight;
}

function getAIResponse(question) {
    const q = question.toLowerCase();

    if (q.includes("דוגמה")) {
        if (currentTopicKey && topics[currentTopicKey]) {
            return "רוצה דוגמה נוספת לנושא הזה? אני יכול להסביר שלב שלב.";
        }
        return "לאיזה נושא אתה מתכוון? שיפוע, משוואות, זוויות או גרפים?";
    }

    if (q.includes("שיפוע")) {
        return "שיפוע הוא היחס בין השינוי ב־Y לשינוי ב־X. הוא מראה כמה הישר עולה או יורד.";
    }

    if (q.includes("משווא")) {
        return "במשוואות המטרה היא לבודד את הנעלם על ידי העברת אגפים ופעולות מתאימות.";
    }

    if (q.includes("נקודה") && q.includes("ישר")) {
        return "כדי לבדוק נקודה על ישר מציבים את הערכים במשוואה ובודקים אם מתקבל שוויון.";
    }

    if (q.includes("מקביל")) {
        return "ישרים מקבילים הם ישרים עם אותו שיפוע ולכן הם לא נפגשים.";
    }

    if (q.includes("זווית")) {
        return "זווית ישרה היא 90 מעלות. פחות מזה חדה, יותר מזה קהה.";
    }

    if (q.includes("גרף")) {
        return "גרף מציג קשר בין משתנים. לרוב X בציר האופקי ו־Y בציר האנכי.";
    }

    if (currentTopicKey && topics[currentTopicKey]) {
        return "השאלה שלך קשורה לנושא הזה. רוצה שאסביר אותו שוב בצורה אחרת?";
    }

    return "תנסה לנסח את השאלה בצורה קצת יותר ממוקדת, ואני אנסה לעזור.";
}
