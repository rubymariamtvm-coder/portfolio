const resume = {
  name: 'Bijoy',
  role: 'Frontend Developer & UI Engineer',
  summary:
    'I build clean, accessible, and responsive web experiences that blend strong design principles with practical development skills.',
  about:
    'I am a self-driven developer with a passion for turning ideas into polished digital products. I enjoy crafting thoughtful interfaces, writing maintainable code, and continuously learning modern web technologies.',
  location: 'Dhaka, Bangladesh',
  email: 'bijoy@example.com',
  phone: '+880 1712 000000',
  experience: [
    {
      title: 'Frontend Developer',
      company: 'Freelance Studio',
      period: '2022 – Present',
      details: 'Designed and developed responsive landing pages and portfolio sites for startups and individuals using HTML, CSS, and JavaScript.'
    },
    {
      title: 'Web UI Specialist',
      company: 'Digital Agency',
      period: '2020 – 2022',
      details: 'Worked closely with design teams to implement component-based interfaces and improve accessibility across client projects.'
    }
  ],
  projects: [
    {
      title: 'Personal Portfolio',
      meta: 'HTML • CSS • JavaScript',
      description: 'A modern single-page portfolio that highlights skills, experience, and project work in a clean format.'
    },
    {
      title: 'Business Landing Page',
      meta: 'Responsive UI',
      description: 'A conversion-focused landing page with strong storytelling, fast load times, and a mobile-first layout.'
    },
    {
      title: 'Task Dashboard',
      meta: 'Frontend Interaction',
      description: 'A polished dashboard concept with dynamic cards, filtering, and interactive state updates.'
    }
  ],
  skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Accessibility', 'Git', 'React Basics', 'UI Prototyping'],
  education: [
    {
      title: 'B.Sc. in Computer Science',
      school: 'University Name',
      period: '2016 – 2020'
    },
    {
      title: 'Diploma in Web Development',
      school: 'Online Learning Program',
      period: '2021'
    }
  ],
  contactMessage: 'I am open to freelance projects, collaboration, and full-time opportunities. Feel free to reach out.'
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

renderResume();
setupNavigation();
