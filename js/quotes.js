const quotes = [
    {
        quote : "Life if full of ups and downs" ,
        author : "someone" ,
    } ,
    {
        quote : "Live as if you were to die tomorrow" ,
        author : "someone" ,
    } ,
    {
        quote : "Believe in yourself" ,
        author : "someone" ,
    } ,
    {
        quote : "Past is just past" ,
        author : "someone" ,
    } ,
    {
        quote : "The only cure for grief is action" ,
        author : "someone" ,
    } ,
    {
        quote : "Waste no fresh tears over old griefs" ,
        author : "someone" ,
    } ,
    {
        quote : "Seize the day" ,
        author : "someone" ,
    } ,
    {
        quote : "Life is for one generation ; a good name is forever" ,
        author : "someone" ,
    } ,
    {
        quote : "Tough times never last , but though people do" ,
        author : "someone" ,
    } ,
    {
        quote : "We live , not as we wish , but as we can" ,
        author : "someone" ,
    } ,
    {
        quote : "Don't dream , Be it" ,
        author : "someone" ,
    }
]

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;