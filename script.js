dialogue = [
  "Welcome back to work, you stupid donkey.",
  "I bet you're wondering why we're the only two people here.",
  "Simple: the only customer you're serving today is me.",
  "And I chose you because you're the WORST ****ING CHEF in this restaurant!",
  "(You twat.)",
  "Anyways, today will be a test of your cooking skills. You'll need to solve my riddles to cook a dish for me.",
  "You might be wondering, 'Gordon, why did you make a bunch of riddles?' And to that, I say",
  "don't worry about it.",
  "Anyways, if you fail, you'll be punished. I'll not only fire you...",
  "I'll cancel you on Twitter.",
  "Now go get the ingredients!",
  "If you're not an idiot, you should be able to figure out my riddles. Then, you'll know what to cook for me.",
  "Oh, by the way, DON'T OPEN THE MUSTARD SAFE IN THE CLOSET.",
  "As you might recall, I'm *deathly* allergic to mustard. And we're not serving any mustard today. Obviously.",
  "...Why are you still here? GET THE INGREDIENTS!!",
  "",
  "I see! Gordon wants a cheeseburger!",
  "But not just any burger...",
  "Based on the specific type of tomato and cheese, he must want the DELUXE JORDAN BURGER.",
  "Now I can get all of the other ingredients.",
  "Lettuce...patty...some more tomatoes, just to be safe...",
  "Alright, time to prepare the ingredients! ...Wait a second.",
  "Why are these instructions written in code?",
  "Dang it, Gordon!",
  "Working for this guy is the worst.",
  "I wish he'd stop bossing me around...",
  "",
];
currentLine = 0;
correctSelectionsRemaining = 3;
riddleTwoFails = 0;
riddleTwoSolved = false;
foodSelection = [];
foods = [
  document.getElementById("carrot"),
  document.getElementById("pepperoni"),
  document.getElementById("tomato"),
  document.getElementById("cheese slice"),
  document.getElementById("bun"),
  document.getElementById("bread"),
  document.getElementById("lettuce"),
  document.getElementById("pickles"),
  document.getElementById("pepper"),
  document.getElementById("chili"),
  document.getElementById("chicken"),
  document.getElementById("bagel"),
];
foodDivs = [
  document.getElementById("carrot box"),
  document.getElementById("pepperoni box"),
  document.getElementById("tomato box"),
  document.getElementById("cheese slice box"),
  document.getElementById("bun box"),
  document.getElementById("bread box"),
  document.getElementById("lettuce box"),
  document.getElementById("pickles box"),
  document.getElementById("pepper box"),
  document.getElementById("chili box"),
  document.getElementById("chicken box"),
  document.getElementById("bagel box"),
];
submitButton = document.getElementById("submit");

correct = new Audio("audio/correct.wav");
incorrect = new Audio("audio/incorrect.wav");
suspense = new Audio("audio/dundundun.wav");
click = new Audio("audio/click.wav");

function startEscapeRoom() {
  document.getElementById("dialogueModal").style.display = "none";
  document.getElementById("leftSide").style.display = "block";
  document.getElementById("rightSide").style.display = "block";
}

function hideDialogue() {
  document.getElementById("dialogueModal").style.display = "none";
}

function advanceDialogue() {
  click.load();
  click.play();
  currentLine += 1;
  if (dialogue[currentLine] == "" && !riddleTwoSolved) {
    startEscapeRoom();
  } else if (dialogue[currentLine] == "" && riddleTwoSolved) {
    document.getElementById("dialogueModal").style.display = "none";
    nextEscapeRoomPage();
  } else if (dialogue[currentLine] == "I'll cancel you on Twitter.") {
    suspense.play();
  }
  document.getElementById("dialogueText").textContent = dialogue[currentLine];
}

function goBackDialogue() {
  click.load();
  click.play();
  if (
    currentLine == 0 ||
    dialogue[currentLine] == "I see! Gordon wants a cheeseburger!"
  ) {
    return;
  }
  currentLine -= 1;
  if (dialogue[currentLine] == "I'll cancel you on Twitter.") {
    suspense.play();
  }
  document.getElementById("dialogueText").textContent = dialogue[currentLine];
}

function selectFood(food) {
  if (food.classList.contains("opaque")) {
    return;
  }
  click.load();
  click.play();
  if (
    foodSelection.length == correctSelectionsRemaining ||
    !food.classList.contains("clickable")
  ) {
    return;
  }
  document
    .getElementById(food.id + " box")
    .classList.replace("white", "dark-grey");
  foodSelection.push(food.id);
  food.classList.add("opaque");
  food.classList.remove("clickable");
  if (foodSelection.length == correctSelectionsRemaining) {
    disableEverything();
  }
}

function submit() {
  if (!submitButton.classList.contains("lime")) {
    return;
  }
  incorrect.load();
  correct.load();
  click.load();
  click.play();
  var correctGuesses = 0;
  if (foodSelection.length == correctSelectionsRemaining) {
    if (foodSelection.includes("bun")) {
      correctSelectionsRemaining -= 1;
      correctGuesses += 1;
      document.getElementById("bun box").classList.replace("dark-grey", "lime");
      document.getElementById("bunRiddle").style.color = "lime";
    }
    if (foodSelection.includes("cheese slice")) {
      correctSelectionsRemaining -= 1;
      correctGuesses += 1;
      document
        .getElementById("cheese slice box")
        .classList.replace("dark-grey", "lime");
      document.getElementById("cheeseRiddle").style.color = "lime";
    }
    if (foodSelection.includes("tomato")) {
      correctSelectionsRemaining -= 1;
      correctGuesses += 1;
      document
        .getElementById("tomato box")
        .classList.replace("dark-grey", "lime");
      document.getElementById("tomatoRiddle").style.color = "lime";
    }

    if (correctGuesses == 0) {
      incorrect.play();
      reset();
      if (document.getElementById("tomato box").classList.contains("white")) {
        hint(
          "Hmm, I really need to buy more of that one ingredient. The one that's red, round, and has leaves. What's it called again?"
        );
      } else if (
        document.getElementById("cheese slice box").classList.contains("white")
      ) {
        hint(
          "'You see me on nachos, pasta, and pizza. I am smelly and flat. What am I?' Gosh, I love this book of riddles."
        );
      } else if (
        document.getElementById("bun box").classList.contains("white")
      ) {
        hint(
          "Sesame seeds and butter do NOT mix. Man, I love talking to myself."
        );
      }
    } else {
      correct.play();
      if (correctSelectionsRemaining > 0) {
        reset();
      }
    }
    if (correctSelectionsRemaining == 0) {
      unlockRiddleTwo();
    }
  }
}

function unlockRiddleTwo() {
  submitButton.classList.add("opaque");
  submitButton.classList.remove("clickable");
  submitButton.setAttribute("onclick", "");
  foods.forEach((foodElement) => {
    foodElement.classList.add("opaque");
    foodElement.classList.remove("clickable");
  });
  document.getElementById("riddle").textContent = "RIDDLE 2:";
  document.getElementById("tomatoRiddle").style.color = "black";
  document.getElementById("tomatoRiddle").textContent =
    "Based on these three ingredients, what dish do I want?";
  document.getElementById("cheeseRiddle").style.color = "black";
  document.getElementById("cheeseRiddle").textContent =
    "Click the button, obviously.";
  document.getElementById("bunRiddle").textContent = "";
  document.getElementById("selections").textContent = "";
  document.getElementById("lock").src = "images/unlocked.png";
  document.getElementById("lock").classList.add("clickable");
}

function disableEverything() {
  submitButton.classList.add("clickable");
  submitButton.classList.replace("lime", "red");
  submitButton.classList.add("lime");
  foods.forEach((foodElement) => {
    foodElement.classList.remove("clickable");
    foodElement.classList.add("opaque");
  });
}

function reset() {
  foodSelection = [];
  submitButton.classList.replace("lime", "red");
  submitButton.classList.remove("clickable");
  foods.forEach((foodElement) => {
    console.log(document.getElementById(foodElement.id + " box").classList);
    if (
      !document
        .getElementById(foodElement.id + " box")
        .classList.contains("lime")
    ) {
      foodElement.classList.replace("opaque", "clickable");
    } else {
      console.log(foodElement.classList);
    }
  });
  foodDivs.forEach((div) => {
    div.classList.replace("dark-grey", "white");
  });
}

function showRiddleTwoModal() {
  if (document.getElementById("lock").src.match("images/unlocked.png")) {
    click.load();
    click.play();
    document.getElementById("riddleTwoModal").style.display = "flex";
    document.getElementById("bottomRow").style.display = "none";
    document.getElementById("rightSide").style.display = "none";
  }
}

function riddleTwoSubmit() {
  click.load();
  click.play();
  let guessText = document.getElementById("riddleTwoAnswer").value;
  guessText = guessText.toLowerCase();
  if (guessText.includes("burger")) {
    correct.play();
    endingDialogue();
  } else {
    riddleTwoFails += 1;
    incorrect.play();
    document.getElementById("riddleTwoAnswer").value = "";

    if (riddleTwoFails == 2) {
      hint("Ah, BUGGER! I need to get more CHEESE!");
    } else if (riddleTwoFails == 4) {
      hint(
        "Maybe I can just pop IN AND OUT of the store. Where is it again? MCDONALD street?"
      );
    } else if (riddleTwoFails >= 6) {
      hint("CHEESEBURGER! *cough* Why did I say that?");
    }
  }
}

function hint(hintText) {
  document.getElementById("goBack").style.display = "none";
  document.getElementById("advance").style.display = "none";
  document.getElementById("close").style.display = "block";
  document.getElementById("dialogueText").textContent = hintText;
  document.getElementById("dialogueModal").style.display = "flex";
}

function endingDialogue() {
  riddleTwoSolved = true;
  document.getElementById("leftSide").style.display = "none";
  document.getElementById("riddleTwoModal").style.display = "none";
  document.getElementById("goBack").style.display = "inline";
  document.getElementById("advance").style.display = "inline";
  document.getElementById("close").style.display = "none";
  currentLine += 1;
  document.getElementById("name").textContent = "YOU";
  document.getElementById("portrait").src = "images/you.jpg";
  document.getElementById("dialogueText").textContent = dialogue[currentLine];
  document.getElementById("dialogueModal").style.display = "flex";
}

function nextEscapeRoomPage() {
  window.location.href = "https://mina-cooper.github.io/EscapeRoom-Room2/";
}
