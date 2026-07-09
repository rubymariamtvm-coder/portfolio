const resume = {
  name: 'Ruby Mariam Jacob',
  role: 'B.Tech ECE Student | Embedded Systems Enthusiast',
  summary:
    'Electronics and Communication Engineering student with a strong interest in embedded systems, robotics, and automotive electronics.',
  about:
    'B.Tech Electronics and Communication Engineering student with a strong interest in embedded systems, robotics, and automotive electronics. Experienced in developing hardware-software projects using Raspberry Pi, Arduino, and Flask, with hands-on exposure through technical projects and an industry internship.',
  location: 'India',
  email: 'rubymariamtvm@gmail.com',
  phone: '6282945618',
  experience: [
    {
      title: 'Embedded Systems Intern',
      company: 'Tachlog Pvt. Ltd.',
      period: 'June 2026',
      details: 'Worked on embedded systems development involving Raspberry Pi, Arduino, and STM32. Gained practical experience in sensor interfacing, PCB concepts, firmware development, and embedded Linux.'
    }
  ],
  projects: [
    {
      title: 'Remote-Controlled Rover using Raspberry Pi 5',
      meta: 'Raspberry Pi • Flask • Web Interface',
      description: 'Developed a rover with remote SSH connectivity, a Flask web server for browser-based control, and live webcam streaming for navigation feedback.'
    },
    {
      title: 'Line Follower Robot',
      meta: 'IR Sensors • Control Logic',
      description: 'Designed and built a line follower robot using IR sensors and control logic, gaining experience in circuit design, sensor integration, and debugging.'
    },
    {
      title: 'Ambient Light Dependent Lamp',
      meta: 'Arduino • LDR • PWM',
      description: 'Built an Arduino-based lamp that used an LDR and PWM to automatically adjust LED brightness based on ambient light.'
    }
  ],
  skills: [
    'C & C++',
    'Python',
    'Arduino & Arduino IDE',
    'Raspberry Pi 5',
    'STM32 & STM32 CubeIDE',
    'Flask',
    'Linux',
    'Git & GitHub',
    'Sensor Interfacing',
    'PWM',
    'Embedded Systems',
    'Communication',
    'Teamwork & Collaboration',
    'Problem Solving',
    'Adaptability',
    'Time Management',
    'Analytical Thinking'
  ],
  education: [
    {
      title: 'B.Tech in Electronics and Communication Engineering',
      school: 'Govt. Model Engineering College',
      period: '2025 – Present'
    },
    {
      title: 'Senior Secondary & Higher Secondary Schooling',
      school: 'St. Thomas Central School (CBSE)',
      period: '2011 – 2025'
    }
  ],
  contactMessage: 'I am interested in embedded systems, robotics, IoT, and automotive electronics projects. I would love to connect for collaboration or opportunities.'
};

function renderResume() {
  document.getElementById('hero-role').textContent = resume.role;
  document.getElementById('hero-name').textContent = resume.name;
  document.getElementById('hero-summary').textContent = resume.summary;
  document.getElementById('about-name').textContent = resume.name;
  document.getElementById('about-story').textContent = resume.about;
  document.getElementById('about-location').textContent = resume.location;
  document.getElementById('about-email').textContent = resume.email;
  document.getElementById('about-email').href = `mailto:${resume.email}`;
  document.getElementById('about-phone').textContent = resume.phone;
  document.getElementById('contact-message').textContent = resume.contactMessage;
  document.getElementById('contact-email').href = `mailto:${resume.email}`;
  document.getElementById('contact-email').textContent = 'Email Me';
  document.getElementById('year').textContent = new Date().getFullYear();

  document.getElementById('experience-list').innerHTML = resume.experience
    .map(
      (item) => `
        <article class="timeline-item">
          <h3>${item.title}</h3>
          <p class="meta">${item.company} • ${item.period}</p>
          <p>${item.details}</p>
        </article>
      `
    )
    .join('');

  document.getElementById('projects-list').innerHTML = resume.projects
    .map(
      (item) => `
        <article class="project-card">
          <h3>${item.title}</h3>
          <p class="meta">${item.meta}</p>
          <p>${item.description}</p>
        </article>
      `
    )
    .join('');

  document.getElementById('skills-list').innerHTML = resume.skills
    .map((skill) => `<span class="chip">${skill}</span>`)
    .join('');

  document.getElementById('education-list').innerHTML = resume.education
    .map(
      (item) => `
        <article class="education-card">
          <h3>${item.title}</h3>
          <p class="meta">${item.school} • ${item.period}</p>
        </article>
      `
    )
    .join('');
}

function setupNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const storedTheme = localStorage.getItem('portfolio-theme');

  if (storedTheme === 'light') {
    root.setAttribute('data-theme', 'light');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    root.setAttribute('data-theme', isLight ? 'dark' : 'light');
    toggle.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('portfolio-theme', isLight ? 'dark' : 'light');
  });
}

renderResume();
setupNavigation();
setupThemeToggle();
