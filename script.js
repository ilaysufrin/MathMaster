let currentTopicKey=null;

const topics={
slope:{
title:"שיפוע משתי נקודות",
text:`כדי למצוא את השיפוע של ישר דרך שתי נקודות משתמשים בנוסחה:
(y2 - y1) / (x2 - x1)

דוגמה:
נקודות: (1,2) ו-(3,6)
חישוב: (6-2)/(3-1) = 4/2 = 2
כלומר, השיפוע הוא 2 (הישר עולה 2 יחידות לכל 1 ביחידת X)`,
game:[
{question:"מה השיפוע בין (2,4) ו-(4,8)?", options:["1","2","4","6"], correct:1}
]
},
slopeMeaning:{
title:"משמעות השיפוע",
text:`השיפוע מראה את כיוון הישר:
- שיפוע חיובי → הישר עולה
- שיפוע שלילי → הישר יורד
- שיפוע 0 → הישר افקי`,
game:[
{question:"שיפוע 3 → הישר עולה או יורד?", options:["עולה","יורד"], correct:0}
]
},
lineEquation:{
title:"משוואת הישר",
text:`משוואת ישר בצורת y=mx+b
- m הוא השיפוע
- b היא נקודת החיתוך עם ציר Y

דוגמה:
y=2x+3
השיפוע=2, חיתוך עם Y=3`,
game:[
{question:"מה השיפוע ב-y=5x+2?", options:["5","2","0","-5"], correct:0}
]
},
xIntercept:{
title:"חיתוך עם ציר X",
text:`כדי למצוא חיתוך עם ציר X:
שווים ל-y=0 ומוצאים את x

דוגמה:
y=2x-4 → 0=2x-4 → x=2`,
game:[
{question:"y=2x-4 חיתוך עם X?", options:["2","-2","4","-4"], correct:0}
]
},
yIntercept:{
title:"חיתוך עם ציר Y",
text:`כדי למצוא חיתוך עם ציר Y:
שווים ל-x=0 ומוצאים את y

דוגמה:
y=3x+6 → x=0 → y=6`,
game:[
{question:"y=3x+6 חיתוך עם Y?", options:["3","6","0","-6"], correct:1}
]
},
pointOnLine:{
title:"האם נקודה על הישר?",
text:`בודקים אם הנקודה מתאימה למשוואת הישר

דוגמה:
נקודה (2,4), ישר y=2x
y=2*2=4 → כן, הנקודה על הישר`,
game:[
{question:"האם (2,4) על y=2x?", options:["כן","לא"], correct:0}
]
},
parallelLines:{
title:"ישרים מקבילים",
text:`שני ישרים מקבילים אם השיפועים שלהם שווים

דוגמה:
y=2x+3 ו-y=2x-5 → מקבילים כי m=2 בשניהם`,
game:[
{question:"y=2x+3 מקביל ל? y=2x-4", options:["כן","לא"], correct:0}
]
},
linearEquation:{
title:"משוואות עם נעלם אחד",
text:`פתרון משוואה עם נעלם:
דוגמה: x+3=7 → x=4
שלב 1: העברת 3 אגפים לצד השני: x=7-3
שלב 2: קבלת הפתרון`,
game:[
{question:"x+5=9", options:["3","4","5","9"], correct:1}
]
},
transposing:{
title:"העברת אגפים",
text:`כאשר מעבירים אגפים לנעלם הנגדי יש לשנות סימן

דוגמה:
x+7=10 → x=10-7 → x=3`,
game:[
{question:"x+7=10 → x=?", options:["3","17","-3","-17"], correct:0}
]
},
triangles:{
title:"יסודות במשולשים",
text:`סכום זוויות בכל משולש = 180°
סוגי משולשים:
- שווה צלעות → כל הזוויות 60°
- שווה שוקיים → שתי זוויות שוות
- שונה צלעות → אין זוויות שוות
דוגמה: זוויות 50° ו-60° → השלישית = 180-50-60=70°`,
game:[
{question:"זוויות 50° ו-60° → השלישית?", options:["70°","80°","90°","60°"], correct:0}
]
},
triangleTheorems:{
title:"משפטי התכנסות",
text:`חוקים חשובים:
- תיכון יוצא מקודקוד לאמצע הצלע מולו
- חוצה זווית מחלק את הזווית לשניים שווים
- גובה – יורד מהקודקוד בזווית ישרה לצלע
- ישרים מקבילים ושווה שוקיים – זוויות שוות`,
game:[
{question:"שוקיים שוות → הזוויות בבסיס?", options:["שוות","שונות"], correct:0}
]
},
angles:{
title:"זוויות",
text:`חוקים:
- זוויות צמודות =180°
- זוויות נגדיות = שוות
- זוויות משלימות = 90°`,
game:[
{question:"זוויות נגדיות חופפות?", options:["כן","לא"], correct:0}
]
},
graphs:{
title:"קריאת גרפים",
text:`לקרוא גרף:
- נקודות על גרף
- שיפוע העלייה או הירידה
- חיתוך צירים
- שינויים בגרף לאורך X`,
game:[
{question:"הנקודה (3,4) על הגרף?", options:["כן","לא"], correct:0}
]
},
medianRightTriangle:{
title:"תיכון במשולש ישר זווית",
text:`התיכון היוצא מקודקוד לזווית הישרה אל היתר שווה למחצית היתר
דוגמה: היתר=10 → התיכון=5`,
game:[
{question:"יתר 10 → אורך התיכון?", options:["10","5","20","8"], correct:1}
]
}
};

/* טעינת נושא */
function loadTopic(key){
currentTopicKey=key;
document.getElementById("topicTitle").innerText=topics[key].title;
document.getElementById("explanation").innerText=topics[key].text;
loadGame(key);
}

/* משחקים */
function loadGame(key){
const gameArea=document.getElementById("gameArea");
const gameList=topics[key].game;
if(!gameList || gameList.length===0){gameArea.innerHTML="אין משחק לנושא הזה כרגע"; return;}
const randomIndex=Math.floor(Math.random()*gameList.length);
const game=gameList[randomIndex];
let html=`<p><strong>${game.question}</strong></p>`;
game.options.forEach((opt,i)=>{
html+=`<button class="game-btn" onclick="checkAnswer(${i},${game.correct})">${opt}</button>`;
});
html+=`<p id="gameResult"></p>`;
gameArea.innerHTML=html;
}

function checkAnswer(selected,correct){
const result=document.getElementById("gameResult");
if(selected===correct){
result.innerText="כל הכבוד! תשובה נכונה 🎉";
result.style.color="green";
}else{
result.innerText="לא נכון, נסה שוב 🙂";
result.style.color="red";
}
}

/* AI */
const aiBody=document.querySelector(".ai-body");
const aiInput=document.querySelector(".ai-assistant input");
aiInput.addEventListener("keydown",e=>{
if(e.key==="Enter" && aiInput.value.trim()){
const text=aiInput.value;
addMessage(text,"user");
aiInput.value="";
setTimeout(()=>addMessage(getAIResponse(text),"ai"),300);
}
});

function addMessage(text,type){
const div=document.createElement("div");
div.className=`ai-message ${type}`;
div.innerText=text;
aiBody.appendChild(div);
aiBody.scrollTop=aiBody.scrollHeight;
}

function getAIResponse(q){
q=q.toLowerCase();
if(q.includes("שיפוע")) return "שיפוע הוא כמה הישר עולה או יורד.";
if(q.includes("תיכון")) return "תיכון יוצא מקודקוד לאמצע הצלע שמולו.";
if(q.includes("חוצה")) return "חוצה זווית מחלק את הזווית לשניים שווים.";
if(q.includes("גובה")) return "גובה הוא ישר מהקודקוד בזווית ישרה לצלע הנגדית.";
if(q.includes("משולש")) return "סכום הזוויות במשולש הוא 180 מעלות.";
if(q.includes("משוואה") || q.includes("נעלם")) return "לבודד את הנעלם ולעבור אגפים במידת הצורך.";
return "תשאל שאלה יותר ממוקדת ואני אעזור.";
}
