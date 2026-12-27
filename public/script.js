const friends = [
  { id: "biscuit", name: "Biscuit", coat: "Golden & cream bicolor", tag: "THE CHATTERBOX", description: "Always has a lot to squeak about", sound: "Wheek wheek!", audio: "assets/wheek.mp3", interests: "Chatting and snack-time announcements", favoriteFood: "Bell pepper", fact: "Guinea pigs may wheek when they anticipate food." },
  { id: "mochi", name: "Mochi", coat: "Self cream", tag: "THE SWEETHEART", description: "A little fluffball full of love", sound: "Purr purr!", audio: "assets/happy.mp3", interests: "Cozy naps and quiet company", favoriteFood: "Romaine lettuce", fact: "Guinea pigs are social animals and enjoy guinea pig company." },
  { id: "pepper", name: "Pepper", coat: "Chocolate & cream bicolor", tag: "THE DREAMER", description: "A tiny pal with a big imagination", sound: "Chirp chirp!", audio: "assets/chirp.mp3", interests: "Daydreaming and exploring tunnels", favoriteFood: "Cilantro", fact: "Some guinea pigs make a rare, birdlike chirping sound." },
  { id: "poppy", name: "Poppy", coat: "Black & white bicolor", tag: "THE POPCORNER", description: "Loves a joyful jump and twist", sound: "Popcorn!", motion: "popcorn", action: "does a popcorn jump!", interests: "Jumping, twisting, and zooming", favoriteFood: "Green leaf lettuce", fact: "A sudden, joyful jump and twist is called popcorning." },
  { id: "clover", name: "Clover", coat: "Fawn & cream bicolor", tag: "THE PEEKABOO", description: "Loves a cozy little hideout", sound: "Peekaboo!", motion: "peek", action: "hides and peeks out!", interests: "Peekaboo and cozy hideouts", favoriteFood: "Cucumber", fact: "Guinea pigs are prey animals and appreciate places to hide." },
  { id: "truffle", name: "Truffle", coat: "Chocolate, tan & cream tricolor", tag: "THE STRUTTER", description: "Has a very wiggly walk", sound: "Rumble strut!", motion: "strut", action: "does a rumble-strut!", interests: "Wiggly walks and exploring", favoriteFood: "Parsley", fact: "Rumble-strutting can be part of courtship or social displays." },
  { id: "pickle", name: "Pickle", coat: "Black & rust patches", tag: "THE GRUMP", description: "A little chatter means give me space", sound: "Chatter chatter!", motion: "chatter", action: "chatters their teeth!", audio: "assets/chatter.mp3", interests: "Personal space and peaceful naps", favoriteFood: "Green bell pepper", fact: "Teeth chattering can be a warning that a guinea pig wants space." },
  { id: "hazel", name: "Hazel", coat: "Golden & white crested", tag: "THE SNIFFER", description: "Always follows a fascinating scent", sound: "Sniff sniff!", motion: "sniff", action: "sniffs around!", interests: "Exploring hay piles and finding herbs", favoriteFood: "Basil", fact: "Guinea pigs use their keen sense of smell to explore their surroundings." },
  { id: "willow", name: "Willow", coat: "Black & cream Abyssinian", tag: "THE LEAF LOVER", description: "Loves a leafy lettuce lunch", sound: "Leafy lunch!", motion: "wiggle", action: "does a little wiggle!", interests: "Winding tunnels and leafy lunches", favoriteFood: "Romaine lettuce", food: "Lettuce", foodIcon: "🥬", fact: "Romaine lettuce is one leafy green guinea pigs can enjoy as part of a varied diet." },
  { id: "dottie", name: "Dottie", coat: "Lilac & white teddy", tag: "THE HAY HELPER", description: "Happiest in a pile of fresh hay", sound: "Hooray for hay!", motion: "stretch", action: "has a big stretch!", interests: "Cozy hay piles and lazy stretches", favoriteFood: "Grass hay", food: "Hay", foodIcon: "🌾", fact: "Guinea pigs need unlimited grass hay, which helps keep their teeth and digestion healthy." },
  { id: "gus", name: "Gus", coat: "Silver agouti American", tag: "THE PELLET PAL", description: "A little bowl makes a big adventure", sound: "Pellet time!", motion: "zoom", action: "does a speedy zoom!", interests: "Dashing through tunnels and mealtimes", favoriteFood: "Guinea pig pellets", food: "Pellets", foodIcon: "🥣", fact: "Plain, vitamin-C-fortified guinea pig pellets supplement a hay-based diet." },
  { id: "maple", name: "Maple", coat: "Rust & white Dutch", tag: "THE VEGGIE FAN", description: "Likes a colorful mix of veggies", sound: "Veggie time!", motion: "tilt", action: "gives a curious head tilt!", interests: "Meeting friends and exploring the veggie patch", favoriteFood: "Bell pepper and cucumber", food: "Veggies", foodIcon: "🫑", fact: "A variety of guinea-pig-safe vegetables adds nutrients; bell peppers provide vitamin C." }
];

const questions = [
  { question: "What should make up most of a guinea pig's diet?", answers: ["Fresh hay", "Cheese", "Bread"], correct: "Fresh hay", fact: "Guinea pigs need plenty of fresh hay every day." },
  { question: "Which vitamin do guinea pigs need in their diet?", answers: ["Vitamin C", "Vitamin D only", "Vitamin B12 only"], correct: "Vitamin C", fact: "Like humans, guinea pigs can't make their own vitamin C." },
  { question: "What kind of company do guinea pigs usually enjoy?", answers: ["Other guinea pigs", "Being alone all the time", "A bowl of pebbles"], correct: "Other guinea pigs", fact: "Guinea pigs are social animals and enjoy guinea pig company." },
  { question: "What is a guinea pig's joyful jump often called?", answers: ["Popcorning", "Moonwalking", "Tap dancing"], correct: "Popcorning", fact: "A happy guinea pig may suddenly jump and twist, like popcorn popping." },
  { question: "What can help a guinea pig feel safe?", answers: ["A cozy hideout", "A loud alarm", "An empty open cage"], correct: "A cozy hideout", fact: "Guinea pigs are prey animals and appreciate places to hide." },
  { question: "What can rumble-strutting be part of?", answers: ["Courtship or dominance", "Learning to fly", "Growing longer ears"], correct: "Courtship or dominance", fact: "Rumble-strutting can be part of courtship or social displays." },
  { question: "What might teeth chattering mean?", answers: ["Please give me space", "I want a dance lesson", "I'm asking for a bath"], correct: "Please give me space", fact: "Teeth chattering can be a warning that a guinea pig feels threatened or annoyed." },
  { question: "Which sense helps guinea pigs explore their surroundings?", answers: ["Smell", "Echolocation", "Magnetism"], correct: "Smell", fact: "Guinea pigs use their sense of smell to explore and recognize their surroundings." },
  { question: "What are an Abyssinian guinea pig's hair swirls called?", answers: ["Rosettes", "Stripes", "Feathers"], correct: "Rosettes", fact: "Abyssinian guinea pigs have distinctive swirls of hair called rosettes." },
  { question: "What kind of coat is a teddy guinea pig known for?", answers: ["Short and plush", "Feathered", "Covered in scales"], correct: "Short and plush", fact: "Teddy guinea pigs have short, plush-looking coats." },
  { question: "What should a guinea pig always have available to drink?", answers: ["Fresh water", "Soda", "Coffee"], correct: "Fresh water", fact: "Guinea pigs need access to clean, fresh water every day." },
  { question: "What is special about a guinea pig's teeth?", answers: ["They keep growing", "They glow in the dark", "They fall out every week"], correct: "They keep growing", fact: "Guinea pigs' teeth grow continuously throughout their lives." }
];

const cards = document.querySelector("#cards");
const quiz = document.querySelector("#quiz");
const feedback = document.querySelector("#feedback");
const status = document.querySelector("#status");
const deckStage = document.querySelector("#deck-stage");
const deckHint = document.querySelector("#deck-hint");
const toggle = document.querySelector(".sound-toggle");
const sounds = new Map(friends.filter(friend => friend.audio).map(friend => [friend.id, new Audio(friend.audio)]));
let muted = false;
let currentSound = null;
let playRequest = 0;
let shuffledFriends;
let shuffledQuestions;
let slots;
let reward;
let round;
let phase;
const flippedFriends = new Set();

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function pigIllustration(friend) {
  const markings = {
    poppy: '<path d="M66 59C82 46 99 42 119 43c9 20 1 36-8 47-8 10-10 26-18 37-8 10-24 8-35-1-12-10-17-23-14-38 3-13 10-22 22-29z" fill="#454144"/>',
    truffle: '<path d="M45 87c10-21 25-32 44-37-4 17-11 26-13 44-1 16-2 28-14 36-10 7-20 1-24-9-4-10-1-23 7-34z" fill="#604b45"/>',
    pickle: '<path d="M48 75c12-14 25-19 38-23-4 15-13 26-13 40-1 13 0 25-11 33-10 7-21 2-25-8-4-11 1-28 11-42z" fill="#4a3e3a"/><path d="M179 65c17 10 28 24 31 43 2 12-6 22-17 19-9-3-13-15-16-26-3-13-7-26 2-36z" fill="#4a3e3a"/>',
    hazel: '<path d="M106 52q-9-12 3-10 4-13 14-4 10-10 15 3 12-2 7 11-19 13-39 0z" fill="#fffaf0"/>',
    willow: '<g fill="none" stroke="#84776e" stroke-width="4" stroke-linecap="round"><path d="M53 93q-12-10 2-16 13-5 15 8t-12 9q-7-3 0-9"/><path d="M185 93q12-10-2-16-13-5-15 8t12 9q7-3 0-9"/></g>',
    dottie: '<g fill="#a998ae"><ellipse cx="57" cy="91" rx="13" ry="17"/><ellipse cx="186" cy="81" rx="15" ry="12"/><ellipse cx="194" cy="117" rx="8" ry="10"/></g>',
    gus: '<g stroke="#c3c4c0" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M45 95l10-6m-15 23l10-6m4 23l10-6m130-28l10-6m-9 23l10-6m-14 23l10-6"/></g>',
    maple: '<path d="M63 63c14-12 30-18 46-19-9 12-10 30-21 39-9 8-22 8-32 4-5-8-2-17 7-24z" fill="#9e593e"/><path d="M141 44c16 1 32 7 46 19 9 7 12 16 7 24-10 4-23 4-32-4-11-9-12-27-21-39z" fill="#9e593e"/>'
  };
  const snacks = {
    Lettuce: '<path d="M125 144c-7-10-19-5-16 4-7 6-2 17 7 17 5 5 13 5 18 0 9 0 14-11 7-17 3-9-9-14-16-4z" fill="#8bbd70"/><path d="M125 161v-14m0 9-8-6m8 6 8-6" fill="none" stroke="#e0edb3" stroke-width="2" stroke-linecap="round"/>',
    Hay: '<g fill="none" stroke-linecap="round" stroke-width="3"><path d="M117 166l14-23m-7 24 6-23m2 23-5-23" stroke="#c49a59"/><path d="M120 159l-5-5m13 1 5-6m-5 12 6-3" stroke="#a9b775"/></g>',
    Pellets: '<g fill="#9c7d52" stroke="#7f6849" stroke-width="1"><rect x="113" y="149" width="9" height="6" rx="3" transform="rotate(-20 117 152)"/><rect x="124" y="147" width="9" height="6" rx="3" transform="rotate(18 128 150)"/><rect x="119" y="156" width="10" height="6" rx="3"/></g>',
    Veggies: '<path d="M125 147c-7-5-14-1-14 6 0 9 7 14 14 12 7 2 14-3 14-12 0-7-7-11-14-6z" fill="#df7663"/><path d="M125 147v-5m-5 3 5 2 5-3" fill="none" stroke="#749b63" stroke-width="3" stroke-linecap="round"/>'
  };
  const snack = friend.food ? snacks[friend.food] : "";
  if (friend.food && !snack) throw new Error(`Missing snack illustration for ${friend.food}.`);
  return `<svg class="pig" viewBox="0 0 250 220" aria-hidden="true">
    <ellipse cx="70" cy="176" rx="26" ry="15" fill="#b67e68" opacity=".55"/>
    <ellipse cx="181" cy="176" rx="26" ry="15" fill="#b67e68" opacity=".55"/>
    <ellipse class="ear" cx="52" cy="67" rx="25" ry="30" transform="rotate(-27 52 67)"/>
    <ellipse class="ear" cx="198" cy="67" rx="25" ry="30" transform="rotate(27 198 67)"/>
    <ellipse class="fur" cx="125" cy="119" rx="91" ry="77"/>
    <path class="patch" d="M125 43c-28 0-48 18-51 49-4 36 11 67 51 84 40-17 55-48 51-84-3-31-23-49-51-49z"/>
    ${markings[friend.id] || ""}
    <ellipse class="fur" cx="54" cy="142" rx="23" ry="20"/>
    <ellipse class="fur" cx="196" cy="142" rx="23" ry="20"/>
    <ellipse class="left-eye" cx="88" cy="112" rx="8" ry="10" fill="#4a3732"/>
    <ellipse cx="162" cy="112" rx="8" ry="10" fill="#4a3732"/>
    <circle cx="90" cy="109" r="2.8" fill="#fff"/><circle cx="164" cy="109" r="2.8" fill="#fff"/>
    <ellipse cx="70" cy="132" rx="12" ry="6" fill="#eaa19c" opacity=".55"/>
    <ellipse cx="180" cy="132" rx="12" ry="6" fill="#eaa19c" opacity=".55"/>
    <g class="muzzle">
      <ellipse cx="113" cy="137" rx="17" ry="12" fill="#fffaf1"/>
      <ellipse cx="137" cy="137" rx="17" ry="12" fill="#fffaf1"/>
      <path d="M119 130 Q125 126 131 130 Q130 137 125 138 Q120 137 119 130" fill="#b67c79"/>
      <path d="M125 138v5m0 0q-5 5-9 0m9 0q5 5 9 0" fill="none" stroke="#9e7165" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    ${snack ? `<g class="nibble-food">${snack}</g>` : ""}
    <g stroke="#ad8c7e" stroke-width="1.2" stroke-linecap="round" opacity=".7">
      <path d="M103 136l-24-4m24 8l-24 2m68-6l24-4m-24 8l24 2"/>
    </g>
    <ellipse class="fur paw-left" cx="83" cy="181" rx="20" ry="12"/>
    <ellipse class="fur paw-right" cx="167" cy="181" rx="20" ry="12"/>
    <path d="M75 183h3m5 1h3m73 0h3m5-1h3" stroke="#b37c68" stroke-width="2" stroke-linecap="round" opacity=".55"/>
  </svg>`;
}

function portrait(friend) {
  const hideout = friend.motion === "peek" ? '<svg class="hideout" viewBox="0 0 220 100" aria-hidden="true"><path d="M10 100V53Q10 10 110 10t100 43v47z" fill="#c5906c"/><path d="M20 53Q110 -8 200 53" fill="none" stroke="#ad795b" stroke-width="5"/><path d="M70 100V77a40 40 0 0 1 80 0v23z" fill="#845f4c"/><path d="M30 66h24m111 0h24" stroke="#dfad86" stroke-width="4" stroke-linecap="round"/></svg>' : "";
  const food = friend.food ? `<span class="food-badge"><span aria-hidden="true">${friend.foodIcon}</span> ${friend.food}</span>` : "";
  return `<div class="portrait"><span class="sparkle one">✦</span><span class="sparkle two">✳</span><span class="sound-bubble">${friend.sound}</span>${pigIllustration(friend)}${hideout}${food}</div>`;
}

const parade = document.querySelector(".parade");
const paradeTrack = parade.querySelector(".parade-track");
for (const friend of friends) {
  const pig = document.createElement("div");
  pig.className = `parade-pig card ${friend.id}`;
  pig.innerHTML = `${pigIllustration(friend)}<span>${friend.name}</span>`;
  paradeTrack.append(pig);
}

function playParade() {
  parade.classList.remove("running");
  void parade.offsetWidth;
  parade.classList.add("running");
}

paradeTrack.addEventListener("animationend", event => {
  if (event.target === paradeTrack && event.animationName === "parade-run") parade.classList.remove("running");
});
parade.querySelector(".parade-replay").addEventListener("click", playParade);
playParade();

function friendAction(friend) {
  return `${friend.food ? `nibbles ${friend.food.toLowerCase()} and ` : ""}${friend.action || friend.sound}`;
}

function playFriend(friend, button) {
  status.textContent = friend.action ? `${friend.name} ${friendAction(friend)}${friend.audio ? "" : " (Movement only.)"}` : `${friend.name} says ${friend.sound}`;
  button.classList.remove("playing");
  void button.offsetWidth;
  button.classList.add("playing");
  playRequest++;
  if (currentSound) {
    currentSound.pause();
    currentSound.currentTime = 0;
    currentSound = null;
  }
  if (!muted && friend.audio) {
    currentSound = sounds.get(friend.id);
    currentSound.currentTime = 0;
    const request = playRequest;
    currentSound.play().catch(error => {
      if (request === playRequest && error.name !== "AbortError") {
        status.textContent = `Couldn't play ${friend.name}'s sound. Please check your browser's audio settings.`;
      }
    });
  }
}

function renderSlots(placedIndex = -1) {
  const active = document.activeElement;
  const activeFriend = active.closest(".collected-card")?.dataset.friendId;
  const activeControl = active.classList.contains("flip-toggle") ? "flip" : "front";
  let replacementFocus = null;
  cards.replaceChildren();
  slots.forEach((friend, index) => {
    if (friend) {
      const wrapper = document.createElement("div");
      wrapper.className = `collected-card${index === placedIndex ? " landed" : ""}`;
      wrapper.dataset.friendId = friend.id;
      const flipped = flippedFriends.has(friend.id);
      wrapper.innerHTML = `<div class="card-flipper${flipped ? " flipped" : ""}">
        <button type="button" class="card card-front ${friend.id}" data-motion="${friend.motion || "bounce"}"${friend.food ? ' data-food="true"' : ""} aria-label="${friend.name}, ${friend.coat}: ${friendAction(friend)}${friend.food ? `, food friend: ${friend.food}, movement only` : friend.audio ? ", sound and movement" : ", movement only"}">
          ${portrait(friend)}<div class="card-info"><div><div class="name-row"><span class="name">${friend.name}</span><span class="tag">${friend.tag}</span></div><span class="coat">Coat: ${friend.coat}</span><span class="description">${friend.description}</span><span class="card-kind">${friend.food ? `FOOD FRIEND · ${friend.food.toUpperCase()}` : friend.audio ? "SOUND + MOVEMENT" : "MOVEMENT ONLY"}</span></div><span class="play-icon" aria-hidden="true">▶</span></div>
        </button>
        <div class="card-back" id="${friend.id}-details" aria-hidden="${!flipped}">
          <span class="details-kicker">✿ &nbsp; MEET THE SQUEAK SQUAD</span>
          <h3>All about ${friend.name}</h3>
          <dl><div><dt>INTERESTS</dt><dd>${friend.interests}</dd></div><div><dt>FAVORITE FOOD</dt><dd>${friend.favoriteFood}</dd></div><div><dt>GUINEA PIG FACT</dt><dd>${friend.fact}</dd></div></dl>
          <p>Imaginary favorites · real guinea pig facts</p>
        </div>
      </div>
      <button type="button" class="flip-toggle" aria-label="Flip ${friend.name}'s card" aria-controls="${friend.id}-details" aria-expanded="${flipped}">${flipped ? "↻ Back to card" : "↻ See details"}</button>`;
      const front = wrapper.querySelector(".card-front");
      const back = wrapper.querySelector(".card-back");
      const flipper = wrapper.querySelector(".card-flipper");
      const flip = wrapper.querySelector(".flip-toggle");
      if (friend.id === activeFriend) replacementFocus = activeControl === "flip" ? flip : front;
      front.inert = flipped;
      front.setAttribute("aria-hidden", String(flipped));
      front.addEventListener("click", () => playFriend(friend, front));
      front.addEventListener("animationend", event => {
        if (event.target.classList.contains("pig")) front.classList.remove("playing");
      });
      flip.addEventListener("click", () => {
        const isFlipped = flipper.classList.toggle("flipped");
        if (isFlipped) flippedFriends.add(friend.id);
        else flippedFriends.delete(friend.id);
        front.inert = isFlipped;
        front.setAttribute("aria-hidden", String(isFlipped));
        back.setAttribute("aria-hidden", String(!isFlipped));
        flip.setAttribute("aria-expanded", String(isFlipped));
        flip.textContent = isFlipped ? "↻ Back to card" : "↻ See details";
      });
      cards.append(wrapper);
    } else {
      const slot = document.createElement("div");
      slot.className = "empty-slot";
      slot.setAttribute("role", "img");
      slot.setAttribute("aria-label", `Empty collection slot ${index + 1}`);
      slot.innerHTML = `<span class="slot-star">✳</span><strong>YOUR NEXT FRIEND</strong><span>Slot ${index + 1}</span>`;
      cards.append(slot);
    }
  });
  document.querySelector("#discovered").textContent = slots.filter(Boolean).length;
  replacementFocus?.focus({ preventScroll: true });
}

function renderDeck() {
  deckStage.replaceChildren();
  if (phase === "revealing") {
    const card = document.createElement("div");
    card.className = `reward-card card ${reward.id}`;
    card.setAttribute("aria-label", `${reward.name}, ${reward.coat} card`);
    card.innerHTML = `${portrait(reward)}<div class="reward-name">${reward.name} <span>✦</span><small>${reward.coat}</small></div>`;
    deckStage.append(card);
    deckHint.textContent = `${reward.name} is joining your collection!`;
  } else if (phase === "complete") {
    deckStage.innerHTML = '<div class="deck-complete" aria-hidden="true">♥</div>';
    deckHint.textContent = "The whole squeak squad is here!";
  } else {
    deckStage.innerHTML = `<div class="deck-stack${phase === "shuffling" ? " shuffling" : ""}" aria-hidden="true"><div class="deck-back back-one"></div><div class="deck-back back-two"></div><div class="deck-back back-front"><span>✿</span><small>WHEEK & FRIENDS</small></div></div>`;
    deckHint.textContent = phase === "shuffling" ? "Shuffling your surprise..." : "Answer correctly to reveal a friend!";
  }
}

function renderQuiz() {
  document.querySelector("#question-number").textContent = phase === "complete" ? "ALL FRIENDS FOUND" : `QUESTION ${round + 1} OF ${questions.length}`;
  quiz.replaceChildren();
  if (phase === "complete") {
    quiz.innerHTML = `<h3>What a lovely little bunch!</h3><p class="quiz-subtitle">You collected all ${friends.length} friends! Tap their cards to see their moves and hear the sound cards.</p>`;
    document.querySelector("#restart").hidden = false;
    return;
  }
  const question = shuffledQuestions[round];
  const heading = document.createElement("h3");
  heading.textContent = question.question;
  quiz.append(heading);
  const options = document.createElement("div");
  options.className = "answers";
  question.answers.forEach(answer => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = answer;
    button.disabled = phase !== "quiz";
    button.addEventListener("click", () => {
      if (answer !== question.correct) {
        feedback.textContent = "Not quite! Give another answer a try.";
        button.classList.add("incorrect");
        return;
      }
      feedback.textContent = `That's right! ${question.fact}`;
      phase = "shuffling";
      renderQuiz();
      renderDeck();
      setTimeout(() => {
        reward = shuffledFriends[round];
        phase = "revealing";
        renderDeck();
        status.textContent = `${reward.name} is joining your collection!`;
        setTimeout(() => {
          const index = slots.findIndex(slot => !slot);
          if (index === -1) throw new Error("Cannot place a card: the collection is full.");
          placeReward(index);
        }, 900);
      }, 800);
    });
    options.append(button);
  });
  quiz.append(options);
}

function placeReward(index) {
  if (phase !== "revealing" || !reward || slots[index]) return;
  const name = reward.name;
  const friendId = reward.id;
  slots[index] = reward;
  reward = null;
  round++;
  phase = round === friends.length ? "complete" : "quiz";
  feedback.textContent = "";
  renderSlots(index);
  renderDeck();
  renderQuiz();
  status.textContent = phase === "complete"
    ? `You collected all ${friends.length} friends! Tap a card to see what they do.`
    : `${name} joined your collection! Answer the next question to find another friend.`;
  window.dispatchEvent(new CustomEvent("cuycard:discovered", { detail: { friendId } }));
  if (document.activeElement === document.body) {
    if (phase === "complete") document.querySelector("#restart").focus();
    else quiz.querySelector(".answer").focus();
  }
}

window.getCuycardDiscoveries = () => slots.filter(Boolean).map(friend => friend.id);
window.getCuycardStamp = id => {
  const friend = friends.find(item => item.id === id);
  return friend ? pigIllustration(friend) : "";
};

function startGame() {
  playRequest++;
  if (currentSound) {
    currentSound.pause();
    currentSound.currentTime = 0;
  }
  shuffledFriends = shuffle(friends);
  shuffledQuestions = shuffle(questions).map(question => ({ ...question, answers: shuffle(question.answers) }));
  slots = Array(friends.length).fill(null);
  flippedFriends.clear();
  reward = null;
  round = 0;
  phase = "quiz";
  feedback.textContent = "";
  status.textContent = "Your new friends are waiting to be discovered! ♡";
  document.querySelector("#restart").hidden = true;
  document.querySelector("#total").textContent = friends.length;
  renderSlots();
  renderDeck();
  renderQuiz();
}

toggle.addEventListener("click", () => {
  muted = !muted;
  playRequest++;
  if (muted && currentSound) {
    currentSound.pause();
    currentSound.currentTime = 0;
  }
  toggle.setAttribute("aria-pressed", String(muted));
  toggle.setAttribute("aria-label", muted ? "Unmute sounds" : "Mute sounds");
  toggle.querySelector(".sound-label").textContent = muted ? "Sound off" : "Sound on";
});

document.querySelector("#restart").addEventListener("click", () => {
  startGame();
  quiz.querySelector(".answer").focus();
});

startGame();
window.dispatchEvent(new Event("cuycard:ready"));
