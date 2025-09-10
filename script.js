document.addEventListener('DOMContentLoaded', function() {
  // Navigation functionality
  const navItems = document.querySelectorAll('.nav-item');
  const contentSections = document.querySelectorAll('.content-section');
  const titleBar = document.querySelector('.title-bar');
  const mainTitle = document.querySelector('.main-title');
  const subtitle = document.querySelector('.subtitle');

  // Section titles and subtitles
  const sectionData = {
    dashboard: {
      title: 'ITMS',
      subtitle: 'industrial training management system'
    },
    ongoing: {
      title: 'ongoing internship',
      subtitle: 'last updated yesterday at 4:00 pm'
    },
    openings: {
      title: 'internship openings',
      subtitle: 'specifically those available in your current program'
    },
    apply: {
      title: 'apply now',
      subtitle: 'fill a quick form to apply'
    },
    applications: {
      title: 'applications',
      subtitle: 'applications you have submitted in the past'
    },
    companies: {
      title: 'companies',
      subtitle: 'read about market movers in your field'
    },
    faculty: {
      title: 'announcements',
      subtitle: 'important announcements from the faculty administration'
    }
  };

  // Handle navigation clicks
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetSection = this.dataset.section;
      
      // Remove active class from all nav items
      navItems.forEach(nav => nav.classList.remove('active'));
      
      // Add active class to clicked item
      this.classList.add('active');
      
      // Hide all content sections
      contentSections.forEach(section => section.classList.remove('active'));
      
      // Show target section
      const targetElement = document.getElementById(targetSection);
      if (targetElement) {
        targetElement.classList.add('active');
      }
      
      // Update title bar
      if (sectionData[targetSection]) {
        mainTitle.textContent = sectionData[targetSection].title;
        subtitle.textContent = sectionData[targetSection].subtitle;
      }
    });
  });

  // Handle dashboard card clicks
  const dashboardCards = document.querySelectorAll('.dashboard-card');
  dashboardCards.forEach(card => {
    card.addEventListener('click', function() {
      const cardTitle = this.querySelector('.card-title').textContent.toLowerCase();
      
      // Find corresponding nav item and trigger click
      const targetNavItem = document.querySelector(`[data-section="${cardTitle}"]`);
      if (targetNavItem) {
        targetNavItem.click();
      } else if (cardTitle === 'ongoing') {
        // Special case for ongoing internship
        showOngoingSection();
      }
    });
  });

  // Handle back button clicks
  const backButtons = document.querySelectorAll('.back-btn');
  backButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Go back to dashboard
      const dashboardNav = document.querySelector('[data-section="dashboard"]');
      if (dashboardNav) {
        dashboardNav.click();
      }
    });
  });

  // Show ongoing internship section
  function showOngoingSection() {
    // Hide all content sections
    contentSections.forEach(section => section.classList.remove('active'));
    
    // Show ongoing section
    const ongoingSection = document.getElementById('ongoing');
    if (ongoingSection) {
      ongoingSection.classList.add('active');
    }
    
    // Update title bar
    mainTitle.textContent = 'ongoing internship';
    subtitle.textContent = 'last updated yesterday at 4:00 pm';
    
    // Update nav active state
    navItems.forEach(nav => nav.classList.remove('active'));
    const ongoingNav = document.querySelector('[data-section="dashboard"]');
    if (ongoingNav) {
      ongoingNav.classList.add('active');
    }
  }

  // Handle file upload areas
  const uploadAreas = document.querySelectorAll('.upload-area');
  uploadAreas.forEach(area => {
    area.addEventListener('click', function() {
      // Create file input
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.pdf';
      fileInput.style.display = 'none';
      
      fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
          const uploadText = area.querySelector('.upload-text');
          uploadText.textContent = `Selected: ${file.name}`;
        }
      });
      
      document.body.appendChild(fileInput);
      fileInput.click();
      document.body.removeChild(fileInput);
    });
    
    // Handle drag and drop
    area.addEventListener('dragover', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '#c0c0c0';
    });
    
    area.addEventListener('dragleave', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '#D9D9D9';
    });
    
    area.addEventListener('drop', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '#D9D9D9';
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        if (file.type === 'application/pdf') {
          const uploadText = this.querySelector('.upload-text');
          uploadText.textContent = `Selected: ${file.name}`;
        } else {
          alert('Please select a PDF file.');
        }
      }
    });
  });

  // Handle button interactions
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
      this.style.transition = 'transform 0.2s ease';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // Handle apply now buttons
  const applyButtons = document.querySelectorAll('.apply-btn');
  applyButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      alert('Application form would open here');
    });
  });

  // Handle learn more buttons
  const learnMoreButtons = document.querySelectorAll('.learn-more-btn');
  learnMoreButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      alert('Company details would open here');
    });
  });

  // Handle edit button
  const editButtons = document.querySelectorAll('.edit-btn');
  editButtons.forEach(button => {
    button.addEventListener('click', function() {
      alert('Edit mode would be enabled here');
    });
  });

  // Handle date buttons
  const dateButtons = document.querySelectorAll('.date-btn');
  dateButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Create date input
      const dateInput = document.createElement('input');
      dateInput.type = 'date';
      dateInput.style.position = 'absolute';
      dateInput.style.opacity = '0';
      dateInput.style.pointerEvents = 'none';
      
      dateInput.addEventListener('change', function() {
        button.textContent = this.value;
        document.body.removeChild(dateInput);
      });
      
      document.body.appendChild(dateInput);
      dateInput.showPicker();
    });
  });

  // Add smooth scrolling for content sections
  contentSections.forEach(section => {
    section.style.scrollBehavior = 'smooth';
  });

  // Initialize with dashboard active
  const dashboardNav = document.querySelector('[data-section="dashboard"]');
  if (dashboardNav) {
    dashboardNav.classList.add('active');
  }
  
  const dashboardSection = document.getElementById('dashboard');
  if (dashboardSection) {
    dashboardSection.classList.add('active');
  }
});
