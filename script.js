
/*function clearList(){
    const list = document.getElementById('list');
    list.textContent = '';
}

let count = 0;
function increase(){
    count++;
    document.getElementById('count').textContent = count;
    
}
function decrease(){
    count--;
    document.getElementById('count').textContent = count;
}
function reset(){
    count = 0;
    document.getElementById('count').textContent = count;
}


function addTask(){
    const input = document.getElementById('task');
    const list = document.getElementById('list');

    if(input.value === ''){
        return;
    }
    else{
        const li = document.createElement('li');
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
    }
}


function changeBackground(){
    const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray', 'cyan', 'magenta', 'lime', 'teal', 'maroon', 'navy', 'olive', 'silver', 'gold', 'white', 'black', 'coral', 'turquoise', 'violet', 'indigo', 'salmon', 'khaki', 'plum', 'orchid', 'crimson', 'azure', 'beige', 'lavender', 'mint', 'peach', 'apricot', 'emerald', 'sapphire', 'ruby', 'amber', 'topaz', 'jade', 'charcoal', 'ivory', 'cerulean', 'fuchsia', 'periwinkle', 'chartreuse', 'carmine', 'vermilion', 'sepia', 'ochre'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}*/


function getQuote(){

    

    const quote = document.getElementById('quote');
    const author = document.getElementById('author');
 const quotes = [
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don’t be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
  { text: "If you want to achieve greatness, stop asking for permission.", author: "Unknown" },
  { text: "Opportunities don't happen, you create them.", author: "Chris Grosser" },
  { text: "Great things never come from comfort zones.", author: "Roy T. Bennett" },
  { text: "Don’t wait. The time will never be just right.", author: "Napoleon Hill" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Sometimes later becomes never. Do it now.", author: "Unknown" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" },
  { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
  { text: "Perseverance is not a long race; it is many short races one after the other.", author: "Walter Elliot" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
  { text: "Your limitation—it’s only your imagination.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs" },
  { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
  { text: "You don’t have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Act as though it were impossible to fail.", author: "Dorothea Brande" },
  { text: "When you have a dream, you’ve got to grab it and never let go.", author: "Carol Burnett" },
  { text: "Try to be a rainbow in someone’s cloud.", author: "Maya Angelou" },
  { text: "You define your own life. Don’t let other people write your script.", author: "Oprah Winfrey" },
  { text: "Nothing is impossible. The word itself says ‘I’m possible!’", author: "Audrey Hepburn" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "We generate fears while we sit. We overcome them by action.", author: "Dr. Henry Link" }
];

    const randomIndex = Math.floor(Math.random() *  (quotes.length) - 0);
    quote.textContent = `${quotes[randomIndex].text}`;
    author.textContent = `Author: ${quotes[randomIndex].author}`;

   function  backgroundColor(){
    const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray', 'cyan', 'magenta', 'lime', 'teal', 'maroon', 'navy', 'olive', 'silver', 'gold', 'white', 'black', 'coral', 'turquoise', 'violet', 'indigo', 'salmon', 'khaki', 'plum', 'orchid', 'crimson', 'azure', 'beige', 'lavender', 'mint', 'peach', 'apricot', 'emerald', 'sapphire', 'ruby', 'amber', 'topaz', 'jade', 'charcoal', 'ivory', 'cerulean', 'fuchsia', 'periwinkle', 'chartreuse', 'carmine', 'vermilion', 'sepia', 'ochre'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}
backgroundColor()
}




