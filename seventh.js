// 1. E-Commerce Product Filter
async function getProducts() {
  let response = await fetch("https://fakestoreapi.com/products/");
  let products = await response.json();

  products
    .filter(product => product.price > 100 && product.category === "electronics")
    .forEach(product => {
      console.log(product.title);
      console.log(product.price);
    });
}

getProducts();


// 2. Online Shopping Cart Total
let cart = [
  {product:"Shoes", price:2000, qty:2},
  {product:"Watch", price:1500, qty:1},
  {product:"Bag", price:1000, qty:3}
];

let totalBill = cart.reduce((total, item) => {
  return total + (item.price * item.qty);
}, 0);

console.log("Total Bill:", totalBill);


// 3. Employee Salary Dashboard
let employees = [
  {name:"John", salary:25000},
  {name:"Sam", salary:50000},
  {name:"Ravi", salary:45000},
  {name:"Kumar", salary:30000}
];

employees
  .filter(emp => emp.salary > 40000)
  .map(emp => console.log(emp.name));


// 4. Food Delivery App
let hotels = [
  {hotel:"A2B", rating:4.1},
  {hotel:"KFC", rating:4.7},
  {hotel:"Dominos", rating:4.3}
];

let hotel = hotels.find(h => h.rating > 4.5);

console.log(hotel);


// 5. Student Pass/Fail System
let marks = [45,67,89,90,34];

let passed = marks.every(mark => mark >= 35);

console.log(passed);


// 6. OTP Verification System
let otpList = [1234,4567,7890,9876];

console.log(otpList.includes(4567));


// 7. Movie Booking Timer
let count = 10;

let timer = setInterval(() => {
  console.log(count);

  if(count === 0){
    clearInterval(timer);
    console.log("Booking Closed");
  }

  count--;
},1000);


// 8. Instagram Like Counter
let likes = 0;

let likeTimer = setInterval(() => {
  likes++;
  console.log("Likes:", likes);

  if(likes === 10){
    clearInterval(likeTimer);
  }
},1000);


// 9. Login Authentication
let username = "admin";
let password = "12345";

if(username === "admin" && password === "12345"){
  console.log("Login Success");
}else{
  console.log("Invalid Credentials");
}


// 10. Weather App Simulation
let internet = true;

let weatherPromise = new Promise((resolve,reject)=>{
  if(internet){
    resolve("Weather Data");
  }else{
    reject("No Internet");
  }
});

weatherPromise
  .then(data => console.log(data))
  .catch(error => console.log(error));


// 11. Amazon Product Search
let products = [
  "shirt",
  "tshirt",
  "jeans",
  "formal shirt",
  "watch"
];

let result = products.filter(product =>
  product.includes("shirt")
);

console.log(result);


// 12. YouTube Video Duration
let videos = [10,20,30,40];

let totalTime = videos.reduce((sum,time)=>{
  return sum + time;
},0);

console.log(totalTime);


// 13. Swiggy Order Status
let status = "Preparing";

switch(status){
  case "Placed":
    console.log("Order Placed");
    break;

  case "Preparing":
    console.log("Food is Being Prepared");
    break;

  case "Out for Delivery":
    console.log("Order is On the Way");
    break;

  case "Delivered":
    console.log("Order Delivered");
    break;

  default:
    console.log("Invalid Status");
}


// 14. WhatsApp Chat Analyzer
let chats = ["hi","hello","where","ok","bye"];

let countMessages = 0;

for(let i=0;i<chats.length;i++){
  countMessages++;
}

console.log("Total Messages:", countMessages);


// 15. Netflix Age Restriction
let age = 20;

console.log(
  age >= 18 ? "Watch Movie" : "Access Denied"
);


// 16. Flipkart Product Sorting
let prices = [1200,450,9999,2500,700];

prices.sort((a,b)=>a-b);

console.log(prices);


// 17. Employee Attendance
let attendance = [
  "present",
  "absent",
  "present"
];

let attendanceCount = attendance.reduce((acc,status)=>{
  acc[status] = (acc[status] || 0) + 1;
  return acc;
},{});

console.log(attendanceCount);


// 18. Banking System
let balance = 10000;

function deposit(amount){
  balance += amount;
  console.log("Deposited:", amount);
}

function withdraw(amount){
  balance -= amount;
  console.log("Withdrawn:", amount);
}

function checkBalance(){
  console.log("Balance:", balance);
}

deposit(5000);
withdraw(2000);
checkBalance();


// 19. Zomato Rating Checker
let ratings = [4.5,4.2,2.8,4.7];

let lowRating = ratings.some(rating => rating < 3);

console.log(lowRating);