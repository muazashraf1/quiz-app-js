const array = [
    {
        qtn: "What does HTML stand for?",
        option : ["Hyper Text Markup Language", "Hyperlink and Text Markuo Language", "Highly Text Markup Language","Hyper Transfer Markup language"],
        rightOption : "Hyper Text Markup Language",
    },

    {
       qtn : "Which HTML tag is used to create an ordered list?",
       option : ["ul", "li", "ol", "dl"],
       rightOption : "ol"
    },

    {
        qtn : "What does CSS stand for?",
        option : ["Computer Style Sheet", "Creative Style Sheet", "Cascading Style Sheet", "Colorful Style Sheet"],
        rightOption : "Cascading Style Sheet"
    },

    {
        qtn : "Which CSS property is used to change the text color of an element?",
        option : ["taxt-color", "color", "font-color", "text-style"],
        rightOption : "color"
    },

    {
        qtn : "What is JavaScript primarily used for in web development?",
        option : ["Styling web pages", "Creating web pages layouts", "Enhancing the user interface", "Server-side scripting"],
        rightOption : "Enhancing the user interface"
    },

    {
        qtn : "What is JavaScript primarily used for in web development?",
        option : ["var", "variable", "declare", "let"],
        rightOption : "var"
    },

    {
        qtn : "What is the purpose of the 'href' attribute in an HTML 'a' tag?",
        option : ["Define the link's content", "Sets the link's text color", "Specifies the link's destination", "Add a border around the link"],
        rightOption : "Specifies the link's destination"
    },

    {
        qtn : " Which HTML tag is used for creating a table?",
        option : ["table", "tr", "td", "th"],
        rightOption : "table"
    },

    {
        qtn : "Which CSS property is used to control the spacing between elements?",
        option : ["margin", "padding", "border", "spacing"],
        rightOption : "margin"
    },

    {
        qtn : "What is the purpose of the 'querySelector' method in JavaScript?",
        option : ["To select the first matiching element in DOM", "To creat a new element", "To add event listnner to element", "To change the page URL"],
        rightOption : "To select the first matiching element in DOM"
    }, 

    {
        qtn : "Which HTML tag is used for creating a hyperlink?",
        option : ["link", "url", "a", "hyperlink"],
        rightOption : "url"
    }
];


const startBtn = document.querySelector(".start-btn");
const nextBtn = document.querySelector(".next");
const questions = document.querySelector(".question");
const optionContainer = document.querySelector(".opt");
const main = document.querySelector(".main");


let count = 0;
let score = 0;
startBtn.addEventListener("click", () => {
    nextBtn.style.display = "inline-block";
    startBtn.style.display = "none"
    display();
})

let display = () => {
    questions.innerHTML = `${count + 1} : ${array[count].qtn}`;
    nextBtn.style.display = "none"

    optionContainer.innerHTML = "";

    array[count].option.forEach((options) => {
        optionContainer.innerHTML += `
            <button class="option-btn" onClick="handleClick(event)">${options}</button>
        `
    })

};

const handleClick = (e) => {
    // console.log(e.target);

    const selectedOption = e.target.innerText;
    // console.log(selectedOption);

    const correctOption = array[count].rightOption;
    // console.log(correctOption);

    const res = selectedOption === correctOption

    if(res){
        e.target.style.backgroundColor = "green"
        score++
    } else {
        e.target.style.backgroundColor = "red"
    }


    nextBtn.style.display = "inline-block"
    
    const optionBtns = document.querySelectorAll(".option-btn")

    optionBtns.forEach((btn) => {
        if(btn.innerText === correctOption){
            btn.style.backgroundColor = "green";
        }

        btn.disabled = true
    })
    
}

nextBtn.addEventListener("click", () => {
    count++

    // console.log(array.length);
    // console.log(count);

    if(count === array.length) {
        main.innerHTML = `
          <h1>Quiz App</h1>
          <h1>Score: ${score} out of ${array.length}</h1>
          <h1>Wrong: ${array.length - score}</h1>
          <button onclick="window.location.reload()">Start Again</button>
        `
    }else {
        display()
    }

    
})

