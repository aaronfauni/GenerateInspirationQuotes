const messages = [
    {
        message: 'Be yourself; everyone else is already taken.',
        author: 'Oscar Wilde'
    },
    {
        message: "You've gotta dance like there's nobody watching,"
                 + "Love like you'll never be hurt,"
                 + "Sing like there's nobody listening,"
                 + "And live like it's heaven on earth.",
        author: 'William W. Purkey'
    },
    {
        message: 'Be the change that you wish to see in the world.',
        author: 'Mahatma Gandhi'
    }
];

let randNum = Math.floor(Math.random() * messages.length);
let messageData = messages[randNum];

console.log(messageData.message, `\n\n\t-${messageData.author}`);