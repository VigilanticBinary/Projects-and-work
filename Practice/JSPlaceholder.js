let F9launches = 0;
const minorAge =14;
const eligibleAge =16;
if (true) {
    console.log('This Value is true')
} else{
    console.log('This value is false')
}
if (minorAge >= 16){
  console.log('You are eligible for a driving license')
}else if(minorAge > 14)
  {
    console.log('You are 1 year away to become eligible for a driving license')
  }
  else{
    console.log('You are not eligible for a driving license')
      };
//console.log(0.2 >= 0 && 0.2 < 1/3);-contains the && operator which checks if both booleans are true or false
//console.log( true || false);//logical OR operator, checks if one side is true, if one side is true, the result will always be true so it works on the condition as long as one value is true, it always display true (Side here being referred as a boolean)
//console.log(!true);// Logical NOT operator, Flips the initial value to its false value, essentially turns a true value into a false value !true = false !false = true
if (5)
  {
    console.log('truthy');
  }else
    {
      console.log('falsy')
    }
const cartQuantity = 5;
    if (cartQuantity)
      {
        console.log('Cart has products')
      } else if (!0)
      {
        `Cart has had some products before`
      }
/*true ? 'truthy': 'falsy'*//*First value is the condition
The ? is an if statement and : is an else branch
long form:
if(true)
  {
  'truthy
  }else
  {
      'falsy'
    }
The value after the question mark gets saved in the variable if the condition is a variable*/
/*false && console.log('hello');*/ /* Guard Operator &&, Used in short circuit evaluation, such that if the condition is false, the other code is not executed however if the value is true the code is otherwise executed
Long form:
if (condition) condition = false, False displayed in c.log
                condition = true, 'hello' displayed in c.log
  {
    console.log('hello');
  }
*/
//const message = 5 && 'hello';
//console.log(message);
/*Long form:
let message;
if condition()
  {
      message= 'hello';
  }
*/
//const currency = 'EUR' || 'USD';/*|| Default operator, If the first condition is chosen, it will discard the second one, IF the first condition is undefined, it will choose the second one*/


/*function calculateTax(cost, taxDeductible = 0.3)//This function takes a parameter/number (if integers are used)
{
  console.log(cost * taxDeductible);
}
calculateTax(200)//putting a parameter into an executable is called passing a value into the function
calculateTax(500);//5000 and 2000 are called arguments*/
    let computerMove = '';
    let result = '';
    let playerMove = '';
function pickComputerMove()
{
  const randomNumber = Math.random();
        if(randomNumber >= 0 && randomNumber <1/3)
          {
            computerMove = 'Rock';
          }else if(randomNumber >= 1/3 && randomNumber <2/3)
            {
              computerMove = 'Paper';
            }else if(randomNumber >= 2/3 && randomNumber<1)
              {
                computerMove ='Scissors'
              }
              return computerMove;
}
function playGame(Move)
{ playerMove = Move
  computerMove = pickComputerMove();
  if(Move === 'Rock')
    {
      if(computerMove === 'Rock')
        {
          result = 'Tie'
        }else if(computerMove === 'Paper')
          {
            result = 'You lose'
          }else if(computerMove === 'Scissors')
            {
              result = 'You win'
            }

    }else if(Move === 'Paper'){
      if(computerMove === 'Rock')
        {
          result = 'You win';
        }else if(computerMove === 'Paper')
          {
            result ='Tie';
          }else if(computerMove === 'Scissors')
            {
              result = 'You lose';
            }

    }else if(Move === 'Scissors')
      {
        if(computerMove === 'Rock')
          {
            result = 'You lose';
          }else if(computerMove === 'Paper')
            {
              result ='You win';
            }else if(computerMove === 'Scissors')
              {
                result='Tie';
              }
      }
      if (result === 'You win')
        {
          score.Wins  +=1;
        }else if(result === 'You lose')
          {
            score.Losses   +=1;
          }else if(result === 'Tie')
            {
              score.Ties  +=1;
            }

            localStorage.setItem('score', JSON.stringify(score));
            localStorage.setItem('playerMove', JSON.stringify(playerMove))
            localStorage.setItem('result', JSON.stringify(result))
            updateScore()
  console.log(`User picked ${playerMove}. Algorithmic notation factored in. Algorithm decides, ${result}`)
}
let score =JSON.parse(localStorage.getItem('score')) ||
{
  Wins: 0,
  Losses: 0,
  Ties: 0,
}

function updateScore(){
  document.querySelector('.Score-tab')
  .innerHTML = `Wins: ${score.Wins} : Losses: ${score.Losses}: Ties: ${score.Ties}.`;
  document.querySelector('.Result-tab')
      .innerHTML = `${result}`;
  document.querySelector('.Move-tab')
      .innerHTML = `You: ${playerMove}: Computer: ${computerMove}`;
  }

const falconSeries = {
  Rocket1: {
    name: 'Falcon 9',
    Flights:{
      Successes: 399,
      Landings: 364,
      Refight: 336,
      Failed: 3,
      Total:  402,
    }
  },
  Rocket2: {
    name: 'Falcon Heavy',
    Flights:{
      Successes: 11,
      Landings: 16,
      Total: 11,
    }
  },
  Rocket3: {
    name: 'Falcon 1',
    Flights:{
      Successes:2,
      Failed:3,
      Total:5,
    }
  },
  Rocket4: {
    name: 'Starship',
      FlightTest: {
          Flights: 5,
          'Booster-Catches': 1
      }
  },
  fun: function test()
  {
    console.log(`Simply a test of function inside objects`)
  },
};
console.log(falconSeries.Rocket4.FlightTest.Flights);
console.log(falconSeries.Rocket4.FlightTest['Booster-Catches']);
falconSeries.fun();

console.log(JSON.stringify(falconSeries));
const falconSeriesJson = JSON.stringify(falconSeries);
console.log(JSON.parse(falconSeriesJson));

const{Rocket4: Starship} = falconSeries
console.log(Starship);

console.log(document.body);
console.log(typeof document.body);
//console.log(document.body.innerHTML);



//Section 2
let buttonElem = document.querySelector('.Sign-in-button')
function signedInVerify()
{
if(buttonElem.innerHTML === 'Sign in')
  {
    buttonElem.innerHTML = 'Signed in'
    buttonElem.classList.add('Signed-in-button')
  }else
    {
      buttonElem.innerHTML = 'Signed in'
      buttonElem.classList.remove('Signed-in-button')
    }
}

function CalcCost() {
let inputElem = document.querySelector('.inputQuery')
inputElem.value
let totalCost = Number(inputElem.value)
if(totalCost < 40)
  {
    totalCost = totalCost + 10
  }
document.querySelector('.Totals').innerHTML = `$${totalCost}`
}
function handleCostKeydown(event) {
  if(event.key === 'Enter')
    {
      CalcCost();
    }
}
function signInHotkey(hotkeyEvent)
{
let signInVar = document.querySelector('.Sign-in-button')

  if(hotkeyEvent.key === 'Enter')
    {
      hotkeyEvent.target.signInVar.classList.add('Signed-in-button')
    }
}
