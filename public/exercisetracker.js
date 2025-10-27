document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const exerciseForm = document.getElementById('exercise-form');
    const exerciseNameInput = document.getElementById('exercise-name');
    const exerciseTypeInput = document.getElementById('exercise-type');
    const durationInput = document.getElementById('duration');
    const dateInput = document.getElementById('date');
    const exerciseList = document.getElementById('exercise-list');
    const noExercisesMessage = document.getElementById('no-exercises');
    const totalWorkoutsElement = document.getElementById('total-workouts');
    const weeklyMinutesElement = document.getElementById('weekly-minutes');
    const favoriteActivityElement = document.getElementById('favorite-activity');
    const resetAllButton = document.getElementById('reset-all-btn');
    
    // Set today's date as default
    const today = new Date();
    const formattedDate = today.toISOString().substr(0, 10);
    dateInput.value = formattedDate;
    
    // Load exercises from localStorage
    let exercises = JSON.parse(localStorage.getItem('exercises')) || [];
    
    // Render exercises and stats
    renderExercises();
    updateStats();
    
    // Add new exercise
    exerciseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newExercise = {
            id: Date.now(),
            name: exerciseNameInput.value,
            type: exerciseTypeInput.value,
            duration: parseInt(durationInput.value),
            date: dateInput.value
        };
        
        // Add to array and save to localStorage
        exercises.push(newExercise);
        saveExercises();
        
        // Reset form
        exerciseForm.reset();
        dateInput.value = formattedDate;
        
        // Update display
        renderExercises();
        updateStats();
    });
    
    // Delete exercise
    exerciseList.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            exercises = exercises.filter(exercise => exercise.id !== id);
            saveExercises();
            renderExercises();
            updateStats();
        }
    });
    
    // Reset all data
    resetAllButton.addEventListener('click', function() {
        if (confirm('Are you sure you want to delete all your exercise data? This cannot be undone.')) {
            exercises = [];
            saveExercises();
            renderExercises();
            updateStats();
        }
    });
    
    // Save exercises to localStorage
    function saveExercises() {
        localStorage.setItem('exercises', JSON.stringify(exercises));
    }
    
    // Render exercises in the table
    function renderExercises() {
        if (exercises.length === 0) {
            noExercisesMessage.style.display = 'block';
            document.getElementById('exercise-table').style.display = 'none';
            return;
        }
        
        noExercisesMessage.style.display = 'none';
        document.getElementById('exercise-table').style.display = 'table';
        
        // Sort exercises by date (newest first)
        exercises.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        exerciseList.innerHTML = '';
        
        exercises.forEach(exercise => {
            const row = document.createElement('tr');
            
            // Format date for display (YYYY-MM-DD to MM/DD/YYYY)
            const displayDate = formatDate(exercise.date);
            
            // Capitalize exercise type
            const displayType = exercise.type.charAt(0).toUpperCase() + exercise.type.slice(1);
            
            row.innerHTML = `
                <td>${displayDate}</td>
                <td>${exercise.name}</td>
                <td>${displayType}</td>
                <td>${exercise.duration} mins</td>
                <td>
                    <button class="delete-btn" data-id="${exercise.id}">Delete</button>
                </td>
            `;
            
            exerciseList.appendChild(row);
        });
    }
    
    // Update statistics
    function updateStats() {
        if (exercises.length === 0) {
            totalWorkoutsElement.textContent = '0';
            weeklyMinutesElement.textContent = '0';
            favoriteActivityElement.textContent = 'None';
            return;
        }
        
        // Calculate date range of exercises
        const dates = exercises.map(exercise => new Date(exercise.date));
        const oldestDate = new Date(Math.min(...dates));
        const newestDate = new Date(Math.max(...dates));
        
        // Calculate number of weeks between oldest and newest exercise
        const millisecondsDiff = newestDate - oldestDate;
        const daysDiff = millisecondsDiff / (1000 * 60 * 60 * 24);
        const weeksDiff = Math.max(1, daysDiff / 7); // At least 1 week to avoid division by zero
        
        // Calculate average workouts per week
        const avgWorkoutsPerWeek = (exercises.length / weeksDiff).toFixed(1);
        totalWorkoutsElement.textContent = avgWorkoutsPerWeek;
        
        // Calculate average minutes per week
        const totalMinutes = exercises.reduce((total, exercise) => total + exercise.duration, 0);
        const avgMinutesPerWeek = (totalMinutes / weeksDiff).toFixed(1);
        weeklyMinutesElement.textContent = avgMinutesPerWeek;
        
        // Find favorite activity
        const exerciseCounts = {};
        
        exercises.forEach(exercise => {
            if (exerciseCounts[exercise.name]) {
                exerciseCounts[exercise.name]++;
            } else {
                exerciseCounts[exercise.name] = 1;
            }
        });
        
        let maxCount = 0;
        let favoriteActivity = 'None';
        
        for (const [exercise, count] of Object.entries(exerciseCounts)) {
            if (count > maxCount) {
                maxCount = count;
                favoriteActivity = exercise;
            }
        }
        
        favoriteActivityElement.textContent = favoriteActivity;
    }
    
    // Helper function to format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
    }
});