const desktop = document.querySelector("#desktop");
const pet = document.querySelector("#pet");
const partnerPet = document.querySelector("#partnerPet");
const catArt = document.querySelector("#catArt");
const partnerCatArt = document.querySelector("#partnerCatArt");
const accessoryLayer = document.querySelector("#accessoryLayer");
const bubble = document.querySelector("#bubble");
const partnerBubble = document.querySelector("#partnerBubble");
const sparkle = document.querySelector("#sparkle");
const partnerSparkle = document.querySelector("#partnerSparkle");
const food = document.querySelector("#food");
const waterProp = document.querySelector("#waterProp");
const toastStack = document.querySelector("#toastStack");
const timeCard = document.querySelector("#timeCard");
const desktopActions = document.querySelector("#desktopActions");
const statsPanel = document.querySelector("#statsPanel");
const todoPanel = document.querySelector("#todoPanel");
const catDataPanel = document.querySelector("#catDataPanel");
const featurePanel = document.querySelector("#featurePanel");
const accessoryPanel = document.querySelector("#accessoryPanel");
const accessoryList = document.querySelector("#accessoryList");
const pomodoroPanel = document.querySelector("#pomodoroPanel");
const pomodoroTime = document.querySelector("#pomodoroTime");
const pomodoroStatus = document.querySelector("#pomodoroStatus");
const pomodoroMinutes = document.querySelector("#pomodoroMinutes");
const startPomodoroButton = document.querySelector("#startPomodoro");
const pausePomodoroButton = document.querySelector("#pausePomodoro");
const resetPomodoroButton = document.querySelector("#resetPomodoro");
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const moodLine = document.querySelector("#moodLine");
const moodMeter = document.querySelector("#moodMeter");
const energyMeter = document.querySelector("#energyMeter");
const hungerMeter = document.querySelector("#hungerMeter");
const moodValue = document.querySelector("#moodValue");
const energyValue = document.querySelector("#energyValue");
const hungerValue = document.querySelector("#hungerValue");
const bondCurryValue = document.querySelector("#bondCurryValue");
const bondPepperValue = document.querySelector("#bondPepperValue");
const bondDuoValue = document.querySelector("#bondDuoValue");
const catDataTitle = document.querySelector("#catDataTitle");
const activityRange = document.querySelector("#activityRange");
const toggleSoundButton = document.querySelector("#toggleSound");
const accessoryStatus = document.querySelector("#accessoryStatus");
const clearAccessoryButton = document.querySelector("#clearAccessory");
const desktopMode = new URLSearchParams(location.search).get("mode") === "desktop";

const accessoryCatalog = [
  { id: "crown", name: "小皇冠", desc: "本喵的小王冠", icon: "👑", slot: "head" },
  { id: "bowCollar", name: "黑色小礼帽", desc: "正式的小礼帽", icon: "🎩", slot: "head" },
  { id: "bellCollar", name: "小铃铛发夹", desc: "清脆的耳边小铃铛", icon: "🔔", slot: "head" },
  { id: "beret", name: "小帽子", desc: "俏皮画家帽", icon: "🧢", slot: "head" },
  { id: "blueScarf", name: "蓝格发箍", desc: "优雅的格纹发箍", icon: "🔷", slot: "head" },
  { id: "roundGlasses", name: "星月光效", desc: "不遮脸的温柔光效", icon: "✨", slot: "effect" },
  { id: "redScarf", name: "红绒睡帽", desc: "暖乎乎的小睡帽", icon: "🧢", slot: "head" },
  { id: "sunflowerClip", name: "向日葵发夹", desc: "元气向日葵", icon: "🌻", slot: "head" },
  { id: "backpack", name: "小猫耳发箍", desc: "冒险感猫耳发箍", icon: "🐾", slot: "head" },
  { id: "starHeadband", name: "星星发箍", desc: "闪亮小星星", icon: "⭐", slot: "head" },
];
const accessories = Object.fromEntries(accessoryCatalog.map((item, index) => [item.id, { ...item, order: index + 1 }]));

const cats = {
  ragdoll: {
    name: "咖喱",
    personality: "温柔、黏人，喜欢抖动顺滑黑尾巴",
    messages: ["咖喱在看你。", "尾巴抖一下。", "摸摸头也可以。", "要喝水吗？", "我巡视完这一圈就回来。", "你的键盘声像小雨。", "我会安静一点。", "今天也有好好坐在这里。"],
    colors: {
      body: "#7b6448",
      belly: "#efe6d0",
      point: "#17110f",
      muzzle: "#fff7e9",
      eye: "#8dc9ff",
      paw: "#ffffff",
      pad: "#14100f",
      stripe: "rgba(255,255,255,0.16)",
    },
  },
  maine: {
    name: "胡椒",
    personality: "聪明、好奇，小猫身子长，尾巴蓬松",
    messages: ["胡椒发现了新东西。", "看这里。", "我可以跑过去。", "粉爪爪收好啦。", "刚才那个光标是不是在动？", "我想钻进一个盒子。", "咪，我在监听你的鼠标。", "我刚才没有捣乱。"],
    colors: {
      body: "#7f8583",
      belly: "#f5f6ee",
      point: "#394044",
      muzzle: "#f7f7ed",
      eye: "#c5b76a",
      paw: "#ffffff",
      pad: "#f1a9a4",
      stripe: "#363d42",
    },
  },
};

const state = {
  cat: desktopMode ? "ragdoll" : localStorage.getItem("catPet.current") || "ragdoll",
  x: window.innerWidth * 0.58,
  y: window.innerHeight * 0.62,
  targetX: 0,
  targetY: 0,
  mood: 68,
  energy: 72,
  hunger: 32,
  bondCurry: Number(localStorage.getItem("catPet.bondCurry") || localStorage.getItem("catPet.bond") || 42),
  bondPepper: Number(localStorage.getItem("catPet.bondPepper") || localStorage.getItem("catPet.bond") || 42),
  bondDuo: Number(localStorage.getItem("catPet.bondDuo") || localStorage.getItem("catPet.bond") || 42),
  coolingDown: false,
  dragging: false,
  partnerDragging: false,
  muted: localStorage.getItem("catPet.muted") === "true",
  activity: Number(localStorage.getItem("catPet.activity") || 2),
  mode: localStorage.getItem("catPet.mode") || "free",
  duo: localStorage.getItem("catPet.duo") === "true",
  lastInteraction: Date.now(),
  reminderTimers: [],
  stats: readDailyStats(),
  todos: readTodos(),
  unlockedAccessories: readUnlockedAccessories(),
  activeAccessory: localStorage.getItem("catPet.activeAccessory") || "",
  pomodoroMinutes: Number(localStorage.getItem("catPet.pomodoroMinutes") || 25),
  pomodoroRemaining: Number(localStorage.getItem("catPet.pomodoroMinutes") || 25) * 60,
  pomodoroRunning: false,
  resting: false,
  partnerX: window.innerWidth * 0.42,
  partnerY: window.innerHeight * 0.62,
  scale: 1,
  partnerScale: 0.74,
  mouseX: window.innerWidth / 2,
  mouseY: window.innerHeight / 2,
};

let audioContext;
let motionTimer;
let bubbleTimer;
let hungerTimer;
let hourlyTimer;
let eyeTimer;
let toolbarTimer;
let timeCardTimer;
let catDataTimer;
let pomodoroTimer;
let phraseTimer;
let headPet = { lastX: 0, travel: 0, lastAt: 0 };
let partnerHeadPet = { lastX: 0, travel: 0, lastAt: 0 };
let partnerBubbleTimer;
let eyeTrack = { x: 0, y: 0, at: 0, sparkleAt: 0 };
let clickBurst = [];
let partnerClickBurst = [];
let audioRecoveryTimer;
let focusMilestonesShown = new Set(JSON.parse(localStorage.getItem("catPet.focusMilestonesShown") || "[]"));

function catSvg(catKey) {
  const c = cats[catKey].colors;
  const isMaine = catKey === "maine";
  const bodyScale = isMaine ? "scale(1.08 0.88)" : "scale(1 1)";
  const tailWidth = isMaine ? 26 : 15;
  const whisker = "#f8f6ee";
  const stripes = isMaine
    ? `
      <path d="M60 54 C84 43 118 45 143 58" fill="none" stroke="${c.stripe}" stroke-width="3" opacity=".7"/>
      <path d="M66 70 C92 62 120 64 145 76" fill="none" stroke="${c.stripe}" stroke-width="3" opacity=".58"/>
      <path d="M82 92 C105 85 128 88 147 99" fill="none" stroke="${c.stripe}" stroke-width="3" opacity=".45"/>
      <path d="M74 24 L84 41 M123 22 L113 42" stroke="${c.stripe}" stroke-width="3" opacity=".75"/>
    `
    : `
      <path d="M68 58 C90 51 115 53 136 64" fill="none" stroke="${c.stripe}" stroke-width="2" opacity=".28"/>
    `;

  return `
    <svg viewBox="0 0 220 190" aria-hidden="true" pointer-events="visiblePainted">
      <g class="body-wrap">
        <ellipse cx="112" cy="122" rx="${isMaine ? 78 : 70}" ry="${isMaine ? 42 : 48}" fill="${c.body}" transform="translate(0 0) ${bodyScale} translate(${isMaine ? -8 : 0} ${isMaine ? 16 : 0})"/>
        <ellipse cx="115" cy="131" rx="${isMaine ? 43 : 39}" ry="${isMaine ? 30 : 34}" fill="${c.belly}" opacity=".96"/>
        <path class="tail" d="M166 123 C205 116 216 139 199 154 C185 166 168 150 154 142" fill="none" stroke="${catKey === "ragdoll" ? "#120f0e" : c.point}" stroke-width="${tailWidth}" stroke-linecap="round"/>
        ${isMaine ? `<path class="tail" d="M166 123 C202 113 218 135 204 154" fill="none" stroke="#c7cdca" stroke-width="10" stroke-linecap="round" opacity=".55"/>` : ""}

        <g transform="translate(45 18)">
          <path class="ear-left" d="M38 28 L24 0 L60 16 Z" fill="${c.point}"/>
          <path class="ear-right" d="M118 28 L137 0 L98 16 Z" fill="${c.point}"/>
          ${isMaine ? `<path d="M24 0 L17 -12 M137 0 L146 -13" stroke="#d7dcda" stroke-width="3" stroke-linecap="round"/>` : ""}
          <ellipse cx="80" cy="58" rx="55" ry="48" fill="${c.body}"/>
          <path d="M35 34 C49 13 111 12 126 34 C121 66 105 86 80 88 C54 87 39 66 35 34 Z" fill="${c.point}" opacity="${isMaine ? ".14" : ".9"}"/>
          <path d="M71 55 C61 66 54 75 51 88 C68 91 86 89 95 80 C89 69 83 61 71 55 Z" fill="${c.muzzle}"/>
          <ellipse cx="61" cy="54" rx="9" ry="12" fill="${c.eye}" class="eye"/>
          <ellipse cx="100" cy="54" rx="9" ry="12" fill="${c.eye}" class="eye"/>
          <circle class="pupil" cx="63" cy="56" r="4.5" fill="#171c1f"/>
          <circle class="pupil" cx="102" cy="56" r="4.5" fill="#171c1f"/>
          <circle cx="58" cy="49" r="2" fill="#fff"/>
          <circle cx="97" cy="49" r="2" fill="#fff"/>
          <path d="M78 68 C75 63 84 63 81 68 C80 70 79 70 78 68 Z" fill="${catKey === "ragdoll" ? "#100c0d" : "#171b1e"}"/>
          <path d="M79 69 C75 75 69 76 65 72 M79 69 C84 76 91 76 95 72" fill="none" stroke="#221718" stroke-width="2" stroke-linecap="round"/>
          <ellipse class="tongue" cx="80" cy="77" rx="7" ry="10" fill="#ef8f96"/>
          <ellipse class="yawn-mouth" cx="80" cy="76" rx="15" ry="20" fill="#241414"/>
          <path d="M53 69 C29 61 17 61 4 65 M54 75 C30 77 18 82 8 91 M104 69 C129 61 142 61 154 65 M103 75 C127 77 139 82 149 91" stroke="${whisker}" stroke-width="2" stroke-linecap="round"/>
          ${stripes}
        </g>

        <g class="front-paws">
          <g class="paw-left">
            <path d="M75 137 C65 153 66 166 82 166 C94 165 95 153 89 139" fill="${catKey === "ragdoll" ? c.point : c.body}"/>
            <ellipse cx="81" cy="164" rx="14" ry="8" fill="${c.paw}"/>
            <circle cx="75" cy="164" r="2" fill="${c.pad}" opacity=".84"/>
            <circle cx="81" cy="163" r="2.1" fill="${c.pad}" opacity=".84"/>
            <circle cx="87" cy="164" r="2" fill="${c.pad}" opacity=".84"/>
          </g>
          <g class="paw-right">
            <path d="M130 137 C121 153 122 166 138 166 C150 165 151 153 144 139" fill="${catKey === "ragdoll" ? c.point : c.body}"/>
            <ellipse cx="138" cy="164" rx="14" ry="8" fill="${c.paw}"/>
            <circle cx="132" cy="164" r="2" fill="${c.pad}" opacity=".84"/>
            <circle cx="138" cy="163" r="2.1" fill="${c.pad}" opacity=".84"/>
            <circle cx="144" cy="164" r="2" fill="${c.pad}" opacity=".84"/>
          </g>
        </g>
      </g>
    </svg>
  `;
}

function renderCat() {
  const mainCat = state.duo ? "ragdoll" : state.cat;
  catArt.innerHTML = catSvg(mainCat);
  pet.classList.toggle("ragdoll", mainCat === "ragdoll");
  pet.classList.toggle("maine", mainCat === "maine");
  pet.setAttribute("aria-label", `可互动猫咪${cats[mainCat].name}`);
  if (partnerCatArt) partnerCatArt.innerHTML = catSvg("maine");
  if (partnerPet) {
    partnerPet.classList.toggle("maine", true);
    partnerPet.classList.toggle("ragdoll", false);
    partnerPet.classList.toggle("show", state.duo);
  }
  desktop.classList.toggle("duo-mode", state.duo);
  desktop.classList.toggle("focus-mode", state.mode === "focus");
  document.querySelectorAll(".cat-tab").forEach((button) => {
    const active = button.dataset.cat === state.cat;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  say(state.duo ? "咖喱和胡椒一起上线了。" : `${cats[state.cat].name}上线了。`);
  updateMoodLine();
  updateMeters();
}

function setPosition(x, y, instant = false) {
  const rect = pet.getBoundingClientRect();
  const minY = desktopMode ? 36 : 96;
  const maxX = Math.max(12, window.innerWidth - rect.width - 12);
  const maxY = Math.max(minY, window.innerHeight - rect.height - 8);
  state.x = Math.min(Math.max(12, x), maxX);
  state.y = Math.min(Math.max(minY, y), maxY);
  pet.style.transition = instant ? "none" : "transform 640ms cubic-bezier(.2,.8,.2,1)";
  pet.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
  if (instant) requestAnimationFrame(() => (pet.style.transition = ""));
}

function setPartnerPosition(x, y, instant = false) {
  if (!partnerPet) return;
  const rect = partnerPet.getBoundingClientRect();
  const minY = desktopMode ? 36 : 96;
  const maxX = Math.max(12, window.innerWidth - rect.width - 12);
  const maxY = Math.max(minY, window.innerHeight - rect.height - 8);
  state.partnerX = Math.min(Math.max(12, x), maxX);
  state.partnerY = Math.min(Math.max(minY, y), maxY);
  partnerPet.style.transition = instant ? "none" : "transform 640ms cubic-bezier(.2,.8,.2,1)";
  partnerPet.style.transform = `translate3d(${state.partnerX}px, ${state.partnerY}px, 0) scale(${state.partnerScale})`;
  if (instant) requestAnimationFrame(() => (partnerPet.style.transition = ""));
}

function randomScreenPoint(node = pet, margin = 24) {
  const rect = node?.getBoundingClientRect?.() || { width: 150, height: 120 };
  const minY = desktopMode ? 38 : 96;
  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(minY, window.innerHeight - rect.height - margin);
  return {
    x: clamp(margin + Math.random() * Math.max(1, maxX - margin), margin, maxX),
    y: clamp(minY + Math.random() * Math.max(1, maxY - minY), minY, maxY),
  };
}

function separatedPoint(anchor, node = partnerPet, distance = 170) {
  const rect = node?.getBoundingClientRect?.() || { width: 120, height: 96 };
  const minY = desktopMode ? 38 : 96;
  const xDir = Math.random() < 0.5 ? -1 : 1;
  const yDir = Math.random() < 0.5 ? -1 : 1;
  return {
    x: clamp(anchor.x + xDir * (distance + Math.random() * 160), 18, window.innerWidth - rect.width - 18),
    y: clamp(anchor.y + yDir * (52 + Math.random() * 180), minY, window.innerHeight - rect.height - 18),
  };
}

function clearPartnerStates() {
  [pet, partnerPet].forEach((node) =>
    node?.classList.remove(
      "chasing",
      "cuddling",
      "grooming-friend",
      "grooming",
      "licking",
      "tail-groom",
      "body-lick",
      "dream-twitch",
      "sleeping",
      "drowsy",
      "walking",
      "running",
      "happy",
      "watching",
      "puffed",
      "yawning",
      "pouncing",
      "rollover",
      "peekaboo",
      "zoomie",
      "stretching"
    )
  );
}

function setPetScale(scale, duration = 4200) {
  state.scale = clamp(scale, 0.78, 1.28);
  setPosition(state.x, state.y, true);
  if (duration) window.setTimeout(() => {
    state.scale = 1;
    setPosition(state.x, state.y, true);
  }, duration);
}

function updateMeters() {
  moodMeter.value = state.mood;
  energyMeter.value = state.energy;
  hungerMeter.value = state.hunger;
  moodValue.textContent = moodStatus();
  energyValue.textContent = energyStatus();
  hungerValue.textContent = hungerStatus();
  if (bondCurryValue) bondCurryValue.textContent = ownerBondStatus(state.bondCurry);
  if (bondPepperValue) bondPepperValue.textContent = ownerBondStatus(state.bondPepper);
  if (bondDuoValue) bondDuoValue.textContent = duoBondStatus();
  document.querySelector(".bond-duo-row")?.setAttribute("hidden", "");
  document.querySelector(".cat-data label:nth-of-type(1) i")?.style.setProperty("--value", `${state.mood}%`);
  document.querySelector(".cat-data label:nth-of-type(2) i")?.style.setProperty("--value", `${state.energy}%`);
  document.querySelector(".cat-data label:nth-of-type(3) i")?.style.setProperty("--value", `${state.hunger}%`);
  document.querySelector(".cat-data label:nth-of-type(4) i")?.style.setProperty("--value", `${state.bondCurry}%`);
  document.querySelector(".cat-data label:nth-of-type(5) i")?.style.setProperty("--value", `${state.bondPepper}%`);
  if (catDataTitle) catDataTitle.textContent = state.duo ? "双猫状态" : `${cats[state.cat].name}状态`;
  updateAura();
  updateMoodLine();
}

function updateAura() {
  const setAura = (node, mood, energy, bond) => {
    if (!node) return;
    node.classList.remove("aura-happy", "aura-calm", "aura-sleepy", "aura-angry", "aura-nervous", "aura-clingy");
    const aura = mood < 34 ? "angry" : energy < 34 ? "sleepy" : bond > 76 ? "clingy" : mood > 76 ? "happy" : state.coolingDown ? "nervous" : "calm";
    node.classList.add(`aura-${aura}`);
  };
  setAura(pet, state.mood, state.energy, state.cat === "ragdoll" || state.duo ? state.bondCurry : state.bondPepper);
  setAura(partnerPet, clamp(state.mood + 3, 0, 100), clamp(state.energy + 8, 0, 100), state.bondPepper);
}

function updateMoodLine() {
  const cat = cats[state.cat];
  const modeWord = state.mode === "focus" ? "专注陪伴" : "自由活动";
  if (state.duo) {
    moodLine.textContent = `咖喱和胡椒：${duoBondStatus()}，${modeWord}，${state.coolingDown ? "正在冷静中" : state.energy < 28 ? "一起窝着休息" : "正在互相观察"}`;
    return;
  }
  const stateWord = state.energy < 24 ? "困困" : state.energy < 46 ? "慢悠悠" : state.mood > 78 ? "很开心" : state.hunger < 26 ? "已吃饱" : state.hunger > 72 ? "有点饿" : "在巡逻";
  moodLine.textContent = `${cat.name}：${stateWord}，${modeWord}，${cat.personality}`;
}

function moodStatus() {
  if (state.mood >= 82) return state.cat === "maine" ? "😺 兴奋" : "😸 开心";
  if (state.mood >= 58) return "🙂 放松";
  if (state.mood >= 36) return "😐 想陪伴";
  return "🥺 有点低落";
}

function energyStatus() {
  if (state.energy >= 76) return "⚡ 精力满满";
  if (state.energy >= 48) return "⚡ 有精神";
  if (state.energy >= 35) return "🌙 有点犯困";
  if (state.energy >= 20) return "💤 困困";
  return "💤 想睡觉";
}

function hungerStatus() {
  if (state.hunger <= 28) return "🍗 已吃饱";
  if (state.hunger <= 56) return "🍖 不太饿";
  if (state.hunger <= 78) return "🍘 有点饿";
  return "🥫 想吃饭";
}

function ownerBondStatus(value) {
  if (value >= 86) return "💕 贴身跟随";
  if (value >= 68) return "💞 想贴贴";
  if (value >= 48) return "🤍 安心陪伴";
  if (value >= 28) return "🌱 慢慢靠近";
  return "🌫 想躲一下";
}

function duoBondStatus() {
  if (state.coolingDown) return "🌧 正在冷静中";
  if (state.bondDuo >= 86) return "💕 灵魂伴侣";
  if (state.bondDuo >= 68) return "💕 黏在一起";
  if (state.bondDuo >= 48) return "💞 亲近";
  if (state.bondDuo >= 28) return "🤍 互相试探";
  return "🌱 各玩各的";
}

function changeStats(delta) {
  state.mood = clamp(state.mood + (delta.mood || 0), 0, 100);
  state.energy = clamp(state.energy + (delta.energy || 0), 0, 100);
  state.hunger = clamp(state.hunger + (delta.hunger || 0), 0, 100);
  if (delta.bondCurry) state.bondCurry = clamp(state.bondCurry + delta.bondCurry, 0, 100);
  if (delta.bondPepper) state.bondPepper = clamp(state.bondPepper + delta.bondPepper, 0, 100);
  if (delta.bondDuo || delta.bond) state.bondDuo = clamp(state.bondDuo + (delta.bondDuo || delta.bond || 0), 0, 100);
  localStorage.setItem("catPet.bondCurry", String(Math.round(state.bondCurry)));
  localStorage.setItem("catPet.bondPepper", String(Math.round(state.bondPepper)));
  localStorage.setItem("catPet.bondDuo", String(Math.round(state.bondDuo)));
  updateMeters();
}

function naturalStateDrift(context = "idle") {
  const idleMinutes = (Date.now() - state.lastInteraction) / 60000;
  const active = pet.classList.contains("running") || pet.classList.contains("zoomie") || partnerPet?.classList.contains("running");
  const sleeping = state.resting || pet.classList.contains("sleeping");
  const night = new Date().getHours() >= 23 || new Date().getHours() < 7;
  const delta = { mood: 0, energy: 0, hunger: 0, bondCurry: 0, bondPepper: 0, bondDuo: 0 };

  if (sleeping) delta.energy += 7;
  else if (active) delta.energy -= 4;
  else delta.energy += state.mode === "focus" ? 2 : 1;

  delta.hunger += active ? 4 : sleeping ? 1 : 2;
  if (state.hunger < 28) delta.energy += 2;
  if (idleMinutes > 45) delta.mood -= 2;
  else if (idleMinutes < 5) delta.mood += 1;
  if (night) delta.energy -= 1;

  if (context === "completed-reminder") {
    delta.mood += 8;
    delta.bondCurry += 1;
    delta.bondPepper += state.duo ? 1 : 0;
  }

  if (state.duo) {
    const roll = Math.random();
    if (state.coolingDown) delta.bondDuo -= 1;
    else if (roll < 0.18) delta.bondDuo -= 2;
    else if (roll < 0.46) delta.bondDuo += 1;
    if (idleMinutes > 30) delta.bondPepper -= 1;
  } else {
    const key = state.cat === "ragdoll" ? "bondCurry" : "bondPepper";
    if (idleMinutes > 35) delta[key] -= 1;
    else if (idleMinutes < 4) delta[key] += 1;
  }

  changeStats(delta);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setPetState(name, duration = 900) {
  pet.classList.remove("walking", "running", "sleeping", "drowsy", "dragging", "happy", "annoyed", "grooming", "licking", "tail-groom", "body-lick", "dream-twitch", "puffed", "yawning", "stretching", "watching", "farting", "pouncing", "rollover", "peekaboo", "zoomie");
  if (name) pet.classList.add(name);
  if (duration) {
    window.setTimeout(() => {
      if (!state.dragging) pet.classList.remove(name);
    }, duration);
  }
}

function enterRestMode() {
  state.resting = true;
  setPetState("sleeping", 0);
  say(`${cats[state.cat].name}精力低，先睡一会儿。`, 1800);
  scheduleMotion();
}

function leaveRestMode() {
  state.resting = false;
  setPetState("happy", 700);
  sparklePop();
  say(`${cats[state.cat].name}醒来啦。`, 1800);
}

function say(text, duration = 2100) {
  window.clearTimeout(bubbleTimer);
  bubble.textContent = text;
  bubble.classList.add("show");
  keepBubbleInBounds(bubble);
  bubbleTimer = window.setTimeout(() => bubble.classList.remove("show"), duration);
}

function partnerSay(text, duration = 1900) {
  if (!state.duo || !partnerPet || !partnerBubble || !partnerPet.classList.contains("show")) return;
  window.clearTimeout(partnerBubbleTimer);
  partnerBubble.textContent = text;
  partnerBubble.classList.add("show");
  partnerBubble.dataset.speaker = "pepper";
  keepBubbleInBounds(partnerBubble);
  partnerBubbleTimer = window.setTimeout(() => partnerBubble.classList.remove("show"), duration);
}

function keepBubbleInBounds(node) {
  node.style.setProperty("--bubble-shift", "0px");
  requestAnimationFrame(() => {
    const rect = node.getBoundingClientRect();
    const margin = 8;
    let shift = 0;
    if (rect.left < margin) shift = margin - rect.left;
    if (rect.right > window.innerWidth - margin) shift = window.innerWidth - margin - rect.right;
    node.style.setProperty("--bubble-shift", `${Math.round(shift)}px`);
  });
}

function sparklePop() {
  sparkle.classList.remove("show");
  void sparkle.offsetWidth;
  sparkle.classList.add("show");
}

function partnerSparklePop() {
  if (!partnerSparkle) return;
  partnerSparkle.classList.remove("show");
  void partnerSparkle.offsetWidth;
  partnerSparkle.classList.add("show");
}

function randomWalk() {
  if (state.dragging || state.partnerDragging) return scheduleMotion();

  if (state.duo) {
    duoRandomWalk();
    return;
  }

  if (state.energy < 18 && !state.resting) {
    enterRestMode();
    return;
  }

  if (state.resting) {
    setPetState("sleeping", 0);
    changeStats({ energy: 10, hunger: 1 });
    if (state.energy >= 28) {
      leaveRestMode();
    }
    scheduleMotion();
    return;
  }

  const focusMode = state.mode === "focus";
  const activity = focusMode ? 1 : Number(activityRange.value);
  const catBias = state.cat === "maine" ? 0.2 : -0.08;
  const runChance = (0.18 + activity * 0.1 + catBias) * (focusMode ? 0.24 : 1);
  const sleepChance = focusMode ? 0.14 : state.energy < 24 ? 0.26 : 0.025;
  const roll = Math.random();

  if (roll < (focusMode ? 0.18 : 0.14)) {
    triggerGrooming(Math.random() < 0.55 ? "grooming" : "licking");
  } else if (roll < (focusMode ? 0.3 : 0.24)) {
    triggerYawn();
  } else if (!focusMode && roll < 0.5) {
    triggerPlayAction();
  } else if (focusMode && roll < 0.58) {
    const rect = pet.getBoundingClientRect();
    const edgeX = clamp(state.x + (Math.random() - 0.5) * window.innerWidth * 0.28, 18, window.innerWidth - rect.width - 18);
    const edgeY = clamp(state.y + (Math.random() - 0.5) * window.innerHeight * 0.18, desktopMode ? 38 : 96, window.innerHeight - rect.height - 18);
    setPetState(state.energy < 55 ? "drowsy" : Math.random() < 0.5 ? "watching" : "walking", 2200);
    setPosition(edgeX, edgeY);
    say("我安静陪你。", 1500);
    changeStats({ energy: -1, mood: 1 });
  } else if (state.energy >= 35 && state.energy <= 55 && roll < 0.62) {
    setPetState("drowsy", 2200);
    say(state.cat === "ragdoll" ? "咖喱有点犯困。" : "胡椒眯了眯眼。", 1500);
  } else if (roll < (focusMode ? 0.72 : 0.68)) {
    setPetState("stretching", 1500);
    say(state.cat === "ragdoll" ? "伸个懒腰。" : "小猫拉伸一下。", 1400);
    changeStats({ mood: 1 });
  } else if (roll < (focusMode ? 0.8 : 0.76)) {
    setPetState("happy", 520);
    say(state.cat === "ragdoll" ? "咖喱看了你一眼。" : "胡椒小跳一下。", 1300);
    changeStats({ mood: 2 });
  } else if (roll < (focusMode ? 0.88 : 0.82)) {
    setPetState("watching", 1600);
    say(state.cat === "ragdoll" ? "我陪着你。" : "你在做什么呀？", 1500);
  } else if (roll < sleepChance + 0.78) {
    setPetState("sleeping", 2400);
    say(state.cat === "ragdoll" ? "先眯一会儿。" : "充电中。", 1600);
    changeStats({ energy: 9, hunger: 3 });
  } else {
    const run = Math.random() < runChance;
    const rect = pet.getBoundingClientRect();
    const rangeX = run ? window.innerWidth * 0.72 : window.innerWidth * 0.42;
    const rangeY = run ? window.innerHeight * 0.5 : window.innerHeight * 0.28;
    const nextX = state.x + (Math.random() - 0.5) * rangeX;
    const nextY = state.y + (Math.random() - 0.5) * rangeY;
    setPetState(run ? "running" : "walking", run ? 820 : 1200);
    setPosition(nextX, nextY);
    changeStats({ energy: run ? -6 : -2, hunger: run ? 4 : 2 });
    if (!focusMode && Math.random() < 0.18) say(pick(cats[state.cat].messages), 1400);
    pet.classList.toggle("facing-left", rect.left > nextX);
  }

  scheduleMotion();
}

function duoRandomWalk() {
  if (state.energy < 18 && !state.resting) {
    enterRestMode();
    if (partnerPet) {
      partnerPet.classList.remove("chasing", "cuddling", "grooming-friend", "running", "walking", "happy", "watching");
      partnerPet.classList.add("sleeping");
    }
    return;
  }

  const roll = Math.random();
  const petRect = pet.getBoundingClientRect();
  const partnerRect = partnerPet?.getBoundingClientRect() || petRect;
  clearPartnerStates();

  if (state.bondDuo < 30 && roll < 0.18) {
    triggerDuoFight();
  } else if (roll < 0.66) {
    const curryPoint = randomScreenPoint(pet, 22);
    const pepperPoint = separatedPoint(curryPoint, partnerPet, 190);
    const curryAction = pick(["walk", "walk", "walk", "run", "watch", "groom", "tail", "yawn", "stretch"]);
    const pepperAction = pick(["walk", "walk", "run", "watch", "groom", "body", "pounce", "yawn"]);

    if (curryAction === "walk" || curryAction === "run") {
      pet.classList.add(curryAction === "run" || Math.random() < 0.35 ? "running" : "walking");
      pet.classList.toggle("facing-left", state.x > curryPoint.x);
      setPosition(curryPoint.x, curryPoint.y);
      playSound("step", false, "ragdoll");
    } else if (curryAction === "groom") {
      pet.classList.add(Math.random() < 0.5 ? "grooming" : "licking");
      say("咖喱慢慢洗脸。", 1500);
      playSound("purr", false, "ragdoll");
    } else if (curryAction === "tail") {
      pet.classList.add("tail-groom");
      say("咖喱整理了一下尾巴。", 1500);
    } else if (curryAction === "nap") {
      pet.classList.add(state.energy < 48 ? "sleeping" : "drowsy");
      say("咖喱在旁边眯一会儿。", 1500);
      playSound("purr", false, "ragdoll");
    } else if (curryAction === "yawn") {
      triggerYawn(pet, "ragdoll");
    } else if (curryAction === "stretch") {
      pet.classList.add("stretching");
      say("咖喱伸了个懒腰。", 1400);
    } else {
      pet.classList.add("watching");
      say("咖喱在巡视屏幕。", 1400);
    }

    if (pepperAction === "walk" || pepperAction === "run") {
      partnerPet?.classList.add(pepperAction === "run" || Math.random() < 0.5 ? "running" : "walking");
      partnerPet?.classList.toggle("facing-left", state.partnerX > pepperPoint.x);
      setPartnerPosition(pepperPoint.x, pepperPoint.y);
      playSound("step", false, "maine");
    } else if (pepperAction === "groom") {
      partnerPet?.classList.add(Math.random() < 0.5 ? "grooming" : "licking");
      partnerSay("咪，洗脸。", 1400);
      playSound("purr", false, "maine");
    } else if (pepperAction === "body") {
      partnerPet?.classList.add("body-lick");
      partnerSay("胡椒舔舔毛。", 1400);
    } else if (pepperAction === "nap") {
      partnerPet?.classList.add(Math.random() < 0.5 ? "sleeping" : "drowsy");
      partnerSay("咪……", 1200);
    } else if (pepperAction === "pounce") {
      partnerPet?.classList.add("pouncing");
      setPartnerPosition(pepperPoint.x, pepperPoint.y);
      partnerSay("咪呀！", 1200);
      playSound("jump", false, "maine");
    } else if (pepperAction === "yawn") {
      triggerYawn(partnerPet, "maine");
    } else {
      partnerPet?.classList.add("watching");
      partnerSay("胡椒在观察光标。", 1300);
    }

    changeStats({ energy: curryAction === "walk" || pepperAction === "walk" ? -2 : 2, hunger: 2, mood: 1 });
    window.setTimeout(clearPartnerStates, 2600);
  } else if (roll < 0.79) {
    pet.classList.add("chasing", "running");
    partnerPet?.classList.add("chasing", "running");
    const base = randomScreenPoint(pet, 24);
    const baseX = base.x;
    const baseY = base.y;
    setPosition(baseX, baseY);
    setPartnerPosition(clamp(baseX + 128, 18, window.innerWidth - partnerRect.width - 18), clamp(baseY + 42, desktopMode ? 38 : 96, window.innerHeight - partnerRect.height - 18));
    partnerPet?.classList.toggle("facing-left", state.partnerX > state.x);
    say("咖喱：呜喵～  胡椒：咪呀！", 2200);
    playSound("step", false, "ragdoll");
    window.setTimeout(() => playSound("jump", false, "maine"), 180);
    changeStats({ energy: -6, hunger: 4, mood: 4, bondDuo: 1 });
    window.setTimeout(() => [pet, partnerPet].forEach((node) => node?.classList.remove("chasing", "running")), 1300);
  } else if (roll < 0.91) {
    pet.classList.add("zoomie");
    partnerPet?.classList.add("pouncing");
    const base = randomScreenPoint(pet, 20);
    setPosition(base.x, base.y);
    const pepper = separatedPoint(base, partnerPet, 120);
    setPartnerPosition(pepper.x, pepper.y);
    say("咖喱突然开始巡逻。", 1600);
    partnerSay("咪呀，等等我！", 1600);
    playSound("step", false, "ragdoll");
    playSound("jump", false, "maine");
    changeStats({ energy: -7, hunger: 4, mood: 3, bondDuo: 1 });
    window.setTimeout(() => [pet, partnerPet].forEach((node) => node?.classList.remove("zoomie", "pouncing")), 1300);
  } else if (roll < 0.94) {
    pet.classList.add("cuddling");
    partnerPet?.classList.add("cuddling");
    const center = randomScreenPoint(pet, 26);
    const centerX = clamp(center.x, 18, window.innerWidth - 320);
    const centerY = clamp(center.y, desktopMode ? 38 : 96, window.innerHeight - 120);
    setPosition(centerX, centerY);
    setPartnerPosition(centerX + 120, centerY + 52);
    say("两只猫贴贴了一会儿。", 2400);
    partnerSay("咪。", 1600);
    playSound("purr", false, "ragdoll");
    recordActivity("cuddle");
    changeStats({ mood: 5, energy: 3, bondDuo: 4 });
  } else if (roll < 0.98) {
    pet.classList.add("grooming-friend");
    partnerPet?.classList.add("cuddling");
    setPartnerPosition(state.x + 126, state.y + 42);
    say("咖喱帮胡椒舔毛。", 2200);
    partnerSay("咕噜……", 1800);
    playSound("purr", false, "maine");
    recordActivity("cuddle");
    changeStats({ mood: 6, bondDuo: 4 });
  } else {
    pet.classList.add("sleeping");
    partnerPet?.classList.add("sleeping");
    setPartnerPosition(state.x + 112, state.y + 34);
    say("一起睡觉，呼噜噜。", 2200);
    playSound("purr", false, "ragdoll");
    recordActivity("cuddle");
    changeStats({ energy: 8, hunger: 2, bondDuo: 1 });
  }

  scheduleMotion();
}

function triggerDuoFight() {
  state.coolingDown = true;
  pet.classList.add("puffed");
  partnerPet?.classList.add("puffed");
  say("咖喱：喵嗷？", 1600);
  partnerSay("咪！", 1500);
  const leftX = clamp(state.x - 160, 16, window.innerWidth - pet.getBoundingClientRect().width - 16);
  const rightX = clamp(state.partnerX + 180, 16, window.innerWidth - (partnerPet?.getBoundingClientRect().width || 120) - 16);
  setPosition(leftX, state.y);
  setPartnerPosition(rightX, state.partnerY);
  changeStats({ mood: -3, bondDuo: -5 });
  window.setTimeout(() => {
    pet.classList.remove("puffed");
    partnerPet?.classList.remove("puffed");
    state.coolingDown = false;
    comfortPepper();
  }, 5200);
}

function comfortPepper() {
  if (!state.duo || !partnerPet) return;
  pet.classList.add("cuddling");
  partnerPet.classList.add("cuddling");
  setPosition(Math.max(18, state.partnerX - 118), state.partnerY - 22);
  say("咖喱靠过去蹭蹭胡椒。", 1900);
  partnerSay("咪……", 1500);
  changeStats({ mood: 4, bondDuo: 3, bondPepper: 1 });
  window.setTimeout(() => {
    pet.classList.remove("cuddling");
    partnerPet.classList.remove("cuddling");
  }, 2200);
}

function scheduleMotion() {
  window.clearTimeout(motionTimer);
  if (state.resting || state.energy < 18) {
    motionTimer = window.setTimeout(randomWalk, 1000 * 45);
    return;
  }
  const base = state.mode === "focus" ? [7800, 6200, 5000] : [3600, 2800, 2100];
  const value = Number(activityRange.value) - 1;
  motionTimer = window.setTimeout(randomWalk, (base[value] || base[1]) + Math.random() * (state.mode === "focus" ? 2600 : 1600));
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function todayKey() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function readDailyStats() {
  const fallback = {
    date: todayKey(),
    water: 0,
    stand: 0,
    eye: 0,
    mouse: 0,
    workMs: 0,
    focusMs: 0,
    activeMs: 0,
    interactions: 0,
    pets: 0,
    cuddles: 0,
  };
  try {
    const saved = JSON.parse(localStorage.getItem("catPet.dailyStats") || "null");
    if (saved?.date && saved.date !== fallback.date) {
      const history = JSON.parse(localStorage.getItem("catPet.history") || "[]");
      history.unshift(saved);
      localStorage.setItem("catPet.history", JSON.stringify(history.slice(0, 45)));
      localStorage.setItem("catPet.dailyStats", JSON.stringify(fallback));
      localStorage.removeItem("catPet.focusMilestonesShown");
      return fallback;
    }
    return saved?.date === fallback.date ? { ...fallback, ...saved } : fallback;
  } catch {
    return fallback;
  }
}

function saveDailyStats() {
  localStorage.setItem("catPet.dailyStats", JSON.stringify(state.stats));
}

function readUnlockedAccessories() {
  try {
    const saved = JSON.parse(localStorage.getItem("catPet.unlockedAccessories") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveUnlockedAccessories() {
  localStorage.setItem("catPet.unlockedAccessories", JSON.stringify(state.unlockedAccessories));
}

function hasUnlockedToday() {
  return localStorage.getItem("catPet.accessoryUnlockDate") === todayKey();
}

function markAccessoryUnlockedToday() {
  localStorage.setItem("catPet.accessoryUnlockDate", todayKey());
}

function addStat(type) {
  if (state.stats.date !== todayKey()) state.stats = readDailyStats();
  if (type in state.stats) state.stats[type] += 1;
  saveDailyStats();
  renderStats();
}

function recordActivity(type) {
  if (state.stats.date !== todayKey()) state.stats = readDailyStats();
  if (type === "mouse") state.stats.mouse += 1;
  if (type === "interaction") state.stats.interactions += 1;
  if (type === "pet") state.stats.pets += 1;
  if (type === "cuddle") state.stats.cuddles += 1;
  state.stats.activeMs += type === "tick" ? 1000 : 0;
  saveDailyStats();
  renderStats();
}

function unlockAccessoryForDailyFocus() {
  if (state.stats.focusMs < 60 * 60 * 1000 || hasUnlockedToday()) return;
  const next = accessoryCatalog.find((item) => !state.unlockedAccessories.includes(item.id));
  if (!next) {
    markAccessoryUnlockedToday();
    renderAccessory();
    return;
  }
  state.unlockedAccessories.push(next.id);
  saveUnlockedAccessories();
  markAccessoryUnlockedToday();
  if (!state.activeAccessory) setActiveAccessory(next.id, false);
  say(`今日番茄钟专注满 1 小时，解锁${next.name}。`, 3000);
  sparklePop();
  renderAccessory();
}

function setActiveAccessory(accessoryId, announce = true) {
  if (accessoryId && !state.unlockedAccessories.includes(accessoryId)) {
    if (announce) say("这个配饰还没有解锁。", 1600);
    return;
  }
  state.activeAccessory = accessoryId || "";
  localStorage.setItem("catPet.activeAccessory", state.activeAccessory);
  renderAccessory();
  if (announce) say(state.activeAccessory ? `已戴上${accessories[state.activeAccessory].name}。` : "配饰已取下。", 1500);
}

function renderAccessory() {
  if (!accessoryLayer) return;
  if (state.activeAccessory && !state.unlockedAccessories.includes(state.activeAccessory)) {
    state.activeAccessory = "";
    localStorage.setItem("catPet.activeAccessory", "");
  }
  const item = accessories[state.activeAccessory];
  accessoryLayer.innerHTML = item ? accessoryMarkup(item.id) : "";
  accessoryLayer.className = `accessory-layer${item ? " show" : ""}${item ? ` accessory-${item.id} accessory-slot-${item.slot}` : ""}`;
  accessoryLayer.classList.toggle("show", Boolean(item));
  if (accessoryStatus) {
    const unlockedCount = state.unlockedAccessories.length;
    const focusDone = state.stats.focusMs >= 60 * 60 * 1000;
    const todayText = hasUnlockedToday() ? "今日已解锁" : focusDone ? "可解锁下一个" : "今日专注满 1 小时解锁下一个";
    accessoryStatus.textContent = `${todayText}。已解锁 ${unlockedCount}/10，跨天保留。`;
  }
  renderAccessoryList();
}

function accessoryMarkup(id) {
  const markup = {
    crown: '<span class="wear-crown"><i></i><i></i><i></i></span>',
    bowCollar: '<span class="wear-top-hat"><i></i><b></b></span>',
    bellCollar: '<span class="wear-bell-clip"><i></i><b></b></span>',
    beret: '<span class="wear-beret"><i></i></span>',
    blueScarf: '<span class="wear-blue-headband"><i></i><b></b></span>',
    roundGlasses: '<span class="wear-moon-aura"><i></i><i></i><b></b></span>',
    redScarf: '<span class="wear-red-cap"><i></i><b></b></span>',
    sunflowerClip: '<span class="wear-sunflower"><i></i><b></b></span>',
    backpack: '<span class="wear-cat-ear-band"><i></i><b></b></span>',
    starHeadband: '<span class="wear-stars"><i></i><i></i></span>',
  };
  return markup[id] || "";
}

function renderAccessoryList() {
  if (!accessoryList) return;
  accessoryList.innerHTML = "";
  accessoryCatalog.forEach((item) => {
    const unlocked = state.unlockedAccessories.includes(item.id);
    const active = state.activeAccessory === item.id;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `accessory-card${unlocked ? " unlocked" : " locked"}${active ? " active" : ""}`;
    button.disabled = !unlocked;
    button.innerHTML = `
      <span class="accessory-order">${item.order}</span>
      <span class="accessory-icon">${item.icon}</span>
      <strong>${item.name}</strong>
      <small>${unlocked ? (active ? "正在佩戴" : item.desc) : "待解锁"}</small>
    `;
    button.addEventListener("click", () => setActiveAccessory(item.id));
    accessoryList.append(button);
  });
}

function renderPomodoro() {
  if (!pomodoroTime) return;
  const minutes = Math.floor(state.pomodoroRemaining / 60);
  const seconds = state.pomodoroRemaining % 60;
  pomodoroTime.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  if (pomodoroMinutes) pomodoroMinutes.value = String(state.pomodoroMinutes);
  if (pomodoroStatus) {
    pomodoroStatus.textContent = state.pomodoroRunning
      ? "番茄钟进行中，咖喱和胡椒会安静陪你。"
      : `今日专注 ${formatDuration(state.stats.focusMs)}。满 1 小时解锁下一个配饰。`;
  }
}

function setPomodoroMinutes(value) {
  const next = clamp(Math.round(Number(value) || 25), 5, 120);
  state.pomodoroMinutes = next;
  localStorage.setItem("catPet.pomodoroMinutes", String(next));
  if (!state.pomodoroRunning) state.pomodoroRemaining = next * 60;
  renderPomodoro();
}

function startPomodoro() {
  if (state.pomodoroRunning) return;
  if (state.pomodoroRemaining <= 0) state.pomodoroRemaining = state.pomodoroMinutes * 60;
  state.pomodoroRunning = true;
  state.mode = "focus";
  localStorage.setItem("catPet.mode", state.mode);
  desktop.classList.toggle("focus-mode", true);
  say("番茄钟开始，我陪你专注。", 1800);
  renderPomodoro();
  window.clearInterval(pomodoroTimer);
  pomodoroTimer = window.setInterval(() => {
    state.pomodoroRemaining -= 1;
    if (state.pomodoroRemaining <= 0) completePomodoro();
    else renderPomodoro();
  }, 1000);
}

function pausePomodoro() {
  state.pomodoroRunning = false;
  window.clearInterval(pomodoroTimer);
  say("番茄钟暂停。", 1400);
  renderPomodoro();
}

function resetPomodoro() {
  state.pomodoroRunning = false;
  window.clearInterval(pomodoroTimer);
  state.pomodoroRemaining = state.pomodoroMinutes * 60;
  say("番茄钟已重置。", 1400);
  renderPomodoro();
}

function completePomodoro() {
  window.clearInterval(pomodoroTimer);
  state.pomodoroRunning = false;
  const gainedMs = state.pomodoroMinutes * 60 * 1000;
  state.stats.focusMs += gainedMs;
  saveDailyStats();
  state.pomodoroRemaining = state.pomodoroMinutes * 60;
  triggerReminder("eye", false);
  playSound("violin");
  say("一个番茄钟完成啦。", 2200);
  showEncouragementPhrase();
  checkFocusMilestones();
  unlockAccessoryForDailyFocus();
  renderStats();
  renderPomodoro();
}

function formatDuration(ms) {
  const minutes = Math.max(0, Math.round(ms / 60000));
  if (minutes < 60) return `${minutes}分`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}时${rest}分` : `${hours}时`;
}

function renderStats() {
  document.querySelector("#waterCount").textContent = state.stats.water;
  document.querySelector("#standCount").textContent = state.stats.stand;
  document.querySelector("#eyeCount").textContent = state.stats.eye;
  document.querySelector("#mouseCount").textContent = state.stats.mouse;
  document.querySelector("#focusTime").textContent = formatDuration(state.stats.focusMs);
  document.querySelector("#interactionCount").textContent = state.stats.interactions;
  document.querySelector("#petCount").textContent = state.stats.pets;
  document.querySelector("#cuddleCount").textContent = state.stats.cuddles;
  renderAccessory();
  renderPomodoro();
}

function readTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem("catPet.todos") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem("catPet.todos", JSON.stringify(state.todos));
}

function renderTodos() {
  todoList.innerHTML = "";
  if (!state.todos.length) {
    const empty = document.createElement("div");
    empty.className = "todo-item";
    empty.innerHTML = "<span></span><span>今天还没有待办。</span><span></span><span></span>";
    todoList.append(empty);
    return;
  }
  state.todos.forEach((todo) => {
    const row = document.createElement("div");
    row.className = `todo-item${todo.done ? " done" : ""}`;
    row.innerHTML = `
      <input type="checkbox" ${todo.done ? "checked" : ""} aria-label="完成待办" />
      <span title="${escapeHtml(todo.text)}">${escapeHtml(todo.text)}</span>
      <button type="button" title="编辑" aria-label="编辑待办">✎</button>
      <button type="button" title="删除" aria-label="删除待办">×</button>
    `;
    const [check, edit, remove] = [row.querySelector("input"), row.querySelectorAll("button")[0], row.querySelectorAll("button")[1]];
    check.addEventListener("change", () => {
      todo.done = check.checked;
      saveTodos();
      renderTodos();
    });
    edit.addEventListener("click", () => {
      const next = window.prompt("修改待办", todo.text);
      if (next && next.trim()) {
        todo.text = next.trim().slice(0, 48);
        saveTodos();
        renderTodos();
      }
    });
    remove.addEventListener("click", () => {
      state.todos = state.todos.filter((item) => item.id !== todo.id);
      saveTodos();
      renderTodos();
    });
    todoList.append(row);
  });
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function togglePanel(panel) {
  if (!panel) return;
  const willOpen = !panel.classList.contains("show");
  [statsPanel, todoPanel, catDataPanel, featurePanel, accessoryPanel, pomodoroPanel].forEach((item) => {
    if (!item) return;
    if (item !== panel) item.classList.remove("show");
  });
  panel.classList.toggle("show");
  if (willOpen) positionPanelNearPet(panel);
}

function positionPanelNearPet(panel) {
  const rect = pet.getBoundingClientRect();
  const width = panel.offsetWidth || 220;
  const height = panel.offsetHeight || 220;
  const spaceRight = window.innerWidth - rect.right;
  const left = spaceRight > width + 24 ? rect.right + 12 : rect.left - width - 12;
  const top = rect.top + rect.height * 0.12;
  panel.style.left = `${clamp(left, 8, window.innerWidth - width - 8)}px`;
  panel.style.top = `${clamp(top, 8, window.innerHeight - height - 8)}px`;
  panel.style.bottom = "auto";
}

function setupDraggablePanels() {
  [statsPanel, todoPanel, catDataPanel, featurePanel, accessoryPanel, pomodoroPanel].forEach((panel) => {
    if (!panel) return;
    const handle = panel.querySelector("h2") || panel;
    let draggingPanel = false;
    let startX = 0;
    let startY = 0;
    let panelX = 0;
    let panelY = 0;
    handle.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button, input, textarea, select")) return;
      draggingPanel = true;
      startX = event.clientX;
      startY = event.clientY;
      const rect = panel.getBoundingClientRect();
      panelX = rect.left;
      panelY = rect.top;
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener("pointermove", (event) => {
      if (!draggingPanel) return;
      const width = panel.offsetWidth || 220;
      const height = panel.offsetHeight || 220;
      panel.style.left = `${clamp(panelX + event.clientX - startX, 8, window.innerWidth - width - 8)}px`;
      panel.style.top = `${clamp(panelY + event.clientY - startY, 8, window.innerHeight - height - 8)}px`;
      panel.style.bottom = "auto";
    });
    handle.addEventListener("pointerup", (event) => {
      if (!draggingPanel) return;
      draggingPanel = false;
      handle.releasePointerCapture(event.pointerId);
    });
  });
}

function expandToolbar() {
  if (!desktopActions) return;
  desktopActions.classList.remove("collapsed");
  resetToolbarAutoCollapse();
}

function resetToolbarAutoCollapse() {
  window.clearTimeout(toolbarTimer);
}

function closePanels() {
  [statsPanel, todoPanel, catDataPanel, featurePanel, accessoryPanel, pomodoroPanel].forEach((panel) => panel?.classList.remove("show"));
}

function setupDrag() {
  let offsetX = 0;
  let offsetY = 0;
  let moved = false;
  let lastScreenX = 0;
  let lastScreenY = 0;
  let dragDistance = 0;

  pet.addEventListener("pointerdown", (event) => {
    unlockAudio();
    recordActivity("interaction");
    state.dragging = true;
    moved = false;
    dragDistance = 0;
    lastScreenX = event.screenX;
    lastScreenY = event.screenY;
    state.lastInteraction = Date.now();
    const rect = pet.getBoundingClientRect();
    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;
    pet.setPointerCapture(event.pointerId);
    setPetState("dragging", 0);
  });

  pet.addEventListener("pointermove", (event) => {
    if (!state.dragging) return;
    const dx = event.screenX - lastScreenX;
    const dy = event.screenY - lastScreenY;
    dragDistance += Math.hypot(dx, dy);
    if (dragDistance < 8) return;
    if (!moved) {
      playSound("drag");
      say(state.cat === "ragdoll" ? "轻一点。" : "要去哪里？", 1200);
    }
    moved = true;
    setPosition(event.clientX - offsetX, event.clientY - offsetY, true);
    if (Math.random() < 0.04) playSound("drag");
  });

  pet.addEventListener("pointerup", (event) => {
    if (!state.dragging) return;
    state.dragging = false;
    pet.releasePointerCapture(event.pointerId);
    pet.classList.remove("dragging");
    if (moved) {
      setPetState("annoyed", 720);
      say(state.cat === "ragdoll" ? "放下啦。" : "我记住这个位置了。");
      changeStats({ mood: -4, energy: -4, hunger: 2 });
      playSound("drop");
    } else {
      handleClick();
    }
    scheduleMotion();
  });
}

function setupPartnerInteractions() {
  if (!partnerPet) return;
  let moved = false;
  let lastScreenX = 0;
  let lastScreenY = 0;
  let dragDistance = 0;

  partnerPet.addEventListener("pointerdown", (event) => {
    if (!state.duo) return;
    unlockAudio();
    recordActivity("interaction");
    state.partnerDragging = true;
    moved = false;
    dragDistance = 0;
    lastScreenX = event.screenX;
    lastScreenY = event.screenY;
    state.lastInteraction = Date.now();
    partnerPet.setPointerCapture(event.pointerId);
    partnerPet.classList.add("dragging");
  });

  partnerPet.addEventListener("pointermove", (event) => {
    if (!state.partnerDragging) return;
    const dx = event.screenX - lastScreenX;
    const dy = event.screenY - lastScreenY;
    dragDistance += Math.hypot(dx, dy);
    if (dragDistance < 8) return;
    if (!moved) {
      playSound("drag", false, "maine");
      partnerSay("咪～～", 1200);
    }
    moved = true;
    setPartnerPosition(state.partnerX + dx, state.partnerY + dy, true);
    lastScreenX = event.screenX;
    lastScreenY = event.screenY;
  });

  partnerPet.addEventListener("pointerup", (event) => {
    if (!state.partnerDragging) return;
    state.partnerDragging = false;
    partnerPet.releasePointerCapture(event.pointerId);
    partnerPet.classList.remove("dragging");
    if (moved) {
      if (registerClickBurst("pepper")) {
        if (Math.random() < 0.28) triggerPartnerFart();
        else triggerPartnerPuffed();
        scheduleMotion();
        return;
      }
      if (Math.random() < 0.01) {
        triggerPartnerFart();
        scheduleMotion();
        return;
      }
      partnerPet.classList.add("happy");
      partnerSay("咪呀！", 1200);
      playSound("drop", false, "maine");
      changeStats({ mood: 2, energy: -2, bondPepper: 1 });
      window.setTimeout(() => partnerPet.classList.remove("happy"), 700);
    } else {
      if (registerClickBurst("pepper")) {
        if (Math.random() < 0.12) triggerPartnerFart();
        else triggerPartnerPuffed();
        scheduleMotion();
        return;
      }
      if (Math.random() < 0.01) {
        triggerPartnerFart();
        scheduleMotion();
        return;
      }
      if (partnerPet.classList.contains("sleeping")) {
        partnerPet.classList.add("puffed");
        partnerSay("咪！", 1300);
        playSound("puff", false, "maine");
        changeStats({ mood: -3, energy: -1 });
        window.setTimeout(() => partnerPet.classList.remove("puffed"), 1500);
        window.setTimeout(comfortPepper, 1700);
        scheduleMotion();
        return;
      }
      partnerPet.classList.add("happy");
      partnerSparklePop();
      partnerSay("咪呀～", 1300);
      playSound("meow", false, "maine");
      changeStats({ mood: 4, energy: -2, bondPepper: 1 });
      window.setTimeout(() => partnerPet.classList.remove("happy"), 700);
    }
    scheduleMotion();
  });
}

function handleClick() {
  state.lastInteraction = Date.now();
  recordActivity("interaction");
  if (pet.classList.contains("sleeping")) {
    wakeStartled();
    return;
  }
  if (Math.random() < 0.01) {
    triggerFartEasterEgg();
    return;
  }
  if (registerClickBurst()) {
    if (Math.random() < 0.09) triggerFartEasterEgg();
    else triggerPuffedEscape();
    return;
  }
  setPetState("happy", 520);
  sparklePop();
  say(state.cat === "ragdoll" ? "蓝眼睛眨一下。" : "耳朵动一下。");
  changeStats({ mood: 4, energy: -2, bondCurry: state.cat === "ragdoll" ? 1 : 0, bondPepper: state.cat === "maine" ? 1 : 0 });
  playSound("meow");
}

function registerClickBurst(target = "main") {
  const now = Date.now();
  const list = target === "pepper" ? partnerClickBurst : clickBurst;
  const next = list.filter((time) => now - time < 2000);
  next.push(now);
  if (target === "pepper") partnerClickBurst = next;
  else clickBurst = next;
  return next.length >= 4;
}

function wakeStartled() {
  state.resting = false;
  setPetState("puffed", 1600);
  say(state.cat === "ragdoll" ? "喵嗷？吓我一跳。" : "咪！", 1600);
  sparklePop();
  changeStats({ mood: -5, energy: -2 });
  playSound("puff");
}

function triggerPuffedEscape() {
  clickBurst = [];
  setPetState("puffed", 2000);
  say(state.cat === "ragdoll" ? "咖喱炸毛了。" : "胡椒躲一下。", 1700);
  const rect = pet.getBoundingClientRect();
  const cornerX = Math.random() < 0.5 ? 18 : window.innerWidth - rect.width - 18;
  const cornerY = window.innerHeight - rect.height - 18;
  setPosition(cornerX, cornerY);
  changeStats({ mood: -4, energy: -3 });
  playSound("puff");
  window.setTimeout(() => setPetState("watching", 1000), 3400);
}

function triggerFartEasterEgg() {
  clickBurst = [];
  pet.classList.add("farting");
  say(state.cat === "ragdoll" ? "……嗯喵。" : "咪？不是我。", 1700);
  if (state.duo) {
    partnerPet?.classList.add("puffed");
    partnerSay("咪？！", 1400);
    setPartnerPosition(state.partnerX + 120, state.partnerY - 10);
    window.setTimeout(() => partnerPet?.classList.remove("puffed"), 1300);
  }
  playSound("fart");
  changeStats({ mood: -2, energy: -1 });
  window.setTimeout(() => pet.classList.remove("farting"), 1200);
}

function triggerPartnerPuffed() {
  partnerClickBurst = [];
  if (!partnerPet) return;
  partnerPet.classList.add("puffed");
  partnerSay("咪！胡椒炸毛了。", 1600);
  playSound("puff", false, "maine");
  changeStats({ mood: -4, energy: -2, bondPepper: -1 });
  window.setTimeout(() => partnerPet.classList.remove("puffed"), 1800);
  window.setTimeout(comfortPepper, 1900);
}

function triggerPartnerFart() {
  partnerClickBurst = [];
  if (!partnerPet) return;
  partnerPet.classList.add("farting");
  partnerSay("咪？不是我！", 1600);
  say("咖喱：……", 1400);
  playSound("fart", false, "maine");
  changeStats({ mood: -1, energy: -1 });
  window.setTimeout(() => partnerPet.classList.remove("farting"), 1200);
}

function triggerYawn(target = pet, catKey = state.cat) {
  target.classList.add("yawning");
  window.setTimeout(() => target.classList.remove("yawning"), 1450);
  if (target === pet) say(cats[catKey].name + "打了个哈欠。", 1500);
  else partnerSay("哈欠……", 1300);
  playSound("yawn", false, catKey);
}

function triggerPlayAction() {
  const action = pick(["pouncing", "rollover", "peekaboo", "zoomie", "big", "small", "tail-groom", "body-lick"]);
  const rect = pet.getBoundingClientRect();
  if (action === "big") {
    setPetScale(1.18, 3600);
    setPetState("happy", 900);
    say(state.cat === "ragdoll" ? "咖喱凑近看你。" : "胡椒突然贴近屏幕。", 1600);
    changeStats({ mood: 2, energy: -2, bondCurry: state.cat === "ragdoll" ? 1 : 0, bondPepper: state.cat === "maine" ? 1 : 0 });
    return;
  }
  if (action === "small") {
    setPetScale(0.84, 3400);
    setPetState("peekaboo", 1200);
    say(state.cat === "ragdoll" ? "咖喱悄悄缩到一边。" : "胡椒藏起来一点点。", 1600);
    changeStats({ mood: 1, energy: 1 });
    return;
  }
  setPetState(action, action === "zoomie" ? 980 : 1450);
  const nextX = action === "zoomie" ? Math.random() * (window.innerWidth - rect.width - 24) + 12 : state.x + (Math.random() - 0.5) * window.innerWidth * 0.58;
  const nextY = action === "zoomie" ? Math.random() * (window.innerHeight - rect.height - 64) + 40 : state.y + (Math.random() - 0.5) * window.innerHeight * 0.34;
  setPosition(nextX, nextY);
  const words = {
    pouncing: state.cat === "ragdoll" ? "咖喱扑了一下空气。" : "胡椒发现了不存在的小虫。",
    rollover: state.cat === "ragdoll" ? "咖喱翻身露出白肚皮。" : "胡椒滚了一圈。",
    peekaboo: state.cat === "ragdoll" ? "咖喱从角落探头。" : "胡椒偷偷观察你。",
    zoomie: state.cat === "ragdoll" ? "咖喱开始大步巡逻。" : "胡椒突然开跑！",
    "tail-groom": state.cat === "ragdoll" ? "咖喱整理了一下尾巴。" : "胡椒抱着尾巴舔毛。",
    "body-lick": state.cat === "ragdoll" ? "咖喱低头舔了舔毛。" : "胡椒认真洗澡中。",
  };
  say(words[action], 1700);
  if (action === "pouncing") playSound("jump");
  else if (action === "zoomie") playSound("step");
  else if (action === "rollover") playSound("drop");
  else if (action === "tail-groom" || action === "body-lick") playSound("purr");
  changeStats({ mood: action === "zoomie" ? 4 : 2, energy: action === "zoomie" ? -8 : -3, hunger: action === "zoomie" ? 4 : 1 });
}

function feedCat() {
  state.lastInteraction = Date.now();
  const rect = pet.getBoundingClientRect();
  const fx = desktopMode ? clamp(64, 44, window.innerWidth - 44) : clamp(state.x + rect.width * 0.55 + 60, 50, window.innerWidth - 50);
  const fy = desktopMode
    ? clamp(state.y + rect.height * 0.7, 92, window.innerHeight - 74)
    : clamp(state.y + rect.height * 0.72, 110, window.innerHeight - 50);
  food.style.left = `${fx}px`;
  food.style.top = `${fy}px`;
  food.classList.add("show");
  say(state.duo ? "咖喱闻到了罐头。" : state.cat === "maine" ? "我马上来。" : "闻一下。", 1300);
  if (state.duo) partnerSay("咪？", 1200);
  setPetState("walking", 900);
  setPosition(fx - rect.width * 0.55, fy - rect.height * 0.72);
  if (state.duo) setPartnerPosition(fx - rect.width * 0.08, fy - rect.height * 0.46);

  window.setTimeout(() => {
    food.classList.remove("show");
    setPetState("happy", 680);
    if (state.duo) {
      partnerPet?.classList.add("happy");
      window.setTimeout(() => partnerPet?.classList.remove("happy"), 700);
      partnerSparklePop();
    }
    sparklePop();
    say(state.duo ? "一起吃饱了。" : state.cat === "ragdoll" ? "吃饱了。" : "还可以再来一点。");
    changeStats({ mood: 12, hunger: -35, energy: 10, bondCurry: state.duo || state.cat === "ragdoll" ? 1 : 0, bondPepper: state.duo || state.cat === "maine" ? 1 : 0, bondDuo: state.duo ? 2 : 0 });
    playSound("eat");
  }, 950);
}

function showWaterProp() {
  const rect = pet.getBoundingClientRect();
  const wx = clamp(state.x + rect.width * 0.78, 34, window.innerWidth - 34);
  const wy = clamp(state.y + rect.height * 0.62, 58, window.innerHeight - 36);
  waterProp.style.left = `${wx}px`;
  waterProp.style.top = `${wy}px`;
  waterProp.classList.add("show");
}

function hideWaterProp() {
  waterProp.classList.remove("show");
}

function petHead() {
  state.lastInteraction = Date.now();
  recordActivity("pet");
  pet.classList.add("petted");
  window.setTimeout(() => pet.classList.remove("petted"), 950);
  setPetState("happy", 800);
  sparklePop();
  say(state.cat === "ragdoll" ? pick(["嗯～", "好舒服。", "呼噜呼噜。"]) : pick(["咪呀～", "再摸一下！", "粉爪爪放松了。"]));
  changeStats({ mood: 10, energy: -2, bondCurry: state.duo || state.cat === "ragdoll" ? 2 : 0, bondPepper: !state.duo && state.cat === "maine" ? 2 : 0 });
  playSound("purr");
}

function petPartnerHead() {
  if (!state.duo || !partnerPet) return;
  state.lastInteraction = Date.now();
  recordActivity("pet");
  partnerPet.classList.add("petted");
  window.setTimeout(() => partnerPet.classList.remove("petted"), 950);
  partnerPet.classList.add("happy");
  window.setTimeout(() => partnerPet.classList.remove("happy"), 760);
  partnerSparklePop();
  partnerSay(pick(["咪呀～", "再摸一下！", "咪～～"]), 1300);
  changeStats({ mood: 8, energy: -1, bondPepper: 2, bondDuo: 1 });
  playSound("purr", false, "maine");
}

function setupHeadPetting() {
  pet.addEventListener("pointermove", (event) => {
    if (state.dragging) return;
    const rect = pet.getBoundingClientRect();
    const localY = event.clientY - rect.top;
    const localX = event.clientX - rect.left;
    const inHeadZone = localY > rect.height * 0.06 && localY < rect.height * 0.54 && localX > rect.width * 0.22 && localX < rect.width * 0.78;
    if (!inHeadZone) {
      headPet.travel = 0;
      headPet.lastX = localX;
      return;
    }
    const now = Date.now();
    headPet.travel += Math.abs(localX - headPet.lastX);
    headPet.lastX = localX;
    if (headPet.travel > 58 && now - headPet.lastAt > 1300) {
      headPet.lastAt = now;
      headPet.travel = 0;
      petHead();
    }
  });

  partnerPet?.addEventListener("pointermove", (event) => {
    if (!state.duo || state.partnerDragging) return;
    const rect = partnerPet.getBoundingClientRect();
    const localY = event.clientY - rect.top;
    const localX = event.clientX - rect.left;
    const inHeadZone = localY > rect.height * 0.06 && localY < rect.height * 0.58 && localX > rect.width * 0.18 && localX < rect.width * 0.82;
    if (!inHeadZone) {
      partnerHeadPet.travel = 0;
      partnerHeadPet.lastX = localX;
      return;
    }
    const now = Date.now();
    partnerHeadPet.travel += Math.abs(localX - partnerHeadPet.lastX);
    partnerHeadPet.lastX = localX;
    if (partnerHeadPet.travel > 44 && now - partnerHeadPet.lastAt > 1200) {
      partnerHeadPet.lastAt = now;
      partnerHeadPet.travel = 0;
      petPartnerHead();
    }
  });
}

function triggerReminder(type, manual = false, options = {}) {
  const chimeHour = Number.isInteger(options.hour) ? options.hour : new Date().getHours();
  const copy = {
    water: ["喝口水吧。", "完成"],
    stand: ["站起来伸一下腰。", "好了"],
    eye: ["看远处休息一下眼睛。", "完成"],
    time: [`现在是 ${chimeHour} 点整。`, "知道了"],
  }[type];
  if (!copy) return;

  setPetState(state.cat === "maine" && !state.duo ? "running" : "walking", 1000);
  setPosition(window.innerWidth - pet.getBoundingClientRect().width - 80, window.innerHeight * 0.42);
  if (state.duo) setPartnerPosition(window.innerWidth - 156, window.innerHeight * 0.48);
  say(copy[0], 3600);
  if (type === "water") showWaterProp();
  if (type === "time") playSound("bell");
  else if (manual) playSound("meow");
  if (type === "time") showTimeCard(copy[0]);
  showToast(copy[0], copy[1], () => {
    if (type === "water" || type === "stand" || type === "eye") addStat(type);
    if (type === "water") hideWaterProp();
    setPetState("happy", 680);
    sparklePop();
    changeStats({ mood: 8, energy: type === "stand" ? 2 : 0, bondCurry: 1, bondPepper: state.duo ? 1 : 0 });
    naturalStateDrift("completed-reminder");
    say("做得好。");
  }, { persist: type === "water" || type === "stand" || type === "eye", type });
}

function showTimeCard(text) {
  window.clearTimeout(timeCardTimer);
  timeCard.textContent = text;
  timeCard.classList.add("show");
  timeCardTimer = window.setTimeout(() => timeCard.classList.remove("show"), 3600);
}

function showToast(text, action, onAction, options = {}) {
  if (options.persist && options.type) {
    const existing = toastStack.querySelector(`[data-toast-type="${options.type}"]`);
    if (existing) {
      positionToastNearPet(existing);
      return;
    }
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  if (options.type) toast.dataset.toastType = options.type;
  toast.innerHTML = `<span>${text}</span><button type="button">${action}</button>`;
  toast.querySelector("button").addEventListener("click", () => {
    onAction();
    toast.remove();
  });
  toastStack.append(toast);
  positionToastNearPet(toast);
  if (!options.persist) window.setTimeout(() => toast.remove(), 8600);
}

function positionToastNearPet(toast) {
  if (!toast || !toastStack) return;
  toast.style.width = `${Math.min(320, window.innerWidth - 24)}px`;
  toast.style.left = "0px";
  toast.style.top = "0px";
  requestAnimationFrame(() => {
    const catRect = pet.getBoundingClientRect();
    const toastRect = toast.getBoundingClientRect();
    const margin = 12;
    const gap = 12;
    const placements = [
      { x: catRect.right + gap, y: catRect.top + catRect.height * 0.15 },
      { x: catRect.left - toastRect.width - gap, y: catRect.top + catRect.height * 0.15 },
      { x: catRect.left + catRect.width * 0.5 - toastRect.width * 0.5, y: catRect.top - toastRect.height - gap },
      { x: catRect.left + catRect.width * 0.5 - toastRect.width * 0.5, y: catRect.bottom + gap },
    ];
    const best = placements.find((pos) =>
      pos.x >= margin &&
      pos.y >= margin &&
      pos.x + toastRect.width <= window.innerWidth - margin &&
      pos.y + toastRect.height <= window.innerHeight - margin
    ) || placements[0];
    const left = clamp(best.x, margin, Math.max(margin, window.innerWidth - toastRect.width - margin));
    const top = clamp(best.y, margin, Math.max(margin, window.innerHeight - toastRect.height - margin));
    toast.style.left = `${Math.round(left)}px`;
    toast.style.top = `${Math.round(top)}px`;
  });
}

function setupReminders() {
  state.reminderTimers.forEach(window.clearInterval);
  window.clearTimeout(eyeTimer);
  state.reminderTimers = [];
  const add = (id, type, ms) => {
    const input = document.querySelector(id);
    if (input.checked) state.reminderTimers.push(window.setInterval(() => triggerReminder(type), ms));
    input.addEventListener("change", setupReminders, { once: true });
  };
  add("#waterReminder", "water", 1000 * 60 * 30);
  add("#standReminder", "stand", 1000 * 60 * 60);
  scheduleEyeCare();
}

function scheduleEyeCare() {
  const input = document.querySelector("#eyeReminder");
  if (!input.checked) return;
  const delay = (18 + Math.random() * 24) * 60 * 1000;
  eyeTimer = window.setTimeout(() => {
    triggerReminder("eye");
    scheduleEyeCare();
  }, delay);
}

function setupHourlyChime() {
  const scheduleNext = () => {
    window.clearTimeout(hourlyTimer);
    const now = new Date();
    const next = new Date(now);
    next.setHours(now.getHours() + 1, 0, 0, 0);
    hourlyTimer = window.setTimeout(() => {
      triggerReminder("time", false);
      scheduleNext();
    }, Math.max(250, next.getTime() - now.getTime() + 50));
  };
  scheduleNext();
}

function setupHunger() {
  hungerTimer = window.setInterval(() => {
    if (state.stats.date !== todayKey()) state.stats = readDailyStats();
    const idleMinutes = (Date.now() - state.lastInteraction) / 60000;
    naturalStateDrift("tick");
    state.stats.activeMs += 45 * 1000;
    saveDailyStats();
    renderStats();
    if (state.energy >= 30 && state.resting) leaveRestMode();
    if (state.energy < 18 && !state.resting && idleMinutes > 2) enterRestMode();
    if (state.hunger > 80 && Date.now() - state.lastInteraction > 9000 && Math.random() < 0.05) {
      say(state.cat === "ragdoll" ? "咖喱安静地看着你。" : "胡椒伸了个懒腰。", 1600);
    }
  }, 1000 * 45);
  catDataTimer = window.setInterval(() => {
    naturalStateDrift("long");
    if (state.duo && !state.coolingDown && Math.random() < 0.16) {
      if (Math.random() < 0.45) triggerDuoFight();
      else {
        partnerSay("我想自己玩一下。", 1600);
        say("咖喱：那我在旁边。", 1600);
        setPartnerPosition(clamp(state.partnerX + 180, 18, window.innerWidth - 120), state.partnerY);
        changeStats({ mood: -1, bondDuo: -3 });
      }
    }
  }, 1000 * 60 * 10);

  window.setInterval(() => {
    if (state.duo && state.bondDuo < 55 && !state.coolingDown) changeStats({ bondDuo: Math.random() < 0.6 ? 1 : 0 });
  }, 1000 * 60 * 5);
}

function setupControls() {
  const manual = (fn) => (...args) => {
    unlockAudio();
    return fn(...args);
  };
  document.querySelector("#switchCat").addEventListener("click", () => {
    unlockAudio();
    setCurrentCat(state.cat === "ragdoll" ? "maine" : "ragdoll");
  });
  document.querySelector("#feedCat").addEventListener("click", manual(feedCat));
  document.querySelector("#duoCat")?.addEventListener("click", manual(toggleDuoMode));
  document.querySelector("#accessoryCat")?.addEventListener("click", manual(() => togglePanel(accessoryPanel)));
  document.querySelector("#pomodoroCat")?.addEventListener("click", manual(() => togglePanel(pomodoroPanel)));
  toggleSoundButton.addEventListener("click", () => {
    unlockAudio();
    state.muted = !state.muted;
    localStorage.setItem("catPet.muted", String(state.muted));
    toggleSoundButton.classList.toggle("muted", state.muted);
    say(state.muted ? "已静音。" : "声音回来啦。");
  });

  document.querySelectorAll(".cat-tab").forEach((button) => {
    button.addEventListener("click", manual(() => setCurrentCat(button.dataset.cat)));
  });

  document.querySelectorAll("[data-close-panel]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.currentTarget.closest(".desktop-popover")?.classList.remove("show");
    });
  });

  document.querySelectorAll(".desktop-actions [data-action]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const action = button.dataset.action;
      if (action === "tools") {
        desktopActions.classList.toggle("collapsed");
        if (!desktopActions.classList.contains("collapsed")) togglePanel(featurePanel);
        resetToolbarAutoCollapse();
        return;
      }
      unlockAudio();
      if (action === "curry") setCurrentCat("ragdoll");
      if (action === "pepper") setCurrentCat("maine");
      if (action === "feed") feedCat();
      if (action === "accessory") togglePanel(accessoryPanel);
      if (action === "pomodoro") togglePanel(pomodoroPanel);
      if (action === "mode") toggleMode();
      if (action === "time") triggerReminder("time", true);
      if (action === "stats") togglePanel(statsPanel);
      if (action === "todo") togglePanel(todoPanel);
      if (action === "data") togglePanel(catDataPanel);
      if (action === "quit") quitApp();
      resetToolbarAutoCollapse();
    });
  });

  desktopActions?.addEventListener("pointerenter", expandToolbar);
  desktopActions?.addEventListener("pointermove", resetToolbarAutoCollapse);

  todoForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    state.todos.unshift({ id: `${Date.now()}-${Math.random()}`, text: text.slice(0, 48), done: false });
    todoInput.value = "";
    saveTodos();
    renderTodos();
    say("便签收好啦。", 1400);
  });

  activityRange.value = String(state.activity);
  activityRange.addEventListener("input", () => {
    state.activity = Number(activityRange.value);
    localStorage.setItem("catPet.activity", String(state.activity));
    scheduleMotion();
  });

  pet.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  });

  document.querySelector("#previewYawn")?.addEventListener("click", manual(() => triggerYawn(pet, state.duo ? "ragdoll" : state.cat)));
  document.querySelector("#previewWash")?.addEventListener("click", manual(() => triggerGrooming("grooming")));
  document.querySelector("#previewLick")?.addEventListener("click", manual(() => triggerGrooming("licking")));
  clearAccessoryButton?.addEventListener("click", manual(() => setActiveAccessory("")));
  pomodoroMinutes?.addEventListener("change", () => setPomodoroMinutes(pomodoroMinutes.value));
  startPomodoroButton?.addEventListener("click", manual(startPomodoro));
  pausePomodoroButton?.addEventListener("click", manual(pausePomodoro));
  resetPomodoroButton?.addEventListener("click", manual(resetPomodoro));

  window.addEventListener(
    "mousedown",
    (event) => {
      if (desktopMode) return;
      if (event.target?.closest?.(".pet, .desktop-actions, .desktop-popover, .toolbar")) return;
      recordActivity("mouse");
    },
    true,
  );

  window.addEventListener(
    "mousemove",
    (event) => {
      if (desktopMode) return;
      trackMouse(event.clientX, event.clientY);
    },
    { passive: true },
  );
}

function triggerGrooming(type = "grooming") {
  setPetState(type, 2600);
  say(type === "licking" ? "伸舌头舔舔毛。" : "认真洗脸中。", 1500);
  changeStats({ mood: 2, energy: -1 });
  playSound("purr");
}

function setupFunPhrases() {
  const daily = {
    ragdoll: ["今天也一起努力吧。", "我就在这里陪你。", "主人又打开电脑啦。", "休息一下也没关系。", "嗯喵～", "今天想做什么呢？", "我陪着你。", "我刚刚巡逻到屏幕边缘。", "尾巴抖一下，表示我在。", "如果累了，我可以陪你发呆。", "我会守着胡椒，也会守着你。", "这一页看起来很重要。"],
    maine: ["摸摸我嘛～", "咪？", "今天开心吗？", "我有点困了。", "主人回来啦！", "我在这里哦～", "陪陪我～", "我可以钻进这个角落吗？", "刚刚那个按钮好像很好玩。", "我跑得很快吧！", "粉爪爪踩一下。", "我没有偷看你的文件。"],
  };
  const night = ["咖喱：还不睡吗？", "胡椒：外面好安静。", "咖喱：我们陪着你。", "胡椒：早点休息哦。"];
  const idle = ["咖喱：主人最近很忙吗？", "胡椒：好久没有摸摸我了。", "咖喱：我们还在这里。", "胡椒：我趴了一会儿，又醒了。", "咖喱：不用一直盯着屏幕。", "胡椒：我可以蹭一下吗？"];
  const duoChats = [
    ["胡椒：主人今天怎么一直在电脑前？", "咖喱：她在努力。"],
    ["胡椒：她是不是累了？", "咖喱：一会提醒她休息。"],
    ["胡椒：今天摸我比较多！", "咖喱：我也想摸摸。"],
    ["胡椒：咖喱你又抢玩具。", "咖喱：只是看看。"],
    ["胡椒：这个角落归我。", "咖喱：那我睡旁边。"],
    ["咖喱：别跑太远。", "胡椒：我马上回来！"],
    ["胡椒：我想玩光标。", "咖喱：先不要打扰主人。"],
    ["咖喱：听见了吗？", "胡椒：是罐头声吗？"],
  ];
  const encouragement = ["今天已经很棒了。", "慢慢来也没关系。", "你正在前进。", "我们陪着你。", "今天也完成了很多事情。", "辛苦啦。", "一小段一小段完成也很好。", "你刚才很专注。", "休息不是偷懒。", "我们把这一轮陪完。"];
  const rare = ["咖喱：不用一直很厉害。", "胡椒：累了的话就休息一下。", "咖喱：今天也谢谢你陪我们。", "胡椒：能在这里见到你真开心。", "咖喱：有些天慢一点也没关系。", "胡椒：你回来时我会在。", "咖喱：我们会记得今天。", "胡椒：我把好心情分你一点。"];
  const seasonal = seasonalPhrase();
  const schedule = () => {
    const delay = (38 + Math.random() * 82) * 1000;
    window.setTimeout(() => {
      if (!state.dragging && Date.now() - state.lastInteraction > 12000) {
        const hour = new Date().getHours();
        const idleMinutes = (Date.now() - state.lastInteraction) / 60000;
        if (Math.random() < 0.01) {
          say("胡椒：我怀疑咖喱偷偷放屁。", 2200);
          window.setTimeout(() => say("咖喱：不是我。", 1800), 2300);
        } else if (state.duo && Math.random() < 0.28) {
          const chat = pick(duoChats);
          say(chat[0], 2200);
          if (chat[1]) window.setTimeout(() => say(chat[1], 2000), 2300);
        } else if (hour >= 22 || hour < 6) {
          say(pick(night), 2600);
        } else if (idleMinutes > 45 && Math.random() < 0.55) {
          say(pick(idle), 2600);
        } else if (Math.random() < 0.08) {
          say(pick(rare), 3000);
        } else if (seasonal && Math.random() < 0.16) {
          say(seasonal, 2400);
        } else if (state.pomodoroRunning || state.stats.focusMs > 0) {
          say(pick(encouragement), 2400);
        } else {
          say(pick(daily[state.duo ? "ragdoll" : state.cat]), 2400);
        }
      }
      schedule();
    }, delay);
  };
  schedule();
}

function seasonalPhrase() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  if (month === 1 || month === 2) return "新年快乐呀～";
  if (month === 11 || month === 12 || month === 1) return "好想一起睡觉。";
  if (month === 6 && day === 25) return "今天是特别的一天！";
  return Math.random() < 0.3 ? "外面在下雨吗？" : "";
}

function showEncouragementPhrase() {
  say(pick(["今天已经很棒了。", "慢慢来也没关系。", "你正在前进。", "我们陪着你。", "今天也完成了很多事情。", "辛苦啦。"]), 2600);
}

function checkFocusMilestones() {
  const minutes = Math.floor(state.stats.focusMs / 60000);
  const milestones = [
    [30, "已经学习30分钟啦。"],
    [60, "休息一下眼睛吧～"],
    [120, "你真的很努力。"],
    [180, "记得喝水呀。"],
  ];
  milestones.forEach(([mark, text]) => {
    if (minutes >= mark && !focusMilestonesShown.has(mark)) {
      focusMilestonesShown.add(mark);
      localStorage.setItem("catPet.focusMilestonesShown", JSON.stringify([...focusMilestonesShown]));
      say(text, 2600);
    }
  });
}

window.petApp = {
  switchCat: () => setCurrentCat(state.cat === "ragdoll" ? "maine" : "ragdoll"),
  curry: () => setCurrentCat("ragdoll"),
  pepper: () => setCurrentCat("maine"),
  duo: toggleDuoMode,
  mode: toggleMode,
  feed: feedCat,
  pet: petHead,
  water: () => triggerReminder("water", true),
  stand: () => triggerReminder("stand", true),
  time: () => triggerReminder("time", true),
  stats: () => togglePanel(statsPanel),
  todo: () => togglePanel(todoPanel),
  data: () => togglePanel(catDataPanel),
  accessories: () => togglePanel(accessoryPanel),
  pomodoro: () => togglePanel(pomodoroPanel),
  quit: quitApp,
  toggleSound: () => toggleSoundButton.click(),
  hitTest: (x, y) => hitTestInteractive(x, y),
  trackMouse: (x, y) => trackMouse(x, y),
  recordActivity: (type) => recordActivity(type),
  resumeAudio: (reason) => resumeAudio(reason),
  restoreTimers: () => {
    setupReminders();
    setupHourlyChime();
    setupAudioRecovery();
    scheduleMotion();
  },
};

function hitTestInteractive(x, y) {
  const pointIn = (rect, pad = 0) =>
    rect.width > 0 &&
    rect.height > 0 &&
    x >= rect.left - pad &&
    x <= rect.right + pad &&
    y >= rect.top - pad &&
    y <= rect.bottom + pad;

  const inVisiblePanel = [statsPanel, todoPanel, catDataPanel, featurePanel, accessoryPanel, pomodoroPanel, timeCard].some((node) => {
    if (!node || !node.classList.contains("show")) return false;
    return pointIn(node.getBoundingClientRect(), 4);
  });
  if (inVisiblePanel) return true;

  if ([...toastStack.querySelectorAll(".toast")].some((node) => pointIn(node.getBoundingClientRect(), 4))) return true;
  if (food.classList.contains("show") && pointIn(food.getBoundingClientRect(), 6)) return true;
  if (waterProp.classList.contains("show") && pointIn(waterProp.getBoundingClientRect(), 6)) return true;

  const catHit = (node, isPartner = false) => {
    if (!node || (isPartner && !state.duo)) return false;
    const rect = node.getBoundingClientRect();
    if (!pointIn(rect, -8)) return false;
    const nx = (x - rect.left) / rect.width - 0.5;
    const ny = (y - rect.top) / rect.height - 0.56;
    return nx * nx / 0.19 + ny * ny / 0.23 <= 1.02;
  };

  return catHit(pet) || catHit(partnerPet, true);
}

function toggleDuoMode(force) {
  state.duo = typeof force === "boolean" ? force : !state.duo;
  localStorage.setItem("catPet.duo", String(state.duo));
  if (state.duo) {
    state.cat = "ragdoll";
    localStorage.setItem("catPet.current", "ragdoll");
    const curryPoint = randomScreenPoint(pet, 28);
    const pepperPoint = separatedPoint(curryPoint, partnerPet, 170);
    setPosition(curryPoint.x, curryPoint.y, true);
    setPartnerPosition(pepperPoint.x, pepperPoint.y, true);
    say("双猫模式开启。", 1600);
    partnerSay("咪呀～", 1300);
    changeStats({ mood: 5, bondDuo: 2 });
  } else {
    say("已回到单猫模式。", 1500);
  }
  renderCat();
  scheduleMotion();
}

function toggleMode(force) {
  state.mode = force || (state.mode === "focus" ? "free" : "focus");
  localStorage.setItem("catPet.mode", state.mode);
  desktop.classList.toggle("focus-mode", state.mode === "focus");
  say(state.mode === "focus" ? "进入专注陪伴模式。" : "进入自由活动模式。", 1800);
  updateMoodLine();
  scheduleMotion();
}

let lastMouseChaseAt = 0;
function trackMouse(x, y) {
  const now = Date.now();
  const elapsed = Math.max(16, now - (eyeTrack.at || now));
  const speed = Math.hypot(x - (eyeTrack.x || x), y - (eyeTrack.y || y)) / elapsed;
  if (speed > 2.8 && now - eyeTrack.sparkleAt > 900) {
    eyeTrack.sparkleAt = now;
    sparklePop();
    if (state.duo) partnerSparklePop();
  }
  eyeTrack = { ...eyeTrack, x, y, at: now };
  state.mouseX = x;
  state.mouseY = y;
  updateEyeFocus(pet, x, y);
  if (state.duo) updateEyeFocus(partnerPet, x, y);
  if (state.mode !== "free" || state.dragging || state.partnerDragging || state.energy < 58) return;
  if (Date.now() - lastMouseChaseAt < 18000 || Math.random() > 0.006) return;
  const rect = pet.getBoundingClientRect();
  const distance = Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
  if (distance < 150 || distance > 560) return;
  lastMouseChaseAt = Date.now();
  setPetState("running", 900);
  setPosition(x - rect.width * 0.55, y - rect.height * 0.58);
  say(state.cat === "ragdoll" || state.duo ? "咖喱跟过去看看。" : "胡椒扑一下。", 1300);
  changeStats({ energy: -4, mood: 2, hunger: 2 });
}

function updateEyeFocus(node, x, y) {
  if (!node) return;
  const rect = node.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.38;
  node.style.setProperty("--eye-x", `${clamp((x - cx) / 95, -2.4, 2.4)}px`);
  node.style.setProperty("--eye-y", `${clamp((y - cy) / 95, -2, 2)}px`);
}

function quitApp() {
  if (window.webkit?.messageHandlers?.petControl) {
    window.webkit.messageHandlers.petControl.postMessage({ type: "quit" });
    return;
  }
  say("桌面版里这里会退出软件。", 1800);
}

function setCurrentCat(catKey) {
  state.duo = false;
  localStorage.setItem("catPet.duo", "false");
  state.cat = catKey;
  localStorage.setItem("catPet.current", catKey);
  renderCat();
  setPetState("happy", 600);
  sparklePop();
  playSound("meow");
}

function ensureAudio(forceNew = false) {
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (forceNew || !audioContext || audioContext.state === "closed") {
    try {
      audioContext = new AudioCtor();
    } catch {
      audioContext = null;
    }
  }
  return audioContext;
}

function resumeAudio(reason = "manual") {
  if (state.muted) return;
  const ctx = ensureAudio(audioContext?.state === "closed");
  if (!ctx) return;
  if (ctx.state === "running") return;
  ctx.resume?.().catch(() => {
    audioContext = null;
    ensureAudio(true);
  });
}

function unlockAudio() {
  if (state.muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const resume = () => {
    try {
      const gain = ctx.createGain();
      const osc = ctx.createOscillator();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      osc.frequency.setValueAtTime(20, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.025);
    } catch {
      audioContext = null;
    }
  };
  if (ctx.state === "running") {
    resume();
    return;
  }
  ctx.resume().then(resume).catch(() => {
    audioContext = null;
    ensureAudio(true);
  });
}

function setupAudioRecovery() {
  ["pointerdown", "mousedown", "touchstart", "keydown", "mousemove"].forEach((eventName) => {
    window.addEventListener(eventName, unlockAudio, { passive: true });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resumeAudio("visible");
  });
  window.addEventListener("pageshow", () => resumeAudio("pageshow"));
  window.addEventListener("focus", () => resumeAudio("focus"));
  window.addEventListener("online", () => resumeAudio("online"));
  window.clearInterval(audioRecoveryTimer);
  audioRecoveryTimer = window.setInterval(() => {
    if (!audioContext || audioContext.state !== "running") resumeAudio("watchdog");
  }, 15000);
}

function playSound(type, retried = false, catKey = state.cat) {
  if (state.muted) return;
  const ctx = ensureAudio(audioContext?.state === "closed");
  if (!ctx) return;
  if (ctx.state === "suspended" && !retried) {
    ctx.resume().then(() => playSound(type, true, catKey)).catch(() => {
      audioContext = null;
      playSound(type, true, catKey);
    });
    return;
  }
  if (ctx.state === "interrupted" && !retried) {
    audioContext = null;
    playSound(type, true, catKey);
    return;
  }
  if (ctx.state !== "running" && !retried) {
    resumeAudio("play");
    window.setTimeout(() => playSound(type, true, catKey), 80);
    return;
  }
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.0001, now);

  if (type === "purr") {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(72, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.82);
    return;
  }

  if (type === "meow") {
    playMeow(ctx, now, catKey);
    return;
  }

  if (type === "bell") {
    [0, 0.28].forEach((offset) => {
      const bellGain = ctx.createGain();
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      bellGain.connect(ctx.destination);
      bellGain.gain.setValueAtTime(0.0001, now + offset);
      bellGain.gain.exponentialRampToValueAtTime(0.085, now + offset + 0.03);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 1.05);
      oscA.type = "sine";
      oscB.type = "triangle";
      oscA.frequency.setValueAtTime(520, now + offset);
      oscB.frequency.setValueAtTime(780, now + offset);
      oscA.connect(bellGain);
      oscB.connect(bellGain);
      oscA.start(now + offset);
      oscB.start(now + offset);
      oscA.stop(now + offset + 1.08);
      oscB.stop(now + offset + 1.08);
    });
    return;
  }

  if (type === "violin") {
    [0, 0.14, 0.32].forEach((offset, index) => {
      const bellGain = ctx.createGain();
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      bellGain.connect(ctx.destination);
      bellGain.gain.setValueAtTime(0.0001, now + offset);
      bellGain.gain.exponentialRampToValueAtTime(index === 0 ? 0.055 : 0.035, now + offset + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 1.18);
      osc.type = "triangle";
      osc.frequency.setValueAtTime([660, 880, 990][index], now + offset);
      osc.frequency.exponentialRampToValueAtTime([620, 820, 930][index], now + offset + 0.8);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1800, now + offset);
      osc.connect(filter);
      filter.connect(bellGain);
      osc.start(now + offset);
      osc.stop(now + offset + 1.22);
    });
    return;
  }

  if (type === "yawn") {
    const osc = ctx.createOscillator();
    const noise = ctx.createOscillator();
    osc.type = "sine";
    noise.type = "triangle";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(96, now + 0.55);
    noise.frequency.setValueAtTime(72, now);
    gain.gain.exponentialRampToValueAtTime(catKey === "ragdoll" ? 0.065 : 0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    noise.connect(gain);
    osc.start(now);
    noise.start(now);
    osc.stop(now + 0.92);
    noise.stop(now + 0.92);
    return;
  }

  if (type === "puff") {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(catKey === "maine" ? 640 : 420, now);
    osc.frequency.exponentialRampToValueAtTime(catKey === "maine" ? 820 : 520, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.28);
    return;
  }

  if (type === "fart") {
    const osc = ctx.createOscillator();
    const wobble = ctx.createOscillator();
    const wobbleGain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(54, now + 0.42);
    wobble.type = "sine";
    wobble.frequency.setValueAtTime(18, now);
    wobbleGain.gain.setValueAtTime(18, now);
    wobble.connect(wobbleGain);
    wobbleGain.connect(osc.frequency);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    osc.connect(gain);
    osc.start(now);
    wobble.start(now);
    osc.stop(now + 0.5);
    wobble.stop(now + 0.5);
    return;
  }

  if (type === "step" || type === "jump" || type === "toy" || type === "accessory") {
    const osc = ctx.createOscillator();
    osc.type = type === "jump" ? "triangle" : "sine";
    const start = type === "step" ? 160 : type === "jump" ? 360 : type === "toy" ? 720 : 540;
    const end = type === "step" ? 92 : type === "jump" ? 190 : type === "toy" ? 480 : 360;
    osc.frequency.setValueAtTime(start, now);
    osc.frequency.exponentialRampToValueAtTime(end, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(type === "step" ? 0.026 : 0.045, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (type === "jump" ? 0.34 : 0.22));
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + (type === "jump" ? 0.36 : 0.24));
    return;
  }

  const osc = ctx.createOscillator();
  osc.type = type === "drag" ? "triangle" : "sine";
  const start = type === "eat" ? 420 : type === "drop" ? 180 : 560;
  const end = type === "drag" ? 360 : 260;
  osc.frequency.setValueAtTime(start, now);
  osc.frequency.exponentialRampToValueAtTime(end, now + 0.18);
  gain.gain.exponentialRampToValueAtTime(type === "drag" ? 0.035 : 0.065, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
  osc.connect(gain);
  osc.start(now);
  osc.stop(now + 0.3);
}

function playMeow(ctx, now, catKey = state.cat) {
  const isCurry = catKey === "ragdoll";
  const base = isCurry ? 310 : 520;
  const peak = isCurry ? 430 : 760;
  const end = isCurry ? 245 : 610;
  const duration = isCurry ? 0.58 : 0.46;
  const gain = ctx.createGain();
  const osc = ctx.createOscillator();
  const formant = ctx.createBiquadFilter();
  const vibrato = ctx.createOscillator();
  const vibratoGain = ctx.createGain();

  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(isCurry ? 0.12 : 0.095, now + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.type = isCurry ? "sawtooth" : "triangle";
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(peak, now + duration * 0.28);
  osc.frequency.exponentialRampToValueAtTime(end, now + duration);

  vibrato.type = "sine";
  vibrato.frequency.setValueAtTime(isCurry ? 7 : 11, now);
  vibratoGain.gain.setValueAtTime(isCurry ? 10 : 18, now);
  vibrato.connect(vibratoGain);
  vibratoGain.connect(osc.frequency);

  formant.type = "bandpass";
  formant.frequency.setValueAtTime(isCurry ? 760 : 1260, now);
  formant.Q.setValueAtTime(isCurry ? 5 : 7, now);

  osc.connect(formant);
  formant.connect(gain);
  osc.start(now);
  vibrato.start(now);
  osc.stop(now + duration + 0.02);
  vibrato.stop(now + duration + 0.02);
}

window.addEventListener("resize", () => setPosition(state.x, state.y, true));

renderCat();
setupControls();
setupDrag();
setupPartnerInteractions();
setupHeadPetting();
setupDraggablePanels();
setupReminders();
setupHourlyChime();
setupHunger();
setupFunPhrases();
renderStats();
renderTodos();
updateMeters();
toggleSoundButton.classList.toggle("muted", state.muted);
if (desktopMode) {
  if (state.duo) {
    const curryPoint = randomScreenPoint(pet, 28);
    const pepperPoint = separatedPoint(curryPoint, partnerPet, 170);
    setPosition(curryPoint.x, curryPoint.y, true);
    setPartnerPosition(pepperPoint.x, pepperPoint.y, true);
  } else {
    setPosition((window.innerWidth - pet.getBoundingClientRect().width) / 2, window.innerHeight - pet.getBoundingClientRect().height - 16, true);
  }
  resetToolbarAutoCollapse();
} else {
  setPosition(state.x, state.y, true);
  setPartnerPosition(state.partnerX, state.partnerY, true);
}
window.setTimeout(() => {
  say("可以点我、拖我、喂我。", 2600);
  scheduleMotion();
}, 500);

setupAudioRecovery();
