// Variable to store the current application type
let currentApplicationType = '';

// Switch tabs function
function switchTab(event, tabName) {
    event.preventDefault();
    
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all nav tabs
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to clicked nav tab
    event.target.classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Initialize first tab as active
document.addEventListener('DOMContentLoaded', function() {
    const homeTab = document.getElementById('home-tab');
    const firstNavTab = document.querySelector('.nav-tab[data-tab="home"]');
    
    if (homeTab) {
        homeTab.classList.add('active');
    }
    if (firstNavTab) {
        firstNavTab.classList.add('active');
    }
});

// Open application form modal
function openApplicationForm(applicationType) {
    currentApplicationType = applicationType;
    const modal = document.getElementById('applicationModal');
    const modalTitle = document.getElementById('modalTitle');
    
    const titles = {
        'cutter': 'Bewerbung als Cutter',
        'developer': 'Bewerbung als Roblox Developer',
        'moderator': 'Bewerbung als Moderator'
    };
    
    modalTitle.textContent = titles[applicationType] || 'Bewerbung';
    modal.classList.add('show');
}

// Close application form modal
function closeApplicationForm() {
    const modal = document.getElementById('applicationModal');
    modal.classList.remove('show');
    document.querySelector('.application-form').reset();
}

// Handle application form submission
function handleApplicationSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('app-name').value;
    const email = document.getElementById('app-email').value;
    const discord = document.getElementById('app-discord').value;
    const experience = document.getElementById('app-experience').value;
    const portfolio = document.getElementById('app-portfolio').value;
    
    const applicationTypes = {
        'cutter': 'Cutter',
        'developer': 'Roblox Developer',
        'moderator': 'Moderator'
    };
    
    const message = `
    Vielen Dank, ${name}!
    
    Deine Bewerbung als ${applicationTypes[currentApplicationType]} wurde eingereicht.
    
    Ich werde deine Bewerbung überprüfen und mich bald über die E-Mail ${email} bei dir melden.
    
    Viel Erfolg!
    `;
    
    alert(message);
    closeApplicationForm();
}

// Handle support form submission
function handleSupportSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('support-name').value;
    const email = document.getElementById('support-email').value;
    const subject = document.getElementById('support-subject').value;
    const message = document.getElementById('support-message').value;
    
    const confirmMessage = `
    Danke ${name}!
    
    Deine Support-Nachricht zum Thema "${subject}" wurde empfangen.
    
    Ich werde mich schnellstmöglich über ${email} bei dir melden.
    `;
    
    alert(confirmMessage);
    document.querySelector('.support-form').reset();
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('applicationModal');
    if (event.target === modal) {
        closeApplicationForm();
    }
}

console.log('OskarGaming Website loaded successfully!');
