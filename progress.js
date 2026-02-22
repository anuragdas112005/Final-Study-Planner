// Function to load and display progress when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
});

// Function to load progress data from localStorage
function loadProgress() {
    const studyData = localStorage.getItem('studyPlan');
    const completedHours = parseFloat(localStorage.getItem('completedHours') || '0');

    if (!studyData) {
        // No study plan created yet
        document.getElementById('noDataMessage').classList.remove('hidden');
        document.getElementById('progressContent').classList.add('hidden');
        return;
    }

    // Parse study data
    const data = JSON.parse(studyData);
    
    // Show progress content
    document.getElementById('noDataMessage').classList.add('hidden');
    document.getElementById('progressContent').classList.remove('hidden');

    // Calculate progress
    const totalHours = data.totalHours;
    const remainingHours = totalHours - completedHours;
    const percentage = Math.min(100, Math.round((completedHours / totalHours) * 100));

    // Update displays
    document.getElementById('totalHoursDisplay').textContent = totalHours;
    document.getElementById('completedHoursDisplay').textContent = completedHours.toFixed(1);
    document.getElementById('remainingHoursDisplay').textContent = Math.max(0, remainingHours).toFixed(1);
    document.getElementById('percentageDisplay').textContent = percentage + '%';

    // Update progress bar
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = percentage + '%';
    progressBar.textContent = percentage + '%';

    // Change color based on progress
    if (percentage >= 100) {
        progressBar.style.backgroundColor = '#27ae60'; // Green
    } else if (percentage >= 50) {
        progressBar.style.backgroundColor = '#f39c12'; // Orange
    } else {
        progressBar.style.backgroundColor = '#3498db'; // Blue
    }

    // Update subject info
    document.getElementById('subjectNameDisplay').innerHTML = `<strong>Subject:</strong> ${data.subject}`;
    document.getElementById('examDateDisplay').innerHTML = `<strong>Exam Date:</strong> ${formatDate(data.examDate)}`;
    document.getElementById('daysRemainingDisplay').innerHTML = `<strong>Days Remaining:</strong> ${data.daysRemaining} days`;
}

// Function to format date nicely
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to reset all progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
        // Clear localStorage
        localStorage.removeItem('completedHours');
        localStorage.removeItem('pomodoroSessions');
        localStorage.removeItem('studyPlan');
        
        // Reload the page
        location.reload();
    }
}

// Function to manually add study time (optional feature)
function addStudyTime(hours) {
    let completedHours = parseFloat(localStorage.getItem('completedHours') || '0');
    completedHours += hours;
    localStorage.setItem('completedHours', completedHours.toFixed(2));
    
    // Reload progress display
    loadProgress();
}