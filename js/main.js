let oyinchi = document.querySelector("#player1"),
  robot = document.querySelector("#player2");

const tosh = document.querySelector("#tosh"),
  qogoz = document.querySelector("#qogoz"),
  qaychi = document.querySelector("#qaychi");

let message = document.querySelector(".message");

const arr = ["tosh", "qogoz", "qaychi"];
let oyinchiBali = 0;
let robotBali = 0;

function playGame(userChoice) {
  const arrIndx = Math.floor(Math.random() * arr.length);
  const robotTanladi = arr[arrIndx];
  console.log("Robot tanladi:", robotTanladi);

  if (
    (userChoice === "tosh" && robotTanladi === "qaychi") ||
    (userChoice === "qogoz" && robotTanladi === "tosh") ||
    (userChoice === "qaychi" && robotTanladi === "qogoz")
  ) {
    message.textContent = "You Win";
    oyinchiBali++;
    oyinchi.textContent = oyinchiBali;
  } else if (userChoice === robotTanladi) {
    message.textContent = "Same";
  } else {
    message.textContent = "You Lose";
    robotBali++;
    robot.textContent = robotBali;
  }
}

tosh.addEventListener("click", () => playGame("tosh"));
qogoz.addEventListener("click", () => playGame("qogoz"));
qaychi.addEventListener("click", () => playGame("qaychi"));

document.querySelector(".refresh").addEventListener("click", function () {
  location.reload();
});
