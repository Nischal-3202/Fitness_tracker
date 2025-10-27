// Initialize localStorage if first visit
if (!localStorage.getItem('periodData')) {
    localStorage.setItem('periodData', JSON.stringify({}));
}

// Global variables
let currentDate = new Date();
let selectedDate = new Date();
let periodData = JSON.parse(localStorage.getItem('periodData')) || {};

// DOM elements
const calendarDaysElement = document.getElementById('calendar-days');
const currentMonthElement = document.getElementById('current-month');
const selectedDateElement = document.getElementById('selected-date');
const cycleStatusElement = document.getElementById('cycle-status');
const prevMonthButton = document.getElementById('prev-month');
const nextMonthButton = document.getElementById('next-month');
const startPeriodButton = document.getElementById('start-period-btn');
const endPeriodButton = document.getElementById('end-period-btn');
const removePeriodButton = document.getElementById('remove-period-btn');
const saveNotesButton = document.getElementById('save-notes-btn');
const notesInput = document.getElementById('notes-input');
const saveSymptomButton = document.getElementById('save-symptoms-btn');
const flowButtons = document.querySelectorAll('.flow-btn');
const avgCycleLengthElement = document.getElementById('avg-cycle-length');
const avgPeriodLengthElement = document.getElementById('avg-period-length');
const nextPeriodElement = document.getElementById('next-period');
const resetDataButton = document.getElementById('reset-data-btn');
// New Day Log Display elements
const dayLogDisplayElement = document.getElementById('day-log-display');
const logDateElement = document.getElementById('log-date');
const logContentElement = document.getElementById('log-content');

// Event listeners
prevMonthButton.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonthButton.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

startPeriodButton.addEventListener('click', () => {
    logPeriodStart();
});

endPeriodButton.addEventListener('click', () => {
    logPeriodEnd();
});

removePeriodButton.addEventListener('click', () => {
    removePeriodLog();
});

saveNotesButton.addEventListener('click', () => {
    saveNotes();
});

saveSymptomButton.addEventListener('click', () => {
    saveSymptoms();
});

flowButtons.forEach(button => {
    button.addEventListener('click', () => {
        logFlowIntensity(button.dataset.flow);
    });
});

// Add event listener for reset button
resetDataButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
        resetAllData();
    }
});

// Initialize the app
initApp();

function initApp() {
    renderCalendar();
    updateSelectedDateInfo();
    calculateStats();
    updateDayLogDisplay();
}

function renderCalendar() {
    // Clear previous calendar days
    calendarDaysElement.innerHTML = '';
    
    // Update current month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonthElement.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    
    // Get first day of month and total days in month
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const lastDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    
    // Create empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.classList.add('calendar-day', 'empty');
        calendarDaysElement.appendChild(emptyDay);
    }
    
    // Create cells for each day of the month
    for (let i = 1; i <= lastDate; i++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day');
        dayElement.textContent = i;
        
        // Format date string for comparing with stored data
        const dateStr = formatDateKey(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
        
        // Check if this day is the current day
        const today = new Date();
        if (i === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear()) {
            dayElement.classList.add('current-day');
        }
        
        // Check if this day is the selected day
        if (i === selectedDate.getDate() && currentDate.getMonth() === selectedDate.getMonth() && currentDate.getFullYear() === selectedDate.getFullYear()) {
            dayElement.classList.add('selected-day');
        }
        
        // Check if this day is marked as a period day
        if (periodData[dateStr] && periodData[dateStr].periodDay) {
            dayElement.classList.add('period-day');
        }
        
        // Check if this day is predicted period
        if (periodData[dateStr] && periodData[dateStr].predictedPeriod) {
            dayElement.classList.add('predicted-period-day');
        }
        
        // Add click event to select this day
        dayElement.addEventListener('click', () => {
            // Remove selected class from previous selection
            const prevSelected = document.querySelector('.selected-day');
            if (prevSelected) {
                prevSelected.classList.remove('selected-day');
            }
            
            // Add selected class to this day
            dayElement.classList.add('selected-day');
            
            // Update selected date
            selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
            updateSelectedDateInfo();
            updateDayLogDisplay();
        });
        
        calendarDaysElement.appendChild(dayElement);
    }
}

function updateSelectedDateInfo() {
    // Format and display selected date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    selectedDateElement.textContent = selectedDate.toLocaleDateString(undefined, options);
    
    // Get date key for selected date
    const dateKey = formatDateKey(selectedDate);
    
    // Update cycle status
    if (periodData[dateKey] && periodData[dateKey].periodDay) {
        cycleStatusElement.textContent = 'Period Day';
        cycleStatusElement.className = 'cycle-status period';
    } else if (periodData[dateKey] && periodData[dateKey].predictedPeriod) {
        cycleStatusElement.textContent = 'Predicted Period';
        cycleStatusElement.className = 'cycle-status';
    } else {
        cycleStatusElement.textContent = 'No data';
        cycleStatusElement.className = 'cycle-status';
    }
    
    // Update notes
    notesInput.value = periodData[dateKey] && periodData[dateKey].notes ? periodData[dateKey].notes : '';
    
    // Update symptoms checkboxes
    const symptoms = ['cramps', 'headache', 'bloating', 'fatigue', 'mood-swings', 'back-pain', 'acne'];
    symptoms.forEach(symptom => {
        const checkbox = document.getElementById(symptom);
        if (checkbox) {
            checkbox.checked = periodData[dateKey] && periodData[dateKey].symptoms && periodData[dateKey].symptoms.includes(symptom);
        }
    });
    
    // Update flow intensity buttons
    flowButtons.forEach(button => {
        button.classList.remove('selected');
        if (periodData[dateKey] && periodData[dateKey].flowIntensity === button.dataset.flow) {
            button.classList.add('selected');
        }
    });
    
    // Check if the selected date is part of a period range
    const isInPeriodRange = isDateInPeriodRange(selectedDate);
    
    // Enable/disable Start Period button
    startPeriodButton.disabled = isInPeriodRange;
    startPeriodButton.style.opacity = isInPeriodRange ? '0.5' : '1';
    startPeriodButton.title = isInPeriodRange ? 
        'Cannot start a new period while in an existing period range' : '';
    
    // Find the most recent unmatched period start
    const unmatchedStart = findUnmatchedPeriodStart();
    
    // Enable End Period button if there's an unmatched period start and not in a period range
    const canEndPeriod = unmatchedStart !== null && !isInPeriodRange && !(periodData[dateKey] && periodData[dateKey].periodDay);
    
    endPeriodButton.disabled = !canEndPeriod;
    endPeriodButton.style.opacity = canEndPeriod ? '1' : '0.5';
    endPeriodButton.title = !canEndPeriod ? 
        (unmatchedStart === null ? 
            'No period has been started' : 
            (isInPeriodRange ? 'Cannot end period while in an existing period range' : 'This day is already part of a period')) : '';
    
    // Enable Remove Period button only if the selected date is a period day
    const isPeriodDay = periodData[dateKey] && periodData[dateKey].periodDay;
    removePeriodButton.disabled = !isPeriodDay;
    removePeriodButton.style.opacity = isPeriodDay ? '1' : '0.5';
    removePeriodButton.title = !isPeriodDay ? 
        'This day is not part of a period' : '';
}

function isDateInPeriodRange(date) {
    const dateKey = formatDateKey(date);
    
    // If this date is explicitly marked as a period day, return true
    if (periodData[dateKey] && periodData[dateKey].periodDay) {
        return true;
    }
    
    // Check if this date falls between any period start and end
    const periods = getPeriodRanges();
    
    for (const period of periods) {
        if (date >= period.start && date <= period.end) {
            return true;
        }
    }
    
    return false;
}

function getPeriodRanges() {
    const periods = [];
    
    // First, collect all period starts and ends
    const periodMarkers = [];
    
    Object.keys(periodData).forEach(dateKey => {
        if (periodData[dateKey].periodStart || periodData[dateKey].periodEnd) {
            const [year, month, day] = dateKey.split('-').map(Number);
            periodMarkers.push({
                date: new Date(year, month - 1, day),
                type: periodData[dateKey].periodStart ? 'start' : 'end'
            });
        }
    });
    
    // Sort markers by date
    periodMarkers.sort((a, b) => a.date - b.date);
    
    // Pair starts with ends to create period ranges
    let currentStart = null;
    
    for (const marker of periodMarkers) {
        if (marker.type === 'start') {
            currentStart = marker.date;
        } else if (marker.type === 'end' && currentStart) {
            periods.push({
                start: currentStart,
                end: marker.date
            });
            currentStart = null;
        }
    }
    
    // Handle unmatched start (ongoing period)
    if (currentStart) {
        periods.push({
            start: currentStart,
            end: null // indicates ongoing period
        });
    }
    
    return periods;
}

function updateDayLogDisplay() {
    const dateKey = formatDateKey(selectedDate);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    logDateElement.textContent = selectedDate.toLocaleDateString(undefined, options);
    
    // Clear previous content
    logContentElement.innerHTML = '';
    
    // Check if there's data for this day
    if (periodData[dateKey]) {
        const dayData = periodData[dateKey];
        let hasData = false;
        
        // Create log items container
        const logItems = document.createElement('div');
        logItems.className = 'log-items';
        
        // Period status
        if (dayData.periodDay) {
            hasData = true;
            const periodStatus = document.createElement('div');
            periodStatus.className = 'log-item';
            
            let statusText = 'Period Day';
            if (dayData.periodStart) {
                statusText += ' (Start)';
            } else if (dayData.periodEnd) {
                statusText += ' (End)';
            }
            
            periodStatus.innerHTML = `<h4><span class="log-label">Status:</span> ${statusText}</h4>`;
            logItems.appendChild(periodStatus);
        } else if (dayData.predictedPeriod) {
            hasData = true;
            const predictedStatus = document.createElement('div');
            predictedStatus.className = 'log-item';
            predictedStatus.innerHTML = `<h4><span class="log-label">Status:</span> Predicted Period Day</h4>`;
            logItems.appendChild(predictedStatus);
        }
        
        // Flow intensity
        if (dayData.flowIntensity) {
            hasData = true;
            const flowItem = document.createElement('div');
            flowItem.className = 'log-item';
            
            const flowClass = `flow-${dayData.flowIntensity}`;
            const flowText = dayData.flowIntensity.charAt(0).toUpperCase() + dayData.flowIntensity.slice(1);
            
            flowItem.innerHTML = `
                <h4><span class="log-label">Flow Intensity:</span> 
                <span class="flow-indicator ${flowClass}">${flowText}</span></h4>
            `;
            
            logItems.appendChild(flowItem);
        }
        
        // Symptoms
        if (dayData.symptoms && dayData.symptoms.length > 0) {
            hasData = true;
            const symptomsItem = document.createElement('div');
            symptomsItem.className = 'log-item';
            
            const symptomsHtml = dayData.symptoms.map(symptom => {
                // Convert symptom id to display name
                const displayName = symptom.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ');
                
                return `<span class="symptom-tag">${displayName}</span>`;
            }).join(' ');
            
            symptomsItem.innerHTML = `
                <h4><span class="log-label">Symptoms:</span></h4>
                <p>${symptomsHtml}</p>
            `;
            
            logItems.appendChild(symptomsItem);
        }
        
        // Notes
        if (dayData.notes && dayData.notes.trim() !== '') {
            hasData = true;
            const notesItem = document.createElement('div');
            notesItem.className = 'log-item';
            
            notesItem.innerHTML = `
                <h4><span class="log-label">Notes:</span></h4>
                <p>${dayData.notes}</p>
            `;
            
            logItems.appendChild(notesItem);
        }
        
        // Add log items to content
        if (hasData) {
            logContentElement.appendChild(logItems);
        } else {
            // No data message
            const noDataMsg = document.createElement('p');
            noDataMsg.className = 'no-data';
            noDataMsg.textContent = 'No data for this day.';
            logContentElement.appendChild(noDataMsg);
        }
    } else {
        // No data message
        const noDataMsg = document.createElement('p');
        noDataMsg.className = 'no-data';
        noDataMsg.textContent = 'No data for this day.';
        logContentElement.appendChild(noDataMsg);
    }
}

function findUnmatchedPeriodStart() {
    // Find all start and end dates
    const startDates = [];
    const endDates = [];
    
    Object.keys(periodData).forEach(dateKey => {
        if (periodData[dateKey].periodStart) {
            const [year, month, day] = dateKey.split('-').map(Number);
            startDates.push({
                date: new Date(year, month - 1, day),
                key: dateKey
            });
        }
        
        if (periodData[dateKey].periodEnd) {
            const [year, month, day] = dateKey.split('-').map(Number);
            endDates.push({
                date: new Date(year, month - 1, day),
                key: dateKey
            });
        }
    });
    
    // Sort dates from newest to oldest
    startDates.sort((a, b) => b.date - a.date);
    
    // Find a start date that doesn't have a matching end date
    // that comes after it
    for (const start of startDates) {
        // Check if this start has a matching end
        const hasMatchingEnd = endDates.some(end => {
            const startPeriod = periodData[start.key];
            const endPeriod = periodData[end.key];
            const startDate = start.date;
            const endDate = end.date;
            
            // A matching end comes after the start and is already marked as part of a period
            return endDate >= startDate && endPeriod.periodEnd;
        });
        
        if (!hasMatchingEnd) {
            return start.date;
        }
    }
    
    return null;
}

function logPeriodStart() {
    const dateKey = formatDateKey(selectedDate);
    
    // Check if this date is in an existing period range
    if (isDateInPeriodRange(selectedDate)) {
        alert('Cannot start a new period while in an existing period range.');
        return;
    }
    
    // Initialize or update data for this date
    if (!periodData[dateKey]) {
        periodData[dateKey] = {};
    }
    
    // Check if this date is already marked as part of a period
    if (periodData[dateKey].periodStart) {
        alert('This day is already marked as a period start.');
        return;
    }
    
    if (periodData[dateKey].periodEnd) {
        alert('This day is already marked as a period end.');
        return;
    }
    
    periodData[dateKey].periodDay = true;
    periodData[dateKey].periodStart = true;
    periodData[dateKey].periodEnd = false;
    
    savePeriodData();
    updateSelectedDateInfo();
    updateDayLogDisplay();
    renderCalendar();
    calculateStats();
}

function logPeriodEnd() {
    const dateKey = formatDateKey(selectedDate);
    
    // Check if this date is in an existing period range
    if (isDateInPeriodRange(selectedDate)) {
        alert('Cannot end a period while in an existing period range.');
        return;
    }
    
    // Initialize or update data for this date
    if (!periodData[dateKey]) {
        periodData[dateKey] = {};
    }
    
    // Check if this date is already marked as part of a period
    if (periodData[dateKey].periodEnd) {
        alert('This day is already marked as a period end.');
        return;
    }
    
    if (periodData[dateKey].periodStart) {
        alert('This day is already marked as a period start. Please select a different day for period end.');
        return;
    }
    
    // Find the most recent unmatched period start
    const unmatchedStart = findUnmatchedPeriodStart();
    
    if (!unmatchedStart) {
        alert('Please mark a period start day before marking a period end.');
        return;
    }
    
    periodData[dateKey].periodDay = true;
    periodData[dateKey].periodStart = false;
    periodData[dateKey].periodEnd = true;
    
    // Mark all days between period start and end as period days
    const startDate = unmatchedStart;
    const endDate = new Date(selectedDate);
    
    // Only proceed if end date is after start date
    if (endDate < startDate) {
        alert('Period end date must be on or after the period start date.');
        // Remove the period end marking we just added
        periodData[dateKey].periodDay = false;
        periodData[dateKey].periodEnd = false;
        savePeriodData();
        return;
    }
    
    // Loop through all days between start and end (inclusive) and mark as period days
    const startDateKey = formatDateKey(startDate);
    const currentDay = new Date(startDate);
    
    while (currentDay <= endDate) {
        const currentDayKey = formatDateKey(currentDay);
        
        // Initialize day data if it doesn't exist
        if (!periodData[currentDayKey]) {
            periodData[currentDayKey] = {};
        }
        
        // Mark as period day (preserving start/end flags)
        if (currentDayKey !== startDateKey && currentDayKey !== dateKey) {
            periodData[currentDayKey].periodDay = true;
            periodData[currentDayKey].periodStart = false;
            periodData[currentDayKey].periodEnd = false;
        }
        
        // Move to next day
        currentDay.setDate(currentDay.getDate() + 1);
    }
    
    savePeriodData();
    updateSelectedDateInfo();
    updateDayLogDisplay();
    renderCalendar();
    calculateStats();
}

function removePeriodLog() {
    const dateKey = formatDateKey(selectedDate);
    
    if (periodData[dateKey]) {
        // Check if this is a period start or end date
        const isPeriodStart = periodData[dateKey].periodStart;
        const isPeriodEnd = periodData[dateKey].periodEnd;
        
        // Remove period markers
        periodData[dateKey].periodDay = false;
        periodData[dateKey].periodStart = false;
        periodData[dateKey].periodEnd = false;
        
        // If this was a start or end date, we might need to clean up the period range
        if (isPeriodStart || isPeriodEnd) {
            // Find the period range this date belongs to
            const periods = getPeriodRanges();
            let affectedRange = null;
            
            for (const period of periods) {
                const periodStartKey = formatDateKey(period.start);
                const periodEndKey = period.end ? formatDateKey(period.end) : null;
                
                if (dateKey === periodStartKey || dateKey === periodEndKey) {
                    affectedRange = period;
                    break;
                }
            }
            
            if (affectedRange) {
                // Remove all days in this period range
                const startDate = affectedRange.start;
                const endDate = affectedRange.end || new Date(); // if ongoing, use today as end
                
                const currentDay = new Date(startDate);
                while (currentDay <= endDate) {
                    const currentDayKey = formatDateKey(currentDay);
                    
                    if (periodData[currentDayKey]) {
                        periodData[currentDayKey].periodDay = false;
                        periodData[currentDayKey].periodStart = false;
                        periodData[currentDayKey].periodEnd = false;
                    }
                    
                    currentDay.setDate(currentDay.getDate() + 1);
                }
            }
        }
    }
    
    savePeriodData();
    updateSelectedDateInfo();
    updateDayLogDisplay();
    renderCalendar();
    calculateStats();
}

function saveNotes() {
    const dateKey = formatDateKey(selectedDate);
    
    // Initialize data for this date if not exists
    if (!periodData[dateKey]) {
        periodData[dateKey] = {};
    }
    
    periodData[dateKey].notes = notesInput.value;
    
    savePeriodData();
    updateDayLogDisplay();
    alert('Notes saved successfully!');
}

function saveSymptoms() {
    const dateKey = formatDateKey(selectedDate);
    
    // Initialize data for this date if not exists
    if (!periodData[dateKey]) {
        periodData[dateKey] = {};
    }
    
    // Get all checked symptoms
    const checkedSymptoms = [];
    const symptoms = ['cramps', 'headache', 'bloating', 'fatigue', 'mood-swings', 'back-pain', 'acne'];
    
    symptoms.forEach(symptom => {
        const checkbox = document.getElementById(symptom);
        if (checkbox && checkbox.checked) {
            checkedSymptoms.push(symptom);
        }
    });
    
    periodData[dateKey].symptoms = checkedSymptoms;
    
    savePeriodData();
    updateDayLogDisplay();
    alert('Symptoms saved successfully!');
}

function logFlowIntensity(intensity) {
    const dateKey = formatDateKey(selectedDate);
    
    // Initialize data for this date if not exists
    if (!periodData[dateKey]) {
        periodData[dateKey] = {};
    }
    
    periodData[dateKey].flowIntensity = intensity;
    
    // Update UI
    flowButtons.forEach(button => {
        button.classList.remove('selected');
        if (button.dataset.flow === intensity) {
            button.classList.add('selected');
        }
    });
    
    savePeriodData();
    updateDayLogDisplay();
}

function savePeriodData() {
    localStorage.setItem('periodData', JSON.stringify(periodData));
}

function formatDateKey(date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}
function clearPredictedPeriodsForMonth(year, month) {
    // Get the first and last day of the month
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Loop through all days in the month
    const currentDay = new Date(firstDay);
    while (currentDay <= lastDay) {
        const dateKey = formatDateKey(currentDay);
        
        if (periodData[dateKey] && periodData[dateKey].predictedPeriod) {
            delete periodData[dateKey].predictedPeriod;
            
            // If no other data exists for this day, remove the entry completely
            if (Object.keys(periodData[dateKey]).length === 0) {
                delete periodData[dateKey];
            }
        }
        
        currentDay.setDate(currentDay.getDate() + 1);
    }
}

function calculateStats() {
    // Get all period start dates
    const periodStartDates = [];
    const periodLengths = [];
    
    // Convert object keys to Date objects for easier calculation
    Object.keys(periodData).forEach(dateKey => {
        if (periodData[dateKey].periodStart) {
            const [year, month, day] = dateKey.split('-').map(Number);
            periodStartDates.push(new Date(year, month - 1, day));
        }
    });
    
    // Sort period start dates
    periodStartDates.sort((a, b) => a - b);
    
    // Calculate cycle lengths (time between period starts)
    const cycleLengths = [];
    for (let i = 1; i < periodStartDates.length; i++) {
        const days = Math.round((periodStartDates[i] - periodStartDates[i - 1]) / (1000 * 60 * 60 * 24));
        cycleLengths.push(days);
    }
    
    // Calculate period lengths
    for (let i = 0; i < periodStartDates.length; i++) {
        let periodLength = 0;
        let currentDate = new Date(periodStartDates[i]);
        
        while (true) {
            const dateKey = formatDateKey(currentDate);
            if (periodData[dateKey] && periodData[dateKey].periodDay) {
                periodLength++;
                
                // If this is the end of the period, break
                if (periodData[dateKey].periodEnd) {
                    break;
                }
                
                // Move to next day
                currentDate.setDate(currentDate.getDate() + 1);
            } else {
                break;
            }
        }
        
        if (periodLength > 0) {
            periodLengths.push(periodLength);
        }
    }
    
    // Calculate average cycle length
    const avgCycleLength = cycleLengths.length > 0 ? 
        Math.round(cycleLengths.reduce((sum, length) => sum + length, 0) / cycleLengths.length) : 
        28; // Default to 28 days if no data
    
    // Calculate average period length
    const avgPeriodLength = periodLengths.length > 0 ? 
        Math.round(periodLengths.reduce((sum, length) => sum + length, 0) / periodLengths.length) : 
        5; // Default to 5 days if no data
    
    // Update stats display
    avgCycleLengthElement.textContent = `${avgCycleLength} days`;
    avgPeriodLengthElement.textContent = `${avgPeriodLength} days`;
    
    // Predict next period if we have at least one period start date
    if (periodStartDates.length > 0) {
        const lastPeriodStart = periodStartDates[periodStartDates.length - 1];
        const nextPeriodDate = new Date(lastPeriodStart);
        nextPeriodDate.setDate(nextPeriodDate.getDate() + avgCycleLength);
        
        // Format and display next period date
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        nextPeriodElement.textContent = nextPeriodDate.toLocaleDateString(undefined, options);
        
        // Mark predicted period days on calendar
        for (let i = 0; i < avgPeriodLength; i++) {
            const predictedDay = new Date(nextPeriodDate);
            predictedDay.setDate(predictedDay.getDate() + i);
            const dateKey = formatDateKey(predictedDay);
            
            if (!periodData[dateKey]) {
                periodData[dateKey] = {};
            }
            
            periodData[dateKey].predictedPeriod = true;
        }
        
        savePeriodData();
        renderCalendar();
    } else {
        nextPeriodElement.textContent = 'No data yet';
    }
}

function resetAllData() {
    // Clear all period data
    localStorage.removeItem('periodData');
    periodData = {};
    
    // Reinitialize the app
    initApp();
    
    alert('All data has been reset successfully.');
}