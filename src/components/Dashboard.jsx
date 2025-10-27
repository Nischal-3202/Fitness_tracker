import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import defaultAvatar from "./default-avatar.png";
import HeartProgress from "./HeartProgress";
import SleepEnergySection from "./SleepEnergySection";
import CalendarTracker from "./CalendarTracker";

// Utility to get BMI color from value
function bmiColorFromValue(bmi) {
  if (bmi < 18.5) return "#2196f3";
  else if (bmi < 25) return "#2ecc71";
  else if (bmi < 30) return "#ffc107";
  else if (bmi < 35) return "#ff9800";
  else if (bmi < 40) return "#f44336";
  else return "#9c27b0";
}

// Utility to get color based on percentage for nutrients
function nutrientColor(percentage) {
  if (percentage >= 100) return "#2ecc71";
  if (percentage >= 60) return "#f1c40f";
  return "#e74c3c";
}

// Semi-circle gauge component (Reusable for BMI & Nutrients)
function SemiCircleGauge({ label, value, maxValue, unit, colorFn = nutrientColor }) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  const radius = 40;
  const arcLength = Math.PI * radius;
  const coloredArcLength = arcLength * (percentage / 100);

  return (
    <div className="semi-circle-gauge">
      <svg width="130" height="80" viewBox="0 0 100 60">
        <path d="M10,50 A40,40 0 0,1 90,50" fill="none" stroke="#555" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M10,50 A40,40 0 0,1 90,50"
          fill="none"
          stroke={colorFn(percentage)}
          strokeWidth="8"
          strokeDasharray={`${coloredArcLength} ${arcLength - coloredArcLength}`}
          strokeLinecap="round"
        />
        <text x="50" y="35" textAnchor="middle" fontSize="18" fill="#fff" fontWeight="bold">
          {`${value}${unit}`}
        </text>
      </svg>
      <div className="gauge-label">{label}</div>
    </div>
  );
}

// Mood Detector Component
const moodQuestions = [
  { question: "How do you feel right now?", options: ["Happy", "Cheerful", "Drained", "Angry", "Tired"] },
  { question: "How did you sleep last night?", options: ["Great", "Good", "Okay", "Poor", "Terrible"] },
  { question: "How is your energy level today?", options: ["High", "Moderate", "Low", "Exhausted", "None"] },
  { question: "How is your focus right now?", options: ["Sharp", "Decent", "Distracted", "Foggy", "Can't Focus"] },
  { question: "How are you feeling emotionally?", options: ["Positive", "Content", "Anxious", "Irritated", "Upset"] }
];

function MoodDetector({ onFinalMood }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(
    parseInt(localStorage.getItem("moodQuestionIndex")) || 0
  );
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem("moodAnswers");
    return saved ? JSON.parse(saved) : [];
  });
  const [finalMood, setFinalMood] = useState(localStorage.getItem("finalMoodText") || "");

  const handleAnswer = (option) => {
    const updatedAnswers = [...answers, option];
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < moodQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateMood(updatedAnswers);
    }
  };

  const calculateMood = (userAnswers) => {
    const moodScore = {
      Happy: 2, Cheerful: 2, Great: 2, Good: 1, High: 2, Sharp: 2, Positive: 2, Content: 1,
      Drained: -2, Angry: -2, Tired: -1, Poor: -1, Terrible: -2, Low: -1, Exhausted: -2, None: -2,
      Distracted: -1, Foggy: -1, "Can't Focus": -2, Anxious: -1, Irritated: -1, Upset: -2
    };

    let score = userAnswers.reduce((acc, answer) => acc + (moodScore[answer] || 0), 0);

    let moodResult = "";
    let finalMoodWord = "";

    if (score >= 6) {
      moodResult = "You're in a Positive Mood! 😄";
      finalMoodWord = "Happy";
    } else if (score >= 1) {
      moodResult = "You're doing Okay. 😊";
      finalMoodWord = "Content";
    } else if (score >= -3) {
      moodResult = "You seem a bit Drained. 😐";
      finalMoodWord = "Tired";
    } else {
      moodResult = "You may be Feeling Down. 😟";
      finalMoodWord = "Drained";
    }

    setFinalMood(moodResult);
    onFinalMood(finalMoodWord);
  };

  useEffect(() => {
    localStorage.setItem("moodAnswers", JSON.stringify(answers));
    localStorage.setItem("moodQuestionIndex", currentQuestionIndex);
    localStorage.setItem("finalMoodText", finalMood);
  }, [answers, currentQuestionIndex, finalMood]);

  return (
    <div className="mood-detector-container">
      {finalMood ? (
        <div className="final-mood">
          <h3>Your Current Mood:</h3>
          <p>{finalMood}</p>
        </div>
      ) : (
        <div className="question-card">
          <h3>{moodQuestions[currentQuestionIndex].question}</h3>
          <div className="options-container">
            {moodQuestions[currentQuestionIndex].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={answers.includes(option) ? "selected" : ""}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Dashboard({ onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  const dashboardTopRef = React.createRef();
  const moodSectionRef = React.createRef();
  const sleepSectionRef = React.createRef();
  const nutritionRef = React.createRef();
  const calendarRef = React.createRef();
  const breathingRef = React.createRef();
  const activityBtnRef = React.createRef();
  const logoutBtnRef = React.createRef();
  
  const [userData, setUserData] = useState(JSON.parse(localStorage.getItem("accountData") || "{}"));
  const [userAvatar, setUserAvatar] = useState(localStorage.getItem("profileImage"));
  const nutritionData = JSON.parse(localStorage.getItem("nutritionTrackerData")) || {
    calories: 0, protein: 0, carbs: 0, fats: 0, water: 0
  };

  const maleGoals = { calories: 2500, protein: 150, carbs: 325, fats: 80, water: 3.7 };
  const femaleGoals = { calories: 1800, protein: 75, carbs: 250, fats: 60, water: 2.7 };
  const nutritionGoals =
    userData.sex === "Male" ? maleGoals : userData.sex === "Female" ? femaleGoals : maleGoals;

  const themeClass = userData.sex === "Male" ? "male-theme" : userData.sex === "Female" ? "female-theme" : "";
  const weight = userData.weight ? parseFloat(userData.weight) : 0;
  const heightM = userData.height ? userData.height / 100 : 0;

  let bmiValue = "--";
  if (heightM > 0 && weight > 0) {
    const rawBmi = weight / (heightM * heightM);
    bmiValue = rawBmi.toFixed(1);
  }

  let bmiClassification = "";
  if (bmiValue !== "--") {
    const numericBmi = parseFloat(bmiValue);
    if (numericBmi < 18.5) bmiClassification = "Underweight";
    else if (numericBmi < 25) bmiClassification = "Healthy Weight";
    else if (numericBmi < 30) bmiClassification = "Overweight";
    else if (numericBmi < 35) bmiClassification = "Class 1 Obesity";
    else if (numericBmi < 40) bmiClassification = "Class 2 Obesity";
    else bmiClassification = "Class 3 Obesity";
  }

  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const activityGoal = userData.activityLevel === "Active" ? 120 : 60;

  const [finalMoodLabel, setFinalMoodLabel] = useState("");

  useEffect(() => {
    const loadFromStorage = () => {
      setUserData(JSON.parse(localStorage.getItem("accountData") || "{}"));
      setUserAvatar(localStorage.getItem("profileImage"));
    };
  
    loadFromStorage(); // Load data immediately on component mount
  
    const syncStorage = (event) => {
      if (event.key === "accountData" || event.key === "profileImage") {
        loadFromStorage();
      }
    };
  
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setElapsedSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const formatMMSS = (secs) => {
    const min = String(Math.floor(secs / 60)).padStart(2, "0");
    const sec = String(secs % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

 const activityMinutes = elapsedSeconds / 60;

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = "en-US";

    setTimeout(() => {
      const micBtn = document.getElementById("mic-btn");
      if (micBtn) {
        micBtn.onclick = () => {
          recognition.start();
        };
      }
    }, 100);  // Slight delay to ensure DOM is ready

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      console.log("Heard:", transcript);

      if (transcript.includes("open dashboard")) {
        dashboardTopRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("check mood")) {
        moodSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("show sleep")) {
        sleepSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("open nutrition")) {
        nutritionRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("open calendar")) {
        calendarRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("start activity")) {
        activityBtnRef.current?.click();
      } else if (transcript.includes("stop activity")) {
        activityBtnRef.current?.click();
      } else if (transcript.includes("start breathing")) {
        breathingRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (transcript.includes("logout")) {
        const logoutButton = document.querySelector("#logout-button button");
        if (logoutButton) {
          logoutButton.click();
        } else {
          console.warn("Logout button not found.");
        }
      }
      else if (transcript.includes("contact us")) {
        window.location.href = "/contact.html";
      } else if (transcript.includes("open hospital")) {
        window.location.href = "/hospital-locator/index.html";
      } else if (transcript.includes("check symptoms")) {
        window.location.href = "/predict_dissease1.html";
      } else if (transcript.includes("enter nutrition")) {
        if (userData.sex === "Male") window.location.href = "/calorie_men.html";
        else if (userData.sex === "Female") window.location.href = "/calorie_women.html";
      } else if (transcript.includes("open tracker")) {
        if (userData.sex === "Male") window.location.href = "/exercise_tracker.html";
        else if (userData.sex === "Female") window.location.href = "/cycle_tracker.html";
      } else if (transcript.includes("open wellness") || transcript.includes("go to wellness")) {
        window.location.href = "/wellnessindex.html";
      } else if (transcript.includes("mental health") || transcript.includes("open mental health")) {
        window.location.href = "/mental/mental.html";
      } else if (transcript.includes("open account") || transcript.includes("go to account")) {
        navigate("/account");
      }
    };

    recognition.onerror = (e) => console.error("Speech Recognition Error:", e);
  }, [userData.sex]);

  return (
    <div className={`dashboard-container ${themeClass}`} ref={dashboardTopRef}>
      <aside className="sidebar">
        <div className="sidebar-content">
          <div className="logo">LifeSync</div>
 
          <div className="account-details">
            <div className="avatar-circle">
              <img src={userAvatar || defaultAvatar} alt="User Avatar" />
            </div>
            <Link to="/account" className="account-btn">Account</Link>
          </div>
 
          <nav className="nav-links">
            <a href="#dashboard" className="active">Dashboard</a>
 
            <div className="dropdown">
              <button className="dropdown-btn">Measurement & Tracking ▾</button>
              <div className="dropdown-content">
                {userData.sex === "Male" ? (
                  <>
                    <a href="/calorie_men.html">Calorie Tracker</a>
                    <a href="/exercise_tracker.html">Exercise Tracker</a>
                  </>
                ) : userData.sex === "Female" ? (
                  <>
                    <a href="/calorie_women.html">Calorie Tracker</a>
                    <a href="/cycle_tracker.html">Cycle Tracker</a>
                  </>
                ) : (
                  <p className="no-options">No trackers available</p>
                )}
              </div>
            </div>
 
            <a href="/wellnessindex.html">Wellness Centre</a>
            <div className="dropdown">
              <button className="dropdown-btn">Health Assistance ▾</button>
              <div className="dropdown-content">
                {userData.sex === "Male" ? (
                  <>
                    <a href="/hospital-locator/index.html">Hospitals Nearby</a>
                    <a href="/predict_dissease1.html">Symptoms Checker</a>
                  </>
                ) : userData.sex === "Female" ? (
                  <>
                    <a href="/hospital-locator/index.html">Hospitals Nearby</a>
                    <a href="/predict_dissease1.html">Symptoms Checker</a>
                  </>
                ) : (
                  <p className="no-options">No trackers available</p>
                )}
              </div>
            </div>
            <a href="/mental/mental.html">Mental Heath</a>
          </nav>
        </div>
 
        <div className="logout-section" id="logout-button">
        <button ref={logoutBtnRef} onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>Hi, {(userData.fullname || userData.name || "").trim() || "User"}</h2>
          <div style={{
            position: "fixed",
            top: "10px",
            right: "10px",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <div style={{
              backgroundColor: "#444",
              color: "#fff",
              padding: "5px 10px",
              borderRadius: "10px",
              marginBottom: "5px",
              fontSize: "12px"
            }}>
              Click me for voice navigation
            </div>
            <button id="mic-btn" style={{
              backgroundColor: "#2ecc71",
              border: "none",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)"
            }}>
              <i className="fas fa-microphone" style={{ fontSize: "20px", color: "#fff" }}></i>
            </button>
          </div>
        </header>

        <section className="stats-section">
        <div className="stat-card weight-card">
  <span style={{ fontWeight: "500" }}>Body Stats:</span>
  <span className="weight-3d">
    <br/>
    {(weight > 0 && userData.height > 0)
      ? `${weight} kg / ${userData.height} cm`
      : "-- kg / -- cm"}
  </span>
</div>

          <div className="stat-card bmi-card">
            <SemiCircleGauge
              label="BMI"
              value={parseFloat(bmiValue)}
              maxValue={50}
              unit=""
              colorFn={() => bmiColorFromValue(parseFloat(bmiValue))}
            />
            {bmiValue !== "--" && <div className="bmi-classification">{bmiClassification}</div>}
          </div>

          <div className="stat-card activity-card">
          <HeartProgress percentage={(elapsedSeconds / (activityGoal * 60)) * 100} />
            <div className="activity-info">
              {formatMMSS(elapsedSeconds)} / {activityGoal} mins
            </div>
            <button className="start-activity-btn" onClick={() => setIsRunning(!isRunning)} ref={activityBtnRef}>
              {isRunning ? "Stop Activity" : "Start Activity"}
            </button>
          </div>
        </section>

        <section className="nutrition-section" ref={nutritionRef}>
          <h3>Nutrition Summary</h3>
          <div className="nutrition-summary-box">
            <SemiCircleGauge label="Calories" value={nutritionData.calories} maxValue={nutritionGoals.calories} unit="" />
            <SemiCircleGauge label="Protein" value={nutritionData.protein} maxValue={nutritionGoals.protein} unit="g" />
            <SemiCircleGauge label="Carbs" value={nutritionData.carbs} maxValue={nutritionGoals.carbs} unit="g" />
            <SemiCircleGauge label="Fats" value={nutritionData.fats} maxValue={nutritionGoals.fats} unit="g" />
            <SemiCircleGauge label="Water" value={nutritionData.water} maxValue={nutritionGoals.water} unit="L" />
          </div>
        </section>

        <section className="mood-and-calendar-row" ref={moodSectionRef}>
            <div className="mood-section-wrapper">
             <h3>Mood Detection</h3>
            <MoodDetector onFinalMood={setFinalMoodLabel} />
        </div>
            <div className="calendar-section-wrapper" ref={calendarRef}>
              <CalendarTracker />
            </div>
        </section>

        <section className="sleep-energy-section" ref={sleepSectionRef}>
        <h3>Sleep & Energy</h3>
        <div className="sleep-energy-row-wrapper">
        <SleepEnergySection
            mood={finalMoodLabel}
            nutritionData={nutritionData}
            nutritionGoal={nutritionGoals.calories}
        />
        </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;