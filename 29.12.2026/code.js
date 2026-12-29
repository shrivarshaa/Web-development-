/*love calculator*/ 
prompt("What is your name");
prompt("What is their name");

var loveScore = Math.random() * 100;
loveScore = Math.floor(loveScore) + 1;
alert("Your loveScore is " + loveScore + "%");

/*leap year*/
function isLeap(year) {   
if((year % 4 == 0 && year % 100 != 0) || year % 400 == 0){
    return "Leap year";
}
else
{
    return "Not Leap year";
}
}

/*list*/
var guestList = ["varshaa","aswi","sha","mahi","abe","nive"];
var guestName = prompt("Enter the name:");
if(guestList.includes(guestName)){
    alert("Welcome");
}
else {
    alert("May be nexttime");
}



/*fizzbuzz*/
var output =[];
var count = 1;

function fizzbuzz(){
    if(count % 3 ===0 && count % 5 ===0){
        output.push("fizzbuzz");
    }
    else if(count % 3 === 0){
        output.push("fizz");
    }
    else if(count % 5 === 0){
        output.push("buzz");
    }
    else{
        output.push(count);
    }

    count++;
}


/*lunch payment*/
function whosPaying(names) {
    var numberOfPeople = names.length;
    var randompeoplepos = Math.floor(Math.random() * numberOfPeople);
    var randomperson = names[randompeoplepos];
    
    return randomperson + " is going to buy lunch today";
}

/*beer*/
function beer(){
     var count = 1;
     while(count < 100){
        console.log(count + " bottles of beer on the wall, "+ count + "bottles of beer," + "Take 1 down,pass it around, "+ (count - 1) + "bottles of beer on the wall.")
        count++;
     }   
}

/*fibonacci*/
function fibonacciGenerator (n) {
   var output = [0,1];
   for(var i = 2;i < n ; i++){
       output[i] = output[i-1] + output[i-2];
   }
   return output;
}
console.log(fibonacciGenerator(3));


/*change button colour*/
document.querySelector("button").style.backgroundColor = "yellow";
'yellow'


/*practice*/
document.querySelector("h1").innerHTML = "Good Bye";
'Good Bye'
document.querySelector("h1").innerHTML = "<em>Good Bye</em>";
'<em>Good Bye</em>'

*/getter and setter*/
document.querySelector("a").getAttribute("href");
document.querySelector("a").setAttribute("href", "https://www.youtube.com");