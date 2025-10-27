// Define default maximum daily values
const defaultMaxValues = {
    calories: 1800,
    protein: 75,
    carbs: 250,
    fats: 60,
    water: 2.7
  };
  
  // Maximum daily values (can be customized)
  let maxValues = { ...defaultMaxValues };
  
  // Current daily totals
  let dailyTotals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    water: 0
  };
  
  // Track completed metrics to avoid duplicate confetti
  let completedMetrics = {
    calories: false,
    protein: false,
    carbs: false,
    fats: false,
    water: false
  };
  
  // Settings modal functionality
  let isCustomGoals = false;
  
  // Set the correct dasharray values for SVG circles
  function setDashArrays() {
    // Main rings (radius 90)
    const largeCircumference = 2 * Math.PI * 90;
    const smallCircumference = 2 * Math.PI * 70;
    
    // Set large rings
    const largeRings = ['calories-progress', 'water-progress'];
    largeRings.forEach(id => {
      const ring = document.getElementById(id);
      ring.style.strokeDasharray = largeCircumference;
      ring.style.strokeDashoffset = largeCircumference;
    });
    
    // Set small rings
    const smallRings = ['protein-progress', 'carbs-progress', 'fats-progress'];
    smallRings.forEach(id => {
      const ring = document.getElementById(id);
      ring.style.strokeDasharray = smallCircumference;
      ring.style.strokeDashoffset = smallCircumference;
    });
  }
  
  // Update ring progress with color transition and trigger confetti if needed
  function updateRingProgress(ringId, percentage, metricName) {
    const ring = document.getElementById(ringId);
    const radius = parseFloat(ring.getAttribute('r'));
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100 * circumference);
    ring.style.strokeDashoffset = offset;
    
    // Update color based on progress
    if (percentage >= 100) {
      ring.style.stroke = '#2ecc71'; // Green for complete
      
      // Check if this is a newly completed metric
      if (metricName && !completedMetrics[metricName]) {
        completedMetrics[metricName] = true;
        triggerMiniConfetti(ringId);
        
        // Check if all metrics are complete
        checkAllComplete();
      }
    }else{
        ring.style.stroke = '#2ecc71'; // Green color 
    }
  }
  
  // Trigger mini confetti from a specific ring
  function triggerMiniConfetti(ringId) {
    const ring = document.getElementById(ringId);
    const rect = ring.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: {
        x: x / window.innerWidth,
        y: y / window.innerHeight
      },
      colors: ['#f39c12', '#2ecc71', '#3498db', '#9b59b6', '#f1c40f'],
      zIndex: 1000,
      disableForReducedMotion: true
    });
    
    // Play a small success sound
    playSound('success-small');
  }
  
  // Check if all metrics are complete and trigger large confetti if so
  function checkAllComplete() {
    const allComplete = Object.values(completedMetrics).every(complete => complete);
    
    if (allComplete) {
      setTimeout(() => {
        triggerLargeConfetti();
      }, 500); // Slight delay for dramatic effect
    }
  }
  
  // Trigger large confetti celebration
  function triggerLargeConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;
  
    // Play the big success sound
    playSound('success-big');
    
    // First big burst
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#f39c12', '#2ecc71', '#3498db', '#9b59b6', '#f1c40f'],
      zIndex: 1000,
      disableForReducedMotion: true
    });
    
    // Confetti cannon left and right
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 50,
        origin: { x: 0 },
        colors: ['#f39c12', '#2ecc71', '#3498db'],
        zIndex: 1000,
        disableForReducedMotion: true
      });
      
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 50,
        origin: { x: 1 },
        colors: ['#9b59b6', '#f1c40f', '#e74c3c'],
        zIndex: 1000,
        disableForReducedMotion: true
      });
    }, 250);
    
    // Show congratulations message
    showCompletionMessage();
  }
  
  // Simple sound player function
  function playSound(type) {
    // Create a simple tone using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      if (type === 'success-small') {
        oscillator.type = 'sine';
        oscillator.frequency.value = 523.25; // C5
        gainNode.gain.value = 0.1;
        oscillator.start();
        
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
        setTimeout(() => {
          oscillator.stop();
        }, 500);
      } else if (type === 'success-big') {
        oscillator.type = 'sine';
        oscillator.frequency.value = 523.25; // C5
        gainNode.gain.value = 0.1;
        oscillator.start();
        
        // Play a little melody
        setTimeout(() => {
          oscillator.frequency.value = 659.25; // E5
        }, 150);
        
        setTimeout(() => {
          oscillator.frequency.value = 783.99; // G5
        }, 300);
        
        setTimeout(() => {
          oscillator.frequency.value = 1046.50; // C6
        }, 450);
        
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
        setTimeout(() => {
          oscillator.stop();
        }, 800);
      }
    } catch (e) {
      console.log("Audio not supported");
    }
  }
  
  // Show a congratulations message
  function showCompletionMessage() {
    // Create a modal element if it doesn't exist
    let completionModal = document.getElementById('completion-modal');
    
    if (!completionModal) {
      completionModal = document.createElement('div');
      completionModal.id = 'completion-modal';
      completionModal.className = 'modal';
      
      const modalContent = document.createElement('div');
      modalContent.className = 'modal-content completion-modal-content';
      
      modalContent.innerHTML = `
        <div class="modal-header">
          <h3>Congratulations! 🎉</h3>
          <span class="close-modal" onclick="closeCompletionModal()">&times;</span>
        </div>
        <div class="completion-message">
          <p>You've reached all your nutrition and hydration goals for today!</p>
          <div class="trophy-icon">
            <i class="fas fa-trophy"></i>
          </div>
        </div>
        <div class="modal-footer">
          <button id="close-completion-btn" onclick="closeCompletionModal()">
            Continue Tracking
          </button>
        </div>
      `;
      
      completionModal.appendChild(modalContent);
      document.body.appendChild(completionModal);
    }
    
    // Show the modal
    completionModal.style.display = 'block';
  }
  
  // Close the completion modal
  function closeCompletionModal() {
    const modal = document.getElementById('completion-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }
  
  // Update nutrition tracker with new values
  function updateTracker() {
    // Get input values
    const caloriesInput = parseFloat(document.getElementById('calories-input').value) || 0;
    const proteinInput = parseFloat(document.getElementById('protein-input').value) || 0;
    const carbsInput = parseFloat(document.getElementById('carbs-input').value) || 0;
    const fatsInput = parseFloat(document.getElementById('fats-input').value) || 0;
    
    // Validate inputs (ensure they're not negative)
    if (caloriesInput < 0 || proteinInput < 0 || carbsInput < 0 || fatsInput < 0) {
      shakeInputs();
      return;
    }
    
    // Only update if at least one value was entered
    if (caloriesInput > 0 || proteinInput > 0 || carbsInput > 0 || fatsInput > 0) {
      // Add to daily totals
      dailyTotals.calories += caloriesInput;
      dailyTotals.protein += proteinInput;
      dailyTotals.carbs += carbsInput;
      dailyTotals.fats += fatsInput;
      
      // Save to localStorage
      saveDailyTotals();
      
      // Update display values and progress
      updateDisplayValues();
      updateAllProgress();
      
      // Clear inputs
      clearInputs();
      
      // Button animation
      addButtonAnimation('add-btn');
    } else {
      shakeInputs();
    }
  }
  
  // Update water tracker
  function updateWaterTracker() {
    // Get input value
    const waterInput = parseFloat(document.getElementById('water-input').value) || 0;
    
    // Validate input
    if (waterInput <= 0) {
      shakeWaterInput();
      return;
    }
    
    // Add to daily total
    dailyTotals.water += waterInput;
    
    // Save to localStorage
    saveDailyTotals();
    
    // Update display value and progress
    updateDisplayValues();
    updateWaterProgress();
    
    // Clear input
    document.getElementById('water-input').value = '';
    document.getElementById('water-input').classList.remove('has-value');
    
    // Button animation
    addButtonAnimation('add-water-btn');
  }
  
  // Update all progress rings
  function updateAllProgress() {
    // Calculate percentages (capped at 100%)
    const caloriesPercentage = Math.min(100, (dailyTotals.calories / maxValues.calories * 100));
    const proteinPercentage = Math.min(100, (dailyTotals.protein / maxValues.protein * 100));
    const carbsPercentage = Math.min(100, (dailyTotals.carbs / maxValues.carbs * 100));
    const fatsPercentage = Math.min(100, (dailyTotals.fats / maxValues.fats * 100));
    const waterPercentage = Math.min(100, (dailyTotals.water / maxValues.water * 100));
    
    // Update ring progress with metric names
    updateRingProgress('calories-progress', caloriesPercentage, 'calories');
    updateRingProgress('protein-progress', proteinPercentage, 'protein');
    updateRingProgress('carbs-progress', carbsPercentage, 'carbs');
    updateRingProgress('fats-progress', fatsPercentage, 'fats');
    updateRingProgress('water-progress', waterPercentage, 'water');
  }
  
  // Update just water progress
  function updateWaterProgress() {
    const waterPercentage = Math.min(100, (dailyTotals.water / maxValues.water * 100));
    updateRingProgress('water-progress', waterPercentage, 'water');
  }
  
  // Update display values
  function updateDisplayValues() {
    document.getElementById('calories').textContent = Math.round(dailyTotals.calories);
    document.getElementById('protein').textContent = dailyTotals.protein.toFixed(1) + 'g';
    document.getElementById('carbs').textContent = dailyTotals.carbs.toFixed(1) + 'g';
    document.getElementById('fats').textContent = dailyTotals.fats.toFixed(1) + 'g';
    document.getElementById('water').textContent = dailyTotals.water.toFixed(1);
  }
  
  // Save daily totals to localStorage
  function saveDailyTotals() {
    localStorage.setItem('nutritionTrackerData', JSON.stringify(dailyTotals));
  }
  
  // Clear all input fields
  function clearInputs() {
    document.getElementById('calories-input').value = '';
    document.getElementById('protein-input').value = '';
    document.getElementById('carbs-input').value = '';
    document.getElementById('fats-input').value = '';
    
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
      input.classList.remove('has-value');
    });
  }
  
  // Reset tracker to zero
  function resetTracker() {
    // Reset daily totals
    dailyTotals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      water: 0
    };
    
    // Reset completed metrics
    completedMetrics = {
      calories: false,
      protein: false,
      carbs: false,
      fats: false,
      water: false
    };
    
    // Save to localStorage
    saveDailyTotals();
    
    // Update display values
    updateDisplayValues();
    
    // Reset progress rings
    updateRingProgress('calories-progress', 0);
    updateRingProgress('protein-progress', 0);
    updateRingProgress('carbs-progress', 0);
    updateRingProgress('fats-progress', 0);
    updateRingProgress('water-progress', 0);
    
    // Reset button animation
    addButtonAnimation('reset-btn');
  }
  
  // Add button animation
  function addButtonAnimation(buttonId) {
    const button = document.getElementById(buttonId);
    button.classList.add('added');
    
    setTimeout(() => {
      button.classList.remove('added');
    }, 500);
  }
  
  // Shake inputs when validation fails
  function shakeInputs() {
    const inputPanel = document.querySelector('.inputs-row');
    inputPanel.classList.add('shake');
    
    setTimeout(() => {
      inputPanel.classList.remove('shake');
    }, 500);
  }
  
  // Shake water input when validation fails
  function shakeWaterInput() {
    const waterInput = document.querySelector('.water-input');
    waterInput.classList.add('shake');
    
    setTimeout(() => {
      waterInput.classList.remove('shake');
    }, 500);
  }
  
  // Setup input validation and styling
  function setupInputValidation() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
      // Add has-value class when input has a value
      input.addEventListener('input', function() {
        if (this.value.trim() !== '') {
          this.classList.add('has-value');
        } else {
          this.classList.remove('has-value');
        }
      });
      
      // Allow only numbers and decimal point
      input.addEventListener('keypress', function(e) {
        const charCode = e.which ? e.which : e.keyCode;
        
        // Allow only numbers (0-9) and decimal point
        if (charCode !== 46 && (charCode < 48 || charCode > 57)) {
          e.preventDefault();
          return false;
        }
        
        // Allow only one decimal point
        if (charCode === 46 && this.value.indexOf('.') !== -1) {
          e.preventDefault();
          return false;
        }
      });
    });
    
    // Add enter key support for inputs
    const nutritionInputs = ['calories-input', 'protein-input', 'carbs-input', 'fats-input'];
    nutritionInputs.forEach(inputId => {
      document.getElementById(inputId).addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          updateTracker();
        }
      });
    });
    
    document.getElementById('water-input').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        updateWaterTracker();
      }
    });
  }
  
  // Initialize the tracker
  function initTracker() {
    // Load confetti library
    loadConfettiLibrary();
    
    // Set the correct dasharray values for the SVG circles
    setDashArrays();
    
    // Initialize progress rings to 0%
    updateRingProgress('calories-progress', 0);
    updateRingProgress('protein-progress', 0);
    updateRingProgress('carbs-progress', 0);
    updateRingProgress('fats-progress', 0);
    updateRingProgress('water-progress', 0);
    
    // Load saved goals if available
    loadSavedGoals();
    
    // Check if there's saved data in localStorage
    const savedData = localStorage.getItem('nutritionTrackerData');
    if (savedData) {
      dailyTotals = JSON.parse(savedData);
      
      // Initialize completed metrics based on loaded data
      completedMetrics.calories = dailyTotals.calories >= maxValues.calories;
      completedMetrics.protein = dailyTotals.protein >= maxValues.protein;
      completedMetrics.carbs = dailyTotals.carbs >= maxValues.carbs;
      completedMetrics.fats = dailyTotals.fats >= maxValues.fats;
      completedMetrics.water = dailyTotals.water >= maxValues.water;
      
      updateDisplayValues();
      updateAllProgress();
    }
    
    // Update displayed targets
    updateTargetDisplays();
    
    // Set up input validation
    setupInputValidation();
    
    // Initialize goals form values
    updateGoalsForm();
    
    // Add completion modal styles
    addCompletionModalStyles();
  }
  
  // Load confetti library
  function loadConfettiLibrary() {
    if (typeof confetti === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/canvas-confetti/1.6.0/confetti.browser.min.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }
  
  // Add completion modal styles
  function addCompletionModalStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = `
      .completion-modal-content {
        text-align: center;
        padding: 2rem;
      }
      
      .completion-message {
        margin: 1.5rem 0;
      }
      
      .completion-message p {
        font-size: 1.1rem;
        color: #f4f4f9;
        margin-bottom: 1.5rem;
      }
      
      .trophy-icon {
        font-size: 4rem;
        color: #f1c40f;
        margin-bottom: 1rem;
        animation: pulse 2s infinite;
        text-shadow: 0 0 20px rgba(241, 196, 15, 0.6);
      }
      
      @keyframes pulse {
        0% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.1);
        }
        100% {
          transform: scale(1);
        }
      }
      
      #close-completion-btn {
        background-color: #2ecc71;
        padding: 0.8rem 1.5rem;
        font-size: 1rem;
      }
      
      #close-completion-btn:hover {
        background-color: #27ae60;
      }
    `;
    document.head.appendChild(styleEl);
  }
  
  // Load saved goals from localStorage
  function loadSavedGoals() {
    const savedGoals = localStorage.getItem('nutritionTrackerGoals');
    const savedGoalType = localStorage.getItem('nutritionTrackerGoalType');
    
    if (savedGoals) {
      maxValues = JSON.parse(savedGoals);
    }
    
    if (savedGoalType) {
      isCustomGoals = savedGoalType === 'custom';
    }
  }
  
  // Toggle settings modal
  function toggleSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (modal.style.display === 'block') {
      modal.style.display = 'none';
    } else {
      modal.style.display = 'block';
      updateGoalsForm();
    }
  }
  
  // Update goals form with current values
  function updateGoalsForm() {
    document.getElementById('calories-goal').value = maxValues.calories;
    document.getElementById('protein-goal').value = maxValues.protein;
    document.getElementById('carbs-goal').value = maxValues.carbs;
    document.getElementById('fats-goal').value = maxValues.fats;
    document.getElementById('water-goal').value = maxValues.water;
    
    // Update button states
    const defaultBtn = document.getElementById('default-goals-btn');
    const customBtn = document.getElementById('custom-goals-btn');
    
    if (isCustomGoals) {
      defaultBtn.classList.remove('active');
      customBtn.classList.add('active');
      enableGoalsInputs();
    } else {
      defaultBtn.classList.add('active');
      customBtn.classList.remove('active');
      disableGoalsInputs();
    }
  }
  
  // Enable or disable input fields based on goal type
  function enableGoalsInputs() {
    const inputs = document.querySelectorAll('.goal-input-group input');
    inputs.forEach(input => {
      input.disabled = false;
    });
  }
  
  function disableGoalsInputs() {
    const inputs = document.querySelectorAll('.goal-input-group input');
    inputs.forEach(input => {
      input.disabled = true;
    });
  }
  
  // Select goal type (default or custom)
  function selectGoalType(type) {
    isCustomGoals = type === 'custom';
    
    // Update button states
    document.getElementById('default-goals-btn').classList.toggle('active', !isCustomGoals);
    document.getElementById('custom-goals-btn').classList.toggle('active', isCustomGoals);
    
    if (isCustomGoals) {
      enableGoalsInputs();
    } else {
      disableGoalsInputs();
      // Set values back to default
      document.getElementById('calories-goal').value = defaultMaxValues.calories;
      document.getElementById('protein-goal').value = defaultMaxValues.protein;
      document.getElementById('carbs-goal').value = defaultMaxValues.carbs;
      document.getElementById('fats-goal').value = defaultMaxValues.fats;
      document.getElementById('water-goal').value = defaultMaxValues.water;
    }
  }
  
  // Save goals
  function saveGoals() {
    if (isCustomGoals) {
      // Get values from form
      const caloriesGoal = parseFloat(document.getElementById('calories-goal').value) || defaultMaxValues.calories;
      const proteinGoal = parseFloat(document.getElementById('protein-goal').value) || defaultMaxValues.protein;
      const carbsGoal = parseFloat(document.getElementById('carbs-goal').value) || defaultMaxValues.carbs;
      const fatsGoal = parseFloat(document.getElementById('fats-goal').value) || defaultMaxValues.fats;
      const waterGoal = parseFloat(document.getElementById('water-goal').value) || defaultMaxValues.water;
      
      // Update maxValues
      maxValues = {
        calories: caloriesGoal,
        protein: proteinGoal,
        carbs: carbsGoal,
        fats: fatsGoal,
        water: waterGoal
      };
    } else {
      // Use default values
      maxValues = { ...defaultMaxValues };
    }
    
    // Reset completed metrics when goals change
    completedMetrics = {
      calories: dailyTotals.calories >= maxValues.calories,
      protein: dailyTotals.protein >= maxValues.protein,
      carbs: dailyTotals.carbs >= maxValues.carbs,
      fats: dailyTotals.fats >= maxValues.fats,
      water: dailyTotals.water >= maxValues.water
    };
    
    // Save to localStorage
    localStorage.setItem('nutritionTrackerGoals', JSON.stringify(maxValues));
    localStorage.setItem('nutritionTrackerGoalType', isCustomGoals ? 'custom' : 'default');
    
    // Update displays
    updateTargetDisplays();
    updateAllProgress();
    
    // Close modal with animation
    const saveBtn = document.getElementById('save-goals-btn');
    saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
    
    setTimeout(() => {
      saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Goals';
      toggleSettingsModal();
    }, 1000);
  }
  
  // Reset goals to default
  function resetGoals() {
    // Set to default values and mode
    maxValues = { ...defaultMaxValues };
    isCustomGoals = false;
    
    // Reset completed metrics when goals change
    completedMetrics = {
      calories: dailyTotals.calories >= maxValues.calories,
      protein: dailyTotals.protein >= maxValues.protein,
      carbs: dailyTotals.carbs >= maxValues.carbs,
      fats: dailyTotals.fats >= maxValues.fats,
      water: dailyTotals.water >= maxValues.water
    };
    
    // Update form
    updateGoalsForm();
    
    // Save to localStorage
    localStorage.setItem('nutritionTrackerGoals', JSON.stringify(maxValues));
    localStorage.setItem('nutritionTrackerGoalType', 'default');
    
    // Update displays
    updateTargetDisplays();
    updateAllProgress();
    
    // Animation
    const resetBtn = document.getElementById('reset-goals-btn');
    resetBtn.innerHTML = '<i class="fas fa-check"></i> Reset!';
    
    setTimeout(() => {
      resetBtn.innerHTML = '<i class="fas fa-undo"></i> Reset to Default';
    }, 1000);
  }
  
  // Update target displays in the UI
  function updateTargetDisplays() {
    // Get all target spans and update them with the current maxValues
    const targetSpans = document.querySelectorAll('.target');
    
    // Update based on their position in the new UI layout
    targetSpans.forEach(span => {
      // Get the parent element to determine which metric this is
      const parent = span.closest('.metric') || span.closest('.main-metric');
      
      if (parent.querySelector('.fa-fire')) {
        span.textContent = `/ ${maxValues.calories}`;
      } else if (parent.querySelector('.water-icon')) {
        span.textContent = `/ ${maxValues.water}L`;
      } else if (parent.querySelector('.fa-drumstick-bite')) {
        span.textContent = `/ ${maxValues.protein}g`;
      } else if (parent.querySelector('.fa-bread-slice')) {
        span.textContent = `/ ${maxValues.carbs}g`;
      } else if (parent.querySelector('.fa-tint:not(.water-icon .fa-tint)')) {
        span.textContent = `/ ${maxValues.fats}g`;
      }
    });
  }
  
  // Add event listeners when DOM is loaded
  document.addEventListener('DOMContentLoaded', function() {
    initTracker();
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
      const modal = document.getElementById('settings-modal');
      if (event.target === modal) {
        toggleSettingsModal();
      }
      
      const completionModal = document.getElementById('completion-modal');
      if (event.target === completionModal) {
        closeCompletionModal();
      }
    });
    
    // Add Escape key support to close modal
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape') {
        const modal = document.getElementById('settings-modal');
        if (modal.style.display === 'block') {
          toggleSettingsModal();
        }
        
        const completionModal = document.getElementById('completion-modal');
        if (completionModal && completionModal.style.display === 'block') {
          closeCompletionModal();
        }
      }
    });
  });