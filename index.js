// =====================
// YOUR PERSONAL DETAILS
// =====================
const ME = {
  name: 'Mukhodobwane Vhutalihandivho',
  role: 'Final Year CS Student | Aspiring Software Engineer',
  location: 'Johannesburg, South Africa',
  university: 'University of Johannesburg',
  degree: 'BSc Computer Science',
  graduationYear: '2026',
  email: 'mukhodobwanevhutali@gmail.com',
  github: 'https://github.com/vhutali0504',
  linkedin: 'https://linkedin.com/in/mukhodobwanev',
  about: `Computer Science Student | Aspiring Software Engineer & Cybersecurity Enthusiast. 
          Hi, I’m Mukhodowane Vhutalihandivho, a Computer Science student passionate about software development and cybersecurity. 
            I enjoy building projects that challenge my creativity, learning new technologies, and solving real-world problems. 
            Outside of coding, I love reading, exploring tech trends, watching anime, and staying active through sports. 
            My goal is to grow into a versatile tech professional who creates innovative solutions and makes a positive impact in the tech world.
  `,
 skills: {
  'Languages':     'JavaScript, Java, Python, C#, C++, Visual Basic, SQL',
  'Web':           'HTML, CSS, Node.js, Express, REST APIs',
  'Database':      'PostgreSQL, MySQL',
  'Mathematics':   'Calculus, Linear Algebra, Mathematical Modelling',
  'CS Concepts':   'Data Structures, Algorithms, OOP, Algorithmic Thinking',
  'Soft Skills':   'Problem Solving, Logical Reasoning, Peer Mentoring',
  'Tools':         'Git, GitHub, Postman, VS Code',
  },
  projects: [
    {
      name: 'Job Application Tracker',
      tech: 'Node.js, Express, PostgreSQL, JWT',
      description: 'A full-stack REST API for tracking job applications with authentication',
      github: 'https://github.com/vhutali0504/job-tracker-api',
      live: 'https://job-application-tracking1.netlify.app/',
    },
   
  ],
  experience: [
    {
      role: 'Peer Mentor',
      company: 'StudyTrust',
      period: '2026 - Present',
      description: 'Mentoring 2 students, supporting academic development',
    }
  ]
};

// =====================
// COMMANDS
// =====================
const commands = {

  help: () => `
<span class="section-title">Available Commands:</span>

<table>
  <tr><td>whoami</td><td>Display my summary</td></tr>
  <tr><td>about</td><td>Learn more about me</td></tr>
  <tr><td>skills</td><td>My tech stack</td></tr>
  <tr><td>projects</td><td>Things I've built</td></tr>
  <tr><td>experience</td><td>My experience</td></tr>
  <tr><td>education</td><td>My academic background</td></tr>
  <tr><td>contact</td><td>Get in touch</td></tr>
  <tr><td>clear</td><td>Clear the terminal</td></tr>
</table>`,

  whoami: () => `
<span class="section-title">${ME.name}</span>
${ME.role}
📍 ${ME.location}
🎓 ${ME.university}
`,

  about: () => `
<span class="section-title">About Me</span>
${ME.about}
`,

  skills: () => `
<span class="section-title">Tech Stack</span>
<table>
  ${Object.entries(ME.skills).map(([key, val]) =>
    `<tr><td>${key}</td><td>${val}</td></tr>`
  ).join('')}
</table>`,

  projects: () => `
<span class="section-title">Projects</span>
${ME.projects.map((p, i) => `
<span class="highlight">[${i + 1}] ${p.name}</span>
    Tech: ${p.tech}
    ${p.description}
    GitHub: <a href="${p.github}" target="_blank">${p.github}</a>
    ${p.live ? `Live: <a href="${p.live}" target="_blank">${p.live}</a>` : ''}
`).join('\n')}`,

  experience: () => `
<span class="section-title">Experience</span>
${ME.experience.map(e => `
<span class="highlight">${e.role}</span> @ ${e.company}
    ${e.period}
    ${e.description}
`).join('\n')}`,

  education: () => `
<span class="section-title">Education</span>
<span class="highlight">${ME.degree}</span>
    ${ME.university}
    Expected graduation: ${ME.graduationYear}
    Relevant: Data Structures, Software Engineering, Algorithms
`,

  contact: () => `
<span class="section-title">Contact</span>
<table>
  <tr><td>Email</td><td><a href="mailto:${ME.email}">${ME.email}</a></td></tr>
  <tr><td>GitHub</td><td><a href="${ME.github}" target="_blank">${ME.github}</a></td></tr>
  <tr><td>LinkedIn</td><td><a href="${ME.linkedin}" target="_blank">${ME.linkedin}</a></td></tr>
</table>`,

  clear: () => null,
};

// =====================
// TERMINAL LOGIC
// =====================
const input = document.getElementById('terminalInput');
const output = document.getElementById('output');
const terminalBody = document.getElementById('terminalBody');

// Focus input when clicking anywhere on terminal
terminalBody.addEventListener('click', () => input.focus());

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    input.value = '';

    if (!cmd) return;

    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }

    const result = commands[cmd];
    const responseHTML = result
      ? result()
      : `<span class="error">Command not found: '${cmd}'. Type 'help' for available commands.</span>`;

    const block = document.createElement('div');
    block.classList.add('output');
    block.innerHTML = `
      <p class="command-echo">visitor@portfolio:~$ ${cmd}</p>
      <p>${responseHTML}</p>
    `;

    output.appendChild(block);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }
});