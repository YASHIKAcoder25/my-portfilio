// 🌙 MODE
document.getElementById("modeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

// 🎯 MOUSE 3D EFFECT
document.addEventListener("mousemove",(e)=>{
    let x = (window.innerWidth/2 - e.pageX)/30;
    let y = (window.innerHeight/2 - e.pageY)/30;

    document.querySelector(".hero").style.transform =
        `rotateY(${x}deg) rotateX(${y}deg)`;
});

// 🤖 CHARACTER REACTION
const character = document.getElementById("character");

document.querySelectorAll(".planet").forEach(p=>{
    p.onclick = ()=>{
        let skill = p.dataset.skill;

        if(skill==="java"){
            character.src="https://media.giphy.com/media/13HgwGsXF0aiGY/giphy.gif";
        }
        else if(skill==="dsa"){
            character.src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif";
        }
        else if(skill==="python"){
            character.src="https://media.giphy.com/media/xT0GqeSlGSRQutO1P2/giphy.gif";
        }
        else{
            character.src="https://media.giphy.com/media/ICOgUNjpvO0PC/giphy.gif";
        }
    }
});
// 💌 OPEN CONTACT POPUP
function openContact(){
    document.getElementById("contactPopup").style.display = "flex";
}

// ❌ CLOSE CONTACT POPUP
function closeContact(){
    document.getElementById("contactPopup").style.display = "none";
}

// 💬 TOGGLE CHAT
function toggleChat(){
    let box = document.getElementById("chatbox");
    box.style.display = (box.style.display === "flex") ? "none" : "flex";
}

// 💬 SEND MESSAGE
function sendMsg(){
    let input = document.getElementById("userMsg");
    let msg = input.value.toLowerCase();
    let chat = document.getElementById("chatBody");

    if(msg === "") return;

    // USER MESSAGE
    chat.innerHTML += `<p class="user">${msg}</p>`;

    let reply = "";

    // 🎯 YOUR DATA ONLY
    if(msg.includes("Hi")){
        reply = "Hello, wassup!!";
    }
    if(msg.includes("skill")){
        reply = "I know JIRA, Serum, Agile, DSA, Java, Python, MS Excel(vloopkiups,Xlookups), MYSQL, HTML, CSS, JavaScript, Git/github, VS Code, Excellent Communication Skills";
    }
    else if(msg.includes("project")){
        reply = "Projects: Whatslyzer, Leo AI Assistant , Yummy Meals, Retail Ryder, Pixel Jumper 🚀";
    }
    else if(msg.includes("about")){
        reply = "I am a Computer Science student with a strong interest in software Developement and problem-solving like DSA in java programming language . I have ean experience with working technologies like java, python, C++, C, react JS and various web development tools and I enjoy building practical projects that solve the real-world problems. I am currently more focused on improving my data structure and algorithm while I m having a good command on that but practice matters and I am seeking opprotunities to grow as a developer and contribute to meaningful projects 🌸";
    }
    else if(msg.includes("Achievments")){
        reply = " 1. My achievments are Project Management Course(Udemy),2.  Excellent Commuication Skills, 3. Member of the google development group (GDG)Community,4.  Gold ranker in project presentation on innovative Startups(2024),5. Student Coucil vice president( Managed hosted all the college events), 6. Gold ranker in all intra school English debate and declamation competitions, 7. Hacker rank Silver ranker in SQL, 8.  TEchspire'26 organizer inter college hackathon (2026).Moment of appreciation.";}
    else{
        reply = "Ask me about skills, projects,Achievments or about Yashika 💖";
    }

    // BOT REPLY
    setTimeout(()=>{
        chat.innerHTML += `<p class="bot">${reply}</p>`;
        chat.scrollTop = chat.scrollHeight;
    },500);

    input.value="";
}