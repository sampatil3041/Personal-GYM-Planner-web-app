// Default Gym Routine Data Structure
const defaultRoutineData = [
  {
    day: "Day 1",
    focus: "Chest + Cardio",
    exercises: [
      { id: "d1_e1", name: "Warm-Up: Treadmill Walk", setsTarget: "10 min", notes: "Light pace warm-up walk", defaultSets: 1 },
      { id: "d1_e2", name: "Chest Press Machine", setsTarget: "3 x 12", notes: "Keep back flat against pad, push smoothly", defaultSets: 3 },
      { id: "d1_e3", name: "Pec Deck (Chest Fly)", setsTarget: "3 x 12", notes: "Adjust seat height so handles align with chest", defaultSets: 3 },
      { id: "d1_e4", name: "Push Ups", setsTarget: "3 x 8-10", notes: "Maintain neutral spine and straight body", defaultSets: 3 },
      { id: "d1_e5", name: "Cardio: Treadmill Incline Walk", setsTarget: "20 min", notes: "Set moderate incline and steady speed", defaultSets: 1 },
      { id: "d1_e6", name: "Core: Plank", setsTarget: "3 x 30 sec", notes: "Hold core tight and keep hips level", defaultSets: 3 }
    ]
  },
  {
    day: "Day 2",
    focus: "Back + Cardio",
    exercises: [
      { id: "d2_e1", name: "Lat Pulldown", setsTarget: "3 x 12", notes: "Pull bar towards upper chest, squeeze lats", defaultSets: 3 },
      { id: "d2_e2", name: "Seated Row Machine", setsTarget: "3 x 12", notes: "Keep chest up and pull towards torso", defaultSets: 3 },
      { id: "d2_e3", name: "Straight Arm Pulldown", setsTarget: "3 x 12", notes: "Keep arms extended, engage lats", defaultSets: 3 },
      { id: "d2_e4", name: "Cardio: Elliptical / Cycling", setsTarget: "20 min", notes: "Maintain steady cardio pace", defaultSets: 1 }
    ]
  },
  {
    day: "Day 3",
    focus: "Legs + Core",
    exercises: [
      { id: "d3_e1", name: "Leg Press", setsTarget: "4 x 15", notes: "Feet shoulder-width apart; don't lock knees", defaultSets: 4 },
      { id: "d3_e2", name: "Leg Extension", setsTarget: "3 x 15", notes: "Align knee joint with machine pivot", defaultSets: 3 },
      { id: "d3_e3", name: "Leg Curl", setsTarget: "3 x 15", notes: "Adjust thigh pad firmly and squeeze hamstrings", defaultSets: 3 },
      { id: "d3_e4", name: "Calf Raises", setsTarget: "3 x 20", notes: "Pause briefly at peak extension", defaultSets: 3 },
      { id: "d3_e5", name: "Crunches", setsTarget: "3 x 15", notes: "Exhale as you lift shoulders off floor", defaultSets: 3 },
      { id: "d3_e6", name: "Leg Raises", setsTarget: "3 x 12", notes: "Control lowering phase, avoid swinging", defaultSets: 3 }
    ]
  },
  {
    day: "Day 4",
    focus: "Shoulders + Arms",
    exercises: [
      { id: "d4_e1", name: "Shoulder Press Machine", setsTarget: "3 x 12", notes: "Adjust handles near shoulder height", defaultSets: 3 },
      { id: "d4_e2", name: "Dumbbell Lateral Raise", setsTarget: "3 x 12", notes: "Slight bend in elbows, raise to shoulder level", defaultSets: 3 },
      { id: "d4_e3", name: "Bicep Curl", setsTarget: "3 x 12", notes: "Keep elbows fixed near sides", defaultSets: 3 },
      { id: "d4_e4", name: "Tricep Pushdown", setsTarget: "3 x 12", notes: "Keep elbows tucked in, extend fully down", defaultSets: 3 },
      { id: "d4_e5", name: "Cardio: Treadmill Walk", setsTarget: "15 min", notes: "Brisk walking pace", defaultSets: 1 }
    ]
  },
  {
    day: "Day 5",
    focus: "Full Body + HIIT",
    exercises: [
      { id: "d5_e1", name: "Rowing Machine", setsTarget: "3 x 2 min", notes: "Drive with legs first, then pull with arms", defaultSets: 3 },
      { id: "d5_e2", name: "Bodyweight Squats", setsTarget: "3 x 15", notes: "Keep chest up and knees tracking over toes", defaultSets: 3 },
      { id: "d5_e3", name: "Battle Rope", setsTarget: "3 x 20 sec", notes: "Maintain athletic stance with fast waves", defaultSets: 3 },
      { id: "d5_e4", name: "Mountain Climbers", setsTarget: "3 x 20 sec", notes: "Keep hips down and drive knees forward", defaultSets: 3 },
      { id: "d5_e5", name: "Cardio: Treadmill", setsTarget: "15 min", notes: "Finish with steady cool-down walk", defaultSets: 1 }
    ]
  },
  {
    day: "Day 6",
    focus: "Cardio + Abs",
    exercises: [
      { id: "d6_e1", name: "Treadmill Walk / Light Jog", setsTarget: "25 min", notes: "Comfortable fat-burning pace", defaultSets: 1 },
      { id: "d6_e2", name: "Cycling", setsTarget: "15 min", notes: "Moderate resistance", defaultSets: 1 },
      { id: "d6_e3", name: "Plank", setsTarget: "3 x 40 sec", notes: "Keep glutes and core engaged", defaultSets: 3 },
      { id: "d6_e4", name: "Bicycle Crunch", setsTarget: "3 x 15", notes: "Touch opposite elbow to knee slowly", defaultSets: 3 }
    ]
  },
  {
    day: "Day 7",
    focus: "Rest Day",
    exercises: [
      { id: "d7_e1", name: "Rest & Recovery Check-In", setsTarget: "Full Day", notes: "Hydrate, light stretching, and get 7+ hours sleep", defaultSets: 1 }
    ]
  }
];

// App State
let routineData = JSON.parse(localStorage.getItem('gym_routine_data')) || defaultRoutineData;
let activeDayIndex = 0;
let selectedExercise = null;
let currentAnalyticsView = 'daywise';

// LocalStorage Persistence
let savedImages = JSON.parse(localStorage.getItem('gym_routine_images') || '{}');
let exerciseLogs = JSON.parse(localStorage.getItem('gym_exercise_logs') || '{}');
let weightLogs = JSON.parse(localStorage.getItem('gym_weight_logs') || '[]');
let userProfile = JSON.parse(localStorage.getItem('gym_user_profile') || '{"name": "Athlete"}');

// DOM Elements
const navWorkoutsBtn = document.getElementById('navWorkoutsBtn');
const navAnalyticsBtn = document.getElementById('navAnalyticsBtn');
const workoutsTab = document.getElementById('workoutsTab');
const analyticsTab = document.getElementById('analyticsTab');

const daysView = document.getElementById('daysView');
const exercisesView = document.getElementById('exercisesView');
const daysGrid = document.getElementById('daysGrid');
const backToDaysBtn = document.getElementById('backToDaysBtn');
const currentDayBadge = document.getElementById('currentDayBadge');
const currentDayFocus = document.getElementById('currentDayFocus');
const exerciseList = document.getElementById('exerciseList');
const dayProgressBarFill = document.getElementById('dayProgressBarFill');
const dayProgressPct = document.getElementById('dayProgressPct');

const greetingTitle = document.getElementById('greetingTitle');
const todayDateSub = document.getElementById('todayDateSub');
const profileToggleBtn = document.getElementById('profileToggleBtn');
const userModalOverlay = document.getElementById('userModalOverlay');
const closeUserModal = document.getElementById('closeUserModal');
const userNameInput = document.getElementById('userNameInput');
const saveUserBtn = document.getElementById('saveUserBtn');

const addExerciseModalOverlay = document.getElementById('addExerciseModalOverlay');
const openAddExerciseModalBtn = document.getElementById('openAddExerciseModalBtn');
const closeAddExModal = document.getElementById('closeAddExModal');
const newExName = document.getElementById('newExName');
const newExTarget = document.getElementById('newExTarget');
const newExNotes = document.getElementById('newExNotes');
const saveNewExerciseBtn = document.getElementById('saveNewExerciseBtn');

const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const saveModalBtn = document.getElementById('saveModalBtn');
const modalExerciseTitle = document.getElementById('modalExerciseTitle');
const modalExerciseNotes = document.getElementById('modalExerciseNotes');
const imagePreview = document.getElementById('imagePreview');
const imageInput = document.getElementById('imageInput');

const setsList = document.getElementById('setsList');
const addSetBtn = document.getElementById('addSetBtn');
const removeSetBtn = document.getElementById('removeSetBtn');

const weightDateInput = document.getElementById('weightDateInput');
const weightValInput = document.getElementById('weightValInput');
const saveWeightBtn = document.getElementById('saveWeightBtn');
const weightChart = document.getElementById('weightChart');
const weightLogList = document.getElementById('weightLogList');
const viewDaywiseBtn = document.getElementById('viewDaywiseBtn');
const viewWeekwiseBtn = document.getElementById('viewWeekwiseBtn');

// Initialize Dynamic Greeting & Time
function updateGreeting() {
  const now = new Date();
  const hour = now.getHours();
  let timeSalutation = "Good Morning";

  if (hour >= 12 && hour < 17) {
    timeSalutation = "Good Afternoon";
  } else if (hour >= 17) {
    timeSalutation = "Good Evening";
  }

  const name = userProfile.name || "Athlete";
  greetingTitle.innerText = `${timeSalutation}, ${name}! 🔥`;

  const dateOptions = { weekday: 'long', month: 'short', day: 'numeric' };
  todayDateSub.innerText = `${now.toLocaleDateString('en-US', dateOptions)} • Let's crush today's goals!`;
}

// User Profile Handlers
profileToggleBtn.onclick = () => {
  userNameInput.value = userProfile.name || '';
  userModalOverlay.classList.add('active');
};

closeUserModal.onclick = () => userModalOverlay.classList.remove('active');

saveUserBtn.onclick = () => {
  const nameVal = userNameInput.value.trim();
  if (nameVal) {
    userProfile.name = nameVal;
    localStorage.setItem('gym_user_profile', JSON.stringify(userProfile));
    updateGreeting();
    userModalOverlay.classList.remove('active');
  }
};

// Navigation Tabs
navWorkoutsBtn.onclick = () => {
  navWorkoutsBtn.classList.add('active');
  navAnalyticsBtn.classList.remove('active');
  workoutsTab.classList.remove('hidden');
  analyticsTab.classList.add('hidden');
};

navAnalyticsBtn.onclick = () => {
  navAnalyticsBtn.classList.add('active');
  navWorkoutsBtn.classList.remove('active');
  analyticsTab.classList.remove('hidden');
  workoutsTab.classList.add('hidden');
  renderWeightAnalytics();
};

// Set Today Date Into Input
weightDateInput.value = new Date().toISOString().split('T')[0];

// Render Landing View (Days Split Grid)
function renderDaysView() {
  daysGrid.innerHTML = '';
  routineData.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'day-card';
    card.innerHTML = `
      <div>
        <h3>${item.day}</h3>
        <p>${item.focus}</p>
      </div>
      <span class="badge">${item.exercises.length} Ex</span>
    `;
    card.onclick = () => openDayExercises(idx);
    daysGrid.appendChild(card);
  });
}

// Open Specific Day View
function openDayExercises(dayIndex) {
  activeDayIndex = dayIndex;
  const currentPlan = routineData[dayIndex];
  
  currentDayBadge.innerText = currentPlan.day;
  currentDayFocus.innerText = currentPlan.focus;
  
  renderExercisesList();

  daysView.classList.add('hidden');
  exercisesView.classList.remove('hidden');
}

// Render Exercise List & Progress Bar
function renderExercisesList() {
  const currentPlan = routineData[activeDayIndex];
  exerciseList.innerHTML = '';

  let totalSets = 0;
  let completedSets = 0;

  currentPlan.exercises.forEach((ex, exIndex) => {
    const hasImg = savedImages[ex.id] ? '📷 ' : '';
    const item = document.createElement('div');
    item.className = 'exercise-item';

    item.innerHTML = `
      <div class="exercise-left">
        <div class="exercise-title">${hasImg}${ex.name}</div>
        <div class="exercise-sub">${ex.notes}</div>
      </div>
      <div class="exercise-actions">
        <span class="badge">${ex.setsTarget}</span>
        <button class="delete-btn" title="Delete Exercise" data-index="${exIndex}">🗑️</button>
      </div>
    `;

    // Click on item opens modal (except delete button)
    item.onclick = (e) => {
      if (e.target.classList.contains('delete-btn')) return;
      openExerciseModal(ex);
    };

    // Delete exercise logic
    const deleteBtn = item.querySelector('.delete-btn');
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      if (confirm(`Delete "${ex.name}" from ${currentPlan.day}?`)) {
        currentPlan.exercises.splice(exIndex, 1);
        saveRoutineData();
        renderExercisesList();
        renderDaysView();
      }
    };

    exerciseList.appendChild(item);

    // Track Per-Day Set Progress
    const logs = exerciseLogs[ex.id] || [];
    logs.forEach(s => {
      totalSets++;
      if (s.done) completedSets++;
    });
  });

  // Update Progress Bar Percentage
  const progressPct = totalSets === 0 ? 0 : Math.round((completedSets / totalSets) * 100);
  dayProgressBarFill.style.width = `${progressPct}%`;
  dayProgressPct.innerText = `${progressPct}%`;
}

// Add Custom Exercise Logic
openAddExerciseModalBtn.onclick = () => addExerciseModalOverlay.classList.add('active');
closeAddExModal.onclick = () => addExerciseModalOverlay.classList.remove('active');

saveNewExerciseBtn.onclick = () => {
  const name = newExName.value.trim();
  const target = newExTarget.value.trim() || '3 x 12';
  const notes = newExNotes.value.trim() || 'Custom exercise';

  if (!name) {
    alert("Please enter an exercise name!");
    return;
  }

  const newId = `custom_${Date.now()}`;
  routineData[activeDayIndex].exercises.push({
    id: newId,
    name: name,
    setsTarget: target,
    notes: notes,
    defaultSets: 3
  });

  saveRoutineData();
  renderExercisesList();
  renderDaysView();

  newExName.value = '';
  newExTarget.value = '';
  newExNotes.value = '';
  addExerciseModalOverlay.classList.remove('active');
};

function saveRoutineData() {
  localStorage.setItem('gym_routine_data', JSON.stringify(routineData));
}

// Exercise Modal & Set Tracker Logic
function openExerciseModal(exercise) {
  selectedExercise = exercise;
  modalExerciseTitle.innerText = exercise.name;
  modalExerciseNotes.innerText = `Target: ${exercise.setsTarget} | ${exercise.notes}`;

  if (savedImages[exercise.id]) {
    imagePreview.innerHTML = `<img src="${savedImages[exercise.id]}" alt="${exercise.name}" />`;
  } else {
    imagePreview.innerHTML = `<span>No Machine Image Uploaded</span>`;
  }

  if (!exerciseLogs[exercise.id]) {
    exerciseLogs[exercise.id] = [];
    const count = exercise.defaultSets || 3;
    for (let i = 0; i < count; i++) {
      exerciseLogs[exercise.id].push({ weight: '', done: false });
    }
  }

  renderSetsRows();
  modalOverlay.classList.add('active');
}

function renderSetsRows() {
  setsList.innerHTML = '';
  const currentSets = exerciseLogs[selectedExercise.id];

  currentSets.forEach((setData, index) => {
    const row = document.createElement('div');
    row.className = 'set-row';
    row.innerHTML = `
      <span style="width: 48px; font-weight:600;">Set ${index + 1}:</span>
      <input type="number" class="weight-input" placeholder="0" value="${setData.weight}" data-index="${index}" /> kg
      <label style="margin-left: auto; display: flex; align-items: center; gap: 6px; cursor:pointer;">
        <input type="checkbox" class="set-checkbox" ${setData.done ? 'checked' : ''} data-index="${index}" /> Done
      </label>
    `;

    const weightInput = row.querySelector('.weight-input');
    weightInput.addEventListener('input', (e) => {
      exerciseLogs[selectedExercise.id][index].weight = e.target.value;
      saveLogs();
    });

    const checkbox = row.querySelector('.set-checkbox');
    checkbox.addEventListener('change', (e) => {
      exerciseLogs[selectedExercise.id][index].done = e.target.checked;
      saveLogs();
      renderExercisesList(); // Update day progress bar
    });

    setsList.appendChild(row);
  });
}

addSetBtn.onclick = () => {
  if (selectedExercise) {
    exerciseLogs[selectedExercise.id].push({ weight: '', done: false });
    saveLogs();
    renderSetsRows();
    renderExercisesList();
  }
};

removeSetBtn.onclick = () => {
  if (selectedExercise && exerciseLogs[selectedExercise.id].length > 1) {
    exerciseLogs[selectedExercise.id].pop();
    saveLogs();
    renderSetsRows();
    renderExercisesList();
  }
};

function saveLogs() {
  localStorage.setItem('gym_exercise_logs', JSON.stringify(exerciseLogs));
}

// Image Upload Handler
imageInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file && selectedExercise) {
    const reader = new FileReader();
    reader.onload = function(event) {
      const imageData = event.target.result;
      savedImages[selectedExercise.id] = imageData;
      localStorage.setItem('gym_routine_images', JSON.stringify(savedImages));
      imagePreview.innerHTML = `<img src="${imageData}" alt="${selectedExercise.name}" />`;
      renderExercisesList();
    };
    reader.readAsDataURL(file);
  }
});

// Weight Analytics Logic
saveWeightBtn.onclick = () => {
  const dateVal = weightDateInput.value;
  const weightVal = parseFloat(weightValInput.value);

  if (!dateVal || isNaN(weightVal)) {
    alert("Please select a valid date and enter your weight!");
    return;
  }

  const existingIdx = weightLogs.findIndex(item => item.date === dateVal);
  if (existingIdx >= 0) {
    weightLogs[existingIdx].weight = weightVal;
  } else {
    weightLogs.push({ date: dateVal, weight: weightVal });
  }

  weightLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  localStorage.setItem('gym_weight_logs', JSON.stringify(weightLogs));

  weightValInput.value = '';
  renderWeightAnalytics();
};

viewDaywiseBtn.onclick = () => {
  currentAnalyticsView = 'daywise';
  viewDaywiseBtn.classList.add('active');
  viewWeekwiseBtn.classList.remove('active');
  renderWeightAnalytics();
};

viewWeekwiseBtn.onclick = () => {
  currentAnalyticsView = 'weekwise';
  viewWeekwiseBtn.classList.add('active');
  viewDaywiseBtn.classList.remove('active');
  renderWeightAnalytics();
};

function renderWeightAnalytics() {
  weightChart.innerHTML = '';
  weightLogList.innerHTML = '';

  if (weightLogs.length === 0) {
    weightChart.innerHTML = `<span style="color:#a7f3d0; opacity:0.6; font-size:0.8rem; width:100%; text-align:center;">No weight logs recorded yet.</span>`;
    return;
  }

  let displayData = [];

  if (currentAnalyticsView === 'daywise') {
    displayData = weightLogs.map(item => ({
      label: item.date.slice(5),
      weight: item.weight,
      fullDate: item.date
    }));
  } else {
    const weeks = {};
    weightLogs.forEach((item, idx) => {
      const weekNum = `Week ${Math.floor(idx / 7) + 1}`;
      if (!weeks[weekNum]) weeks[weekNum] = [];
      weeks[weekNum].push(item.weight);
    });

    for (const week in weeks) {
      const avg = (weeks[week].reduce((a, b) => a + b, 0) / weeks[week].length).toFixed(1);
      displayData.push({
        label: week,
        weight: parseFloat(avg),
        fullDate: `${weeks[week].length} entries`
      });
    }
  }

  const weightsArr = displayData.map(d => d.weight);
  const maxW = Math.max(...weightsArr, 100);

  displayData.forEach(item => {
    const heightPercent = Math.max(15, Math.round((item.weight / maxW) * 100));
    const barWrapper = document.createElement('div');
    barWrapper.className = 'chart-bar-wrapper';
    barWrapper.innerHTML = `
      <span class="chart-val">${item.weight}</span>
      <div class="chart-bar" style="height: ${heightPercent}%;"></div>
      <span class="chart-label">${item.label}</span>
    `;
    weightChart.appendChild(barWrapper);

    const row = document.createElement('div');
    row.className = 'log-row';
    row.innerHTML = `
      <span>${item.fullDate || item.label}</span>
      <strong>${item.weight} kg</strong>
    `;
    weightLogList.appendChild(row);
  });
}

// Handlers
closeModal.onclick = () => modalOverlay.classList.remove('active');
saveModalBtn.onclick = () => modalOverlay.classList.remove('active');
modalOverlay.onclick = (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('active');
};

backToDaysBtn.onclick = () => {
  exercisesView.classList.add('hidden');
  daysView.classList.remove('hidden');
};

// Initialize App
updateGreeting();
renderDaysView();