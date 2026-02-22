// This function runs when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today (can't pick past dates)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('examDate').setAttribute('min', today);
});

// Function to generate the study plan
function generatePlan() {
    // Get values from input fields
    const subject = document.getElementById('subjectName').value.trim();
    const examDate = document.getElementById('examDate').value;
    const totalHours = parseFloat(document.getElementById('totalHours').value);

    // Validation: Check if all fields are filled
    if (!subject || !examDate || !totalHours) {
        showError('Please fill in all fields!');
        return;
    }

    // Validation: Check if exam date is in the future
    const today = new Date();
    const exam = new Date(examDate);
    
    if (exam <= today) {
        showError('Exam date must be in the future!');
        return;
    }

    // Validation: Check if hours are positive
    if (totalHours <= 0) {
        showError('Total hours must be greater than 0!');
        return;
    }

    // Calculate days remaining
    const daysRemaining = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
    
    // Calculate daily study hours
    const dailyHours = (totalHours / daysRemaining).toFixed(2);

    // Save data to localStorage for other pages to use
    saveStudyData(subject, examDate, totalHours, daysRemaining, dailyHours);

    // Display the result
    displayResult(subject, daysRemaining, dailyHours, totalHours);
}

// Function to display error messages
function showError(message) {
    const resultSection = document.getElementById('resultSection');
    const planResult = document.getElementById('planResult');
    
    resultSection.classList.remove('hidden');
    planResult.innerHTML = `<div class="error">${message}</div>`;
}

// Function to display the study plan result
function displayResult(subject, days, dailyHours, totalHours) {
    const resultSection = document.getElementById('resultSection');
    const planResult = document.getElementById('planResult');

    resultSection.classList.remove('hidden');
    
    planResult.innerHTML = `
        <div class="stat-box">
            <h3>${subject}</h3>
            <p>Your Study Plan</p>
        </div>
        
        <p><strong>📅 Exam Date:</strong> ${formatDate(document.getElementById('examDate').value)}</p>
        <p><strong>⏳ Days Remaining:</strong> ${days} days</p>
        <p><strong>⏰ Total Hours Needed:</strong> ${totalHours} hours</p>
        
        <div class="stat-box" style="background-color: #27ae60;">
            <h3>${dailyHours} hours</h3>
            <p>Daily Study Hours</p>
        </div>
        
        <p><em>💡 Tip: Use the Pomodoro Timer to study in focused 25-minute sessions!</em></p>
    `;
}

// Function to format date nicely
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to save study data to localStorage
function saveStudyData(subject, examDate, totalHours, daysRemaining, dailyHours) {
    const studyData = {
        subject: subject,
        examDate: examDate,
        totalHours: totalHours,
        daysRemaining: daysRemaining,
        dailyHours: dailyHours
    };
    localStorage.setItem('studyPlan', JSON.stringify(studyData));
}

// Function to reset the form
function resetForm() {
    document.getElementById('subjectName').value = '';
    document.getElementById('examDate').value = '';
    document.getElementById('totalHours').value = '';
    document.getElementById('resultSection').classList.add('hidden');
}