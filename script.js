function OpenClosePage() {
  var allElems = document.querySelectorAll(".elm");
  var allFullElemPage = document.querySelectorAll(".fullElem");
  var allFullElemPageBackBtn = document.querySelectorAll(".fullElem .back");
  var WeatherPage = document.querySelector(".right-Weather");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      allFullElemPage[elem.id].style.display = "block";
      WeatherPage.style.display = "none";
    });
  });
  allFullElemPageBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      allFullElemPage[back.id].style.display = "none";
      WeatherPage.style.display = "block";
    });
  });
}
OpenClosePage();

function todolist() {
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task is empty");
  }

  function renderTask() {
    var allTask = document.querySelector(".allTask");
    let sum = "";
    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        ` <div class="task">
        <h5>${elem.task} <span class="${elem.imp}">imp</span></h5>
        <button id = ${idx}>Mark as Done</button>
        </div>`;
    });

    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();
  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form input");
  let taskDetalsInput = document.querySelector(".addTask form textarea");
  let taskCheckBox = document.querySelector(".addTask form #checkbox");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetalsInput.value,
      imp: taskCheckBox.checked,
    });
    renderTask();
    taskCheckBox.checked = false;
    taskInput.value = "";
    taskDetalsInput.value = "";
  });
}
todolist();

function dailyPlaner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`,
  );

  var wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";

    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
    <p>${elem}</p>
    <input id=${idx} type="text" placeholder="..." value=${savedData}>
</div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}
dailyPlaner();

function LiveTimeDate() {
  const now = new Date();

  var days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  var months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  let day = days[now.getDay()];
  let date = now.getDate();
  let month = months[now.getMonth()];
  let year = now.getFullYear();

  let nowDay = `
    <p class="date">${date}</p>
    <h2 class="month">${month}</h2>
    <p class="year">${year}</p><br>
     <h2 class="days">${day}</h2>`;

  document.getElementById("liveDate").innerHTML = nowDay;

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  let nowTime = ` <h5 class="hours">${hours}</h5>
                <h5 class="minutes">:${minutes}</h5>
                <h5 class="seconds">:${seconds}</h5>
                <h5 class="ampm">${ampm}</h5>`;

  document.getElementById("liveTime").innerHTML = nowTime;
}
setInterval(LiveTimeDate, 1000);

function musicPlayer() {
  var audio = document.getElementById("audio");
  var cover = document.querySelector(".cover");
  var title = document.getElementById("title");
  var playBtn = document.getElementById("play");
  var prevBtn = document.getElementById("prev");
  var nextBtn = document.getElementById("next");

  var progress = document.getElementById("progress");
  var progressContainer = document.getElementById("progress-container");
  var currentEl = document.getElementById("current");
  var durationEl = document.getElementById("duration");

  var songs = [
    {
      name: "1",
      title: "Braaten & JANU - Little Tasks.",
      cover:
        "https://i.pinimg.com/736x/50/26/84/5026846234a3e1819765dc4508b309b0.jpg",
    },
    {
      name: "2",
      title: "CTH & Moonway - Renegade",
      cover:
        "https://i.pinimg.com/736x/ed/c2/a0/edc2a0e6b64f27cf28ca0ee6f4a252d9.jpg",
    },
    {
      name: "3",
      title: "Dhanda Nyoliwala - Not Guilty",
      cover:
        "https://i.pinimg.com/736x/c1/7b/5e/c17b5ef4b74f4b279dffdc71ff74c4d1.jpg",
    },
    {
      name: "4",
      title: "Dil Ka Jo Haal Hai",
      cover:
        "https://i.pinimg.com/736x/59/74/ab/5974abeceaec7e3bb534cf27a0efee33.jpg",
    },
    {
      name: "5",
      title: "Dil Lagana Mana Tha",
      cover:
        "https://i.pinimg.com/736x/44/28/b4/4428b47ef135f74f8a401f82df308b5c.jpg",
    },
    {
      name: "6",
      title: "Ethan Horahn - Loved Too Much",
      cover:
        "https://i.pinimg.com/736x/89/24/6e/89246ec9ceb82665d6b15cffb1ab8ddc.jpg",
    },
    {
      name: "7",
      title: "Ewan Mainwood -  Broken",
      cover:
        "https://i.pinimg.com/736x/1c/97/59/1c9759179e9578916365a2e9db81675d.jpg",
    },
    {
      name: "8",
      title: "Horbatso, Namtw -Let You Down",
      cover:
        "https://i.pinimg.com/736x/57/c5/ec/57c5ecdd349516a2fc1e267a591a8f37.jpg",
    },
    {
      name: "9",
      title: "If Loving You Is  All I Ever Do",
      cover:
        "https://i.pinimg.com/736x/3c/ee/6d/3cee6d295160f53a72efa01ecf94dac0.jpg",
    },
    {
      name: "10",
      title: "Ishqa ve",
      cover:
        "https://i.pinimg.com/736x/ad/c3/ca/adc3cad497e1af937ec55873dc9208f4.jpg",
    },
    {
      name: "11",
      title: "Love me like you do",
      cover:
        "https://i.pinimg.com/736x/ad/c3/ca/adc3cad497e1af937ec55873dc9208f4.jpg",
    },
    {
      name: "12",
      title: "Play Date",
      cover:
        "https://i.pinimg.com/736x/e7/bc/bb/e7bcbbba8a95ec665fb7ed518f739288.jpg",
    },
    {
      name: "13",
      title: "The Way You Love Me Back",
      cover:
        "https://i.pinimg.com/736x/06/96/62/06966287f5b91209ba86bac646cf14d8.jpg",
    },
    {
      name: "14",
      title: "Thodi Si Daaru - AP Dillion",
      cover:
        "https://i.pinimg.com/736x/ff/37/4b/ff374b1c22ee18a2ff35dc167b2afbc7.jpg",
    },
    {
      name: "15",
      title: "Hold My Hand",
      cover:
        "https://i.pinimg.com/736x/ff/37/4b/ff374b1c22ee18a2ff35dc167b2afbc7.jpg",
    },
    {
      name: "16",
      title: "Wonderful ToNight",
      cover:
        "https://i.pinimg.com/736x/6b/f7/19/6bf71998b62942fd5923a61472a4c31b.jpg",
    },
    {
      name: "17",
      title: "Ishqa Ve",
      cover:
        "https://i.pinimg.com/736x/3b/eb/ed/3bebedaaeb3547178d683e2304822df0.jpg",
    },
  ];

  let songIndex = 0;

  function loadSong(song) {
    title.innerText = song.title;
    audio.src = `songs/${song.name}.mp3`;

    cover.style.backgroundImage = `url(${song.cover})`;
    console.log(cover.style.backgroundImage);
    console.log(song.name);
  }

  loadSong(songs[songIndex]);

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playBtn.innerText = "ll";
    } else {
      audio.pause();
      playBtn.innerText = "O";
    }
  });

  nextBtn.addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.innerText = "ll";
  });

  prevBtn.addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.innerText = "ll";
  });

  audio.addEventListener("timeupdate", () => {
    let percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";

    currentEl.innerText = formatTime(audio.currentTime);
    durationEl.innerText = formatTime(audio.duration);
  });

  progressContainer.addEventListener("click", (e) => {
    var width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
  });
  audio.addEventListener("ended", () => {
    songIndex++;
    loadSong(songs[songIndex + 1]);
    audio.play();
  });
  function formatTime(time) {
    var min = Math.floor(time / 60);
    var sec = Math.floor(time % 60);
    return `${min} : ${sec < 10 ? "0" + sec : sec}`;
  }
}
musicPlayer();

function MotivationalQuote() {
  var motivationQuoteText = document.querySelector(".motivation-2 h1");
  var motivationAuther = document.querySelector(".motivation-3 h5");

  async function fetchQuote() {
    let response = await fetch(
      "https://raw.githubusercontent.com/luffy-codr/quoteApi/refs/heads/main/quote.JSON",
    );
    let data = await response.json();
    const random = Math.floor(Math.random() * 45);

    motivationQuoteText.innerHTML = data[random].text;
    motivationAuther.innerHTML = "~" + data[random].author;
  }
  fetchQuote();
}
MotivationalQuote();

function pomodoroTimer() {
  let timer = document.querySelector(".pomo-timer h1");
  var startBtn = document.querySelector(".pomo-timer .start-timer");
  var pauseBtn = document.querySelector(".pomo-timer .pause-timer");
  var resetBtn = document.querySelector(".pomo-timer .reset-timer");
  var session = document.querySelector(".pomodoro-fullPage .session");
  var isWorkSession = true;

  let totalSeconds = 25 * 60;
  let timerInterval = null;

  function updateTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.innerHTML = `${String(minutes).padStart("2", "0")} : ${String(seconds).padStart("2", "0")}`;
  }

  function startTimer() {
    clearInterval(timerInterval);

    if (isWorkSession) {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          isWorkSession = false;
          clearInterval(timerInterval);
          timer.innerHTML = "05 : 00";
          session.innerHTML = "Break Session";
          session.style.backgroundColor = "blue";
          totalSeconds = 5 * 60;
        }
      }, 1000);
    } else {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          isWorkSession = true;
          clearInterval(timerInterval);
          timer.innerHTML = "25 : 00";
          session.innerHTML = "Work Session";
          session.style.backgroundColor = "green";
          totalSeconds = 25 * 60;
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
  }
  function resetTimer() {
    totalSeconds = 25 * 60;
    clearInterval(timerInterval);
    updateTimer();
  }

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}
pomodoroTimer();

function getApiKey() {
  let apiKey = localStorage.getItem("weatherApiKey");

  if (!apiKey) {
    document.getElementById("apiKeyBox").style.display = "block";

    document
      .getElementById("saveApiKey")
      .addEventListener("click", function () {
        const inputKey = document.getElementById("apiKeyInput").value.trim();

        if (inputKey.length < 10) {
          alert("Please enter a valid API key");
          return;
        }

        localStorage.setItem("weatherApiKey", inputKey);
        location.reload(); // reload so weather loads
      });

    return null;
  }

  return apiKey;
}


function weatherFunctionality() {
  const apikey =getApiKey() ;
  console.log(apikey);
  
  var city = "Bhagalpur";

  var WeatherBg = document.querySelector(".Weather-bg");
  var WeatherTemp = document.querySelector(".Weather-bg h2");
  var WeatherCondition = document.querySelector(".Weather-bg h4");
  var precipitation = document.querySelector(".Weather .precipitation");
  var humidity = document.querySelector(".Weather .humidity");
  var wind = document.querySelector(".Weather .wind ");
  var windDir = document.querySelector(".Weather .windDir");
  var feelslike = document.querySelector(".Weather .feelslike");

  var data = null;

  async function weatherAPICall() {
    var response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`,
    );
    data = await response.json();
    console.log(data);

    WeatherTemp.innerHTML = `${data.current.temp_c}°C `;
    WeatherCondition.innerHTML = `${data.current.condition.text}`;
    wind.innerHTML = `Wind: <span> ${data.current.wind_kph} km/h </span>  <img src="./images/wind.png" alt="">`;
    windDir.innerHTML = `Wind Dir:<span> ${data.current.wind_dir}</span> <img src="./images/compass.png" alt="" >`;
    feelslike.innerHTML = `FeelsLike:<span> ${data.current.feelslike_c}°C</span>  <img src="./images/meter.png" alt="">`;
    humidity.innerHTML = `Humidity:<span> ${data.current.humidity}%</span>  <img src = "./images/humidity.png" alt="">`;
    precipitation.innerHTML = `Heat Index :<span> ${data.current.heatindex_c}%</span>   <img src="./images/heat.png" alt="">`;

    const now = new Date();
    let hours = now.getHours();
    console.log(hours);
    
    function bg() {
      if ((hours >= 20 )) {
        WeatherBg.style.backgroundImage = `url(${"https://i.pinimg.com/736x/c0/4d/7c/c04d7cdb75e75366f2e5a67788dbaa16.jpg"})`;
      } else if (hours >= 5 && hours < 12) {
        WeatherBg.style.backgroundImage = `url(${"https://i.pinimg.com/736x/aa/72/91/aa72913855f9e02a949a5c392b48299e.jpg"})`;
      }else if (hours >= 12 && hours < 17) {
        WeatherBg.style.backgroundImage = `url(${"https://i.pinimg.com/736x/6a/14/d5/6a14d5a6e6cbf84e85dd640c9e1db32a.jpg"})`;
      } else if ((hours >=17 && hours < 20 )) {
        WeatherBg.style.backgroundImage = `url(${"https://i.pinimg.com/1200x/15/c3/ed/15c3ed9f0f968a6b378ec205c89aa9aa.jpg"})`;
      } else if ((hours >= 0 && hours < 5)) {
        WeatherBg.style.backgroundImage = `url(${"https://i.pinimg.com/736x/0e/f0/5a/0ef05aba5d3f9d03c717e51090028e8d.jpg"})`;
      }
    }
    bg();
  }
  weatherAPICall();
}
weatherFunctionality();
