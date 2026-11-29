
/* =====================================
   MULTIVERSE - INTERACTIVE JAVASCRIPT
===================================== */

// LESSON DATABASE

const lessons = [
  {
    id: 1,
    title: "Introduction to Multimedia",
    category: "Fundamentals",
    icon: "🌐",
    duration: "5 min",
    description: "Discover what multimedia is and how different forms of media work together.",
    content: [
      {
        heading: "What is Multimedia?",
        text: "Multimedia is the combination of multiple forms of media to communicate information. It combines elements such as text, images, audio, video, animation and interactive content."
      },
      {
        heading: "Why is Multimedia Important?",
        text: "Multimedia makes communication more engaging, understandable and memorable. It allows information to be presented in different ways to suit different audiences."
      },
      {
        heading: "Applications of Multimedia",
        text: "Multimedia is widely used in education, entertainment, advertising, healthcare, business presentations, gaming and digital communication."
      }
    ],
    example: "Imagine an online educational course. It might contain written explanations, instructional videos, audio narration, illustrations and interactive quizzes. Together, these elements form a multimedia experience.",
    questions: [
      {
        question: "What is multimedia?",
        options: [
          "A combination of different media",
          "Only written documents",
          "Only photographs",
          "A type of computer hardware"
        ],
        answer: 0,
        explanation: "Multimedia combines several media formats, such as text, images, audio, video and animation."
      },
      {
        question: "Which of these is a multimedia application?",
        options: [
          "A blank notebook",
          "An interactive learning website",
          "A plain sheet of paper",
          "A basic pencil"
        ],
        answer: 1,
        explanation: "An interactive learning website can combine text, images, videos, audio and quizzes."
      },
      {
        question: "Where is multimedia commonly used?",
        options: [
          "Education",
          "Entertainment",
          "Advertising",
          "All of the above"
        ],
        answer: 3,
        explanation: "Multimedia has applications across education, entertainment, advertising and many other industries."
      }
    ]
  },

  {
    id: 2,
    title: "Digital Images & Graphics",
    category: "Visual Media",
    icon: "🎨",
    duration: "7 min",
    description: "Explore pixels, image resolution, colour and digital image formats.",
    content: [
      {
        heading: "Understanding Digital Images",
        text: "A digital image is a visual representation stored in a digital format. Images can be captured using cameras, created through software or generated digitally."
      },
      {
        heading: "Raster and Vector Graphics",
        text: "Raster graphics are made of individual pixels. Vector graphics use mathematical paths and shapes, allowing them to scale without losing sharpness."
      },
      {
        heading: "Image Formats",
        text: "JPEG is widely used for photographs. PNG supports transparency. GIF supports simple animation. SVG is useful for scalable vector graphics, while WebP offers efficient image compression."
      }
    ],
    example: "A digital photograph is commonly saved as JPEG, while a company logo may be created as an SVG so that it stays sharp at different sizes.",
    questions: [
      {
        question: "What is a raster image made of?",
        options: ["Pixels", "Sound waves", "Mathematical equations only", "Video clips"],
        answer: 0,
        explanation: "Raster images consist of a grid of tiny pixels."
      },
      {
        question: "Which format is commonly used for vector graphics?",
        options: ["MP3", "SVG", "WAV", "MP4"],
        answer: 1,
        explanation: "SVG uses vector paths and shapes, so graphics can scale without becoming pixelated."
      },
      {
        question: "Which image format supports transparency?",
        options: ["MP3", "WAV", "PNG", "TXT"],
        answer: 2,
        explanation: "PNG supports transparent areas through an alpha channel."
      }
    ]
  },

  {
    id: 3,
    title: "Understanding Audio",
    category: "Audio Media",
    icon: "🎧",
    duration: "6 min",
    description: "Learn about digital sound, recording and audio formats.",
    content: [
      {
        heading: "What is Digital Audio?",
        text: "Digital audio represents sound using digital data. It can include speech, music, environmental sounds and sound effects."
      },
      {
        heading: "Audio Recording",
        text: "Audio is captured using microphones and converted into digital information. Important concepts include sampling rate, bit depth and bit rate."
      },
      {
        heading: "Audio Formats",
        text: "MP3 is a popular compressed format. WAV often stores uncompressed audio. AAC provides efficient compression, while FLAC supports lossless compression."
      }
    ],
    example: "A podcast uses recorded speech, background music and sound effects to create an engaging listening experience.",
    questions: [
      {
        question: "Which is an audio file format?",
        options: ["PNG", "SVG", "MP3", "JPEG"],
        answer: 2,
        explanation: "MP3 is a widely used compressed digital audio format."
      },
      {
        question: "What does a microphone capture?",
        options: ["Sound", "Photographs", "Text", "Animations"],
        answer: 0,
        explanation: "A microphone captures sound and converts it into an electrical signal."
      },
      {
        question: "Which format can store lossless audio?",
        options: ["GIF", "FLAC", "JPEG", "SVG"],
        answer: 1,
        explanation: "FLAC provides lossless audio compression."
      }
    ]
  },

  {
    id: 4,
    title: "Video & Film Production",
    category: "Video Media",
    icon: "🎬",
    duration: "8 min",
    description: "Discover video production, editing, storytelling and transitions.",
    content: [
      {
        heading: "Understanding Video",
        text: "Video is made up of a sequence of images called frames. When displayed rapidly, these frames create the perception of continuous motion."
      },
      {
        heading: "Stages of Video Production",
        text: "Video production usually involves three stages: pre-production, production and post-production. Planning takes place before recording, while editing and finishing happen afterward."
      },
      {
        heading: "Video Editing",
        text: "Editing involves arranging clips, trimming footage, adding transitions, adjusting colour, incorporating titles and synchronizing audio."
      }
    ],
    example: "A tutorial video may combine camera footage, screen recordings, text overlays, narration, background music and transitions.",
    questions: [
      {
        question: "What creates the illusion of motion in video?",
        options: ["A single image", "A sequence of frames", "A text document", "A sound file"],
        answer: 1,
        explanation: "A rapid sequence of frames creates the perception of movement."
      },
      {
        question: "Which stage involves arranging clips and adding transitions?",
        options: ["Pre-production", "Post-production", "Distribution only", "Research only"],
        answer: 1,
        explanation: "Editing is generally part of the post-production stage."
      },
      {
        question: "What is a storyboard used for?",
        options: ["Planning visual scenes", "Recording sound", "Compressing images", "Storing files"],
        answer: 0,
        explanation: "A storyboard visually plans the sequence of scenes before production."
      }
    ]
  },

  {
    id: 5,
    title: "Animation & Motion Graphics",
    category: "Animation",
    icon: "✨",
    duration: "7 min",
    description: "Understand animation principles, keyframes and motion graphics.",
    content: [
      {
        heading: "What is Animation?",
        text: "Animation creates the appearance of movement by displaying changing images or objects over time."
      },
      {
        heading: "Keyframes",
        text: "Keyframes define important points in an animation. Animation software calculates the changes between these points to create smooth motion."
      },
      {
        heading: "Motion Graphics",
        text: "Motion graphics combine graphic design with movement. They are used in animated titles, advertisements, presentations, explainer videos and digital interfaces."
      }
    ],
    example: "An animated logo might begin as a small shape, expand, rotate and transform into the final company symbol.",
    questions: [
      {
        question: "What is a keyframe?",
        options: ["An important point in an animation", "A sound recording", "An image format", "A video camera"],
        answer: 0,
        explanation: "Keyframes define important positions or properties at specific times."
      },
      {
        question: "What do motion graphics combine?",
        options: ["Only audio", "Graphic design and movement", "Only photography", "Only text documents"],
        answer: 1,
        explanation: "Motion graphics bring visual design elements to life through movement."
      },
      {
        question: "Which is an example of animation?",
        options: ["A static photograph", "A moving animated logo", "A plain paragraph", "An audio recording"],
        answer: 1,
        explanation: "An animated logo uses movement to transform or display visual elements."
      }
    ]
  },

  {
    id: 6,
    title: "Typography & Text",
    category: "Visual Media",
    icon: "🔤",
    duration: "5 min",
    description: "Explore fonts, spacing, text hierarchy and readability.",
    content: [
      {
        heading: "What is Typography?",
        text: "Typography is the art and technique of arranging text. It involves choosing typefaces, sizes, spacing and alignment to communicate information effectively."
      },
      {
        heading: "Font Families",
        text: "Serif fonts have small finishing strokes, while sans-serif fonts generally have cleaner letter shapes. Display fonts are often used for decorative headings."
      },
      {
        heading: "Visual Hierarchy",
        text: "Visual hierarchy helps readers understand what is most important. Headings, font sizes, weights, spacing and contrast guide the reader through content."
      }
    ],
    example: "A website might use a large bold heading, medium-sized subheadings and smaller body text to organize its content.",
    questions: [
      {
        question: "What is typography?",
        options: ["Arranging text visually", "Editing audio", "Recording video", "Drawing animations"],
        answer: 0,
        explanation: "Typography concerns the visual arrangement and presentation of text."
      },
      {
        question: "Which font category has small finishing strokes?",
        options: ["Sans-serif", "Serif", "Monospace only", "Display only"],
        answer: 1,
        explanation: "Serif typefaces have small finishing strokes called serifs."
      },
      {
        question: "What helps create visual hierarchy?",
        options: ["Using identical sizes everywhere", "Random spacing", "Different heading sizes and weights", "Removing headings"],
        answer: 2,
        explanation: "Different sizes and weights help communicate the relative importance of information."
      }
    ]
  }
];

// PROJECT DATABASE
// Replace these sample projects with your real work.

const projects = [
  {
    id: 1,
    title: "Creative Graphic Design",
    category: "Graphic Design",
    icon: "🎨",
    description: "Digital posters and creative graphic design experiments.",
    tools: "Photoshop, Canva, Illustrator",
    url: "assets/projects/Banner.jpg",
    src: "assets/projects/Banner.jpg",
    type: "image"
  },
  {
    id: 2,
    title: "Video Production",
    category: "Video Editing",
    icon: "🎬",
    description: "Video editing, storytelling and multimedia presentations.",
    tools: "Premiere Pro, CapCut",
    url: "assets/projects/Project%202%20final.mp4",
    src: "assets/projects/Project%202%20final.mp4",
    type: "video"
  },
  {
    id: 3,
    title: "Motion Graphics",
    category: "Animation",
    icon: "✨",
    description: "Animated graphics and creative motion design.",
    tools: "After Effects",
    url: "assets/projects/animation.gif",
    src: "assets/projects/animation.gif",
    type: "gif"
  },
  {
    id: 6,
    title: "Interactive Web Design",
    category: "Web Design",
    icon: "💻",
    description: "Interactive digital interfaces and creative web experiences.",
    tools: "HTML, CSS, JavaScript",
    url: "assets/projects/webpage/index.html",
    src: "assets/projects/webpage/index.html",
    type: "website"
  }
];
function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (project) {
    window.location.href = project.url;
  }
}
// STATE

let currentLesson = null;
let currentQuestion = 0;
let selectedAnswers = [];
let quizSubmitted = false;
let activeLessonFilter = "All";
let activeProjectFilter = "All";

const $ = selector => document.querySelector(selector);

function getSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

let completedLessons = getSaved("mv-completed", []);
let quizScores = getSaved("mv-scores", {});

function saveProgress() {
  localStorage.setItem("mv-completed", JSON.stringify(completedLessons));
  localStorage.setItem("mv-scores", JSON.stringify(quizScores));
  updateProgress();
}

// PROGRESS DASHBOARD

function updateProgress() {
  const percentage = Math.round(
    (completedLessons.length / lessons.length) * 100
  );

  $("#progressText").textContent = `${percentage}% Completed`;
  $("#progressNumber").textContent = `${percentage}%`;
  $("#progressSubtext").textContent =
    percentage === 100
      ? "Amazing! You completed every lesson."
      : `${completedLessons.length} of ${lessons.length} lessons completed.`;

  $("#progressRing").style.background =
    `conic-gradient(#a78bfa ${percentage * 3.6}deg,rgba(255,255,255,.15) 0deg)`;
}

// LESSON CARDS

function renderLessons() {
  const query = $("#lessonSearch").value.toLowerCase();

  const filtered = lessons.filter(lesson => {
    const matchesCategory =
      activeLessonFilter === "All" ||
      lesson.category === activeLessonFilter;

    const matchesSearch =
      (lesson.title + lesson.description + lesson.category)
        .toLowerCase()
        .includes(query);

    return matchesCategory && matchesSearch;
  });

  $("#lessonGrid").innerHTML = filtered.length
    ? filtered.map(lesson => `
      <article class="lesson-card">
        <div class="lesson-art">
          ${lesson.icon}
          ${completedLessons.includes(lesson.id)
            ? '<span class="completed-label">✓ COMPLETED</span>'
            : ''}
        </div>

        <div class="lesson-info">
          <span class="lesson-category">${lesson.category}</span>
          <h3>${lesson.title}</h3>
          <p>${lesson.description}</p>

          <div class="lesson-card-bottom">
            <span class="lesson-duration">◷ ${lesson.duration}</span>
            <button class="lesson-open" data-lesson="${lesson.id}">
              ${completedLessons.includes(lesson.id) ? "Review Lesson ↗" : "Start Lesson ↗"}
            </button>
          </div>
        </div>
      </article>
    `).join("")
    : '<p class="empty-state">No lessons found. Try another search.</p>';
}

// LESSON DISPLAY

function openLesson(id) {
  currentLesson = lessons.find(lesson => lesson.id === id);
  if (!currentLesson) return;

  $("#lessonCategory").textContent = currentLesson.category;
  $("#lessonTitle").textContent = currentLesson.title;
  $("#lessonDescription").textContent = currentLesson.description;
  $("#lessonMeta").innerHTML =
    `<span>◷ ${currentLesson.duration}</span><span>📚 ${currentLesson.content.length} topics</span><span>❓ ${currentLesson.questions.length} questions</span>`;

  $("#lessonBody").innerHTML = `
    ${currentLesson.content.map((item, index) => `
      <article class="lesson-content-card">
        <h3><span class="gradient-text">0${index + 1}.</span> ${item.heading}</h3>
        <p>${item.text}</p>
      </article>
    `).join("")}

    <article class="lesson-content-card example">
      <h3>💡 Real-world example</h3>
      <p>${currentLesson.example}</p>
    </article>
  `;

  $("#lessons").classList.add("hidden");
  $("#lessonView").classList.remove("hidden");
  $("#quizView").classList.add("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// QUIZ ENGINE

function startQuiz() {
  currentQuestion = 0;
  selectedAnswers = new Array(currentLesson.questions.length).fill(null);
  quizSubmitted = false;

  $("#lessonView").classList.add("hidden");
  $("#quizView").classList.remove("hidden");
  $("#quizResult").classList.add("hidden");
  $("#quizContent").classList.remove("hidden");

  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = currentLesson.questions[currentQuestion];
  const total = currentLesson.questions.length;

  $("#quizProgressText").textContent =
    `Question ${currentQuestion + 1} of ${total}`;

  $("#quizProgressBar").style.width =
    `${((currentQuestion + 1) / total) * 100}%`;

  $("#quizContent").innerHTML = `
    <div class="question-card">
      <span class="lesson-category">QUESTION ${currentQuestion + 1}</span>
      <h3>${question.question}</h3>

      <div class="options-list">
        ${question.options.map((option, index) => `
          <button class="option ${
            selectedAnswers[currentQuestion] === index ? "selected" : ""
          }" data-answer="${index}" ${quizSubmitted ? "disabled" : ""}>
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            ${option}
          </button>
        `).join("")}
      </div>

      <p class="quiz-feedback" id="questionFeedback"></p>

      <div class="quiz-navigation">
        <button class="btn btn-outline" id="previousQuestion"
          ${currentQuestion === 0 ? "disabled" : ""}>
          ← Previous
        </button>

        ${
          currentQuestion === total - 1
            ? `<button class="btn btn-primary" id="submitQuiz"
                ${selectedAnswers.includes(null) ? "disabled" : ""}>
                Submit Quiz ✓
               </button>`
            : `<button class="btn btn-primary" id="nextQuestion"
                ${selectedAnswers[currentQuestion] === null ? "disabled" : ""}>
                Next Question →
               </button>`
        }
      </div>
    </div>
  `;

  $("#previousQuestion")?.addEventListener("click", () => {
    currentQuestion--;
    renderQuestion();
  });

  $("#nextQuestion")?.addEventListener("click", () => {
    currentQuestion++;
    renderQuestion();
  });

  $("#submitQuiz")?.addEventListener("click", showQuizResult);

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      if (quizSubmitted) return;

      selectedAnswers[currentQuestion] =
        Number(button.dataset.answer);

      renderQuestion();
    });
  });
}

// QUIZ RESULTS

function showQuizResult() {
  quizSubmitted = true;

  const total = currentLesson.questions.length;

  const score = currentLesson.questions.reduce(
    (sum, question, index) =>
      sum + (selectedAnswers[index] === question.answer ? 1 : 0),
    0
  );

  const percentage = Math.round((score / total) * 100);

  quizScores[currentLesson.id] = Math.max(
    quizScores[currentLesson.id] || 0,
    score
  );

  // Only award completion when all questions are correct.
  if (score === total && !completedLessons.includes(currentLesson.id)) {
    completedLessons.push(currentLesson.id);
  }

  saveProgress();

  $("#quizContent").classList.add("hidden");

  $("#quizResult").classList.remove("hidden");

  $("#quizResult").innerHTML = `
    <div class="result-icon">
      ${percentage === 100 ? "🏆" : percentage >= 60 ? "🌟" : "💪"}
    </div>

    <span class="eyebrow">QUIZ COMPLETED</span>

    <h3>${percentage === 100 ? "Perfect Score!" : percentage >= 60 ? "Great Work!" : "Keep Practising!"}</h3>

    <div class="result-score">
      <span class="gradient-text">${score}/${total}</span>
    </div>

    <p>You scored ${percentage}%. ${
      score === total
        ? "You have successfully completed this lesson!"
        : "Review the explanations below and try again to complete the lesson."
    }</p>

    <div class="answer-review">
      ${currentLesson.questions.map((question, index) => `
        <div class="review-item">
          <strong>${index + 1}. ${question.question}</strong>
          <p class="${
            selectedAnswers[index] === question.answer ? "review-correct" : "review-wrong"
          }">
            ${selectedAnswers[index] === question.answer
              ? "✓ Correct"
              : `✗ Correct answer: ${question.options[question.answer]}`}
          </p>
          <small>${question.explanation}</small>
        </div>
      `).join("")}
    </div>

    <div class="result-actions">
      <button class="btn btn-outline" id="retryQuiz">Try Again ↺</button>
      <button class="btn btn-primary" id="finishQuiz">Back to Lessons →</button>
    </div>
  `;

  $("#retryQuiz").addEventListener("click", startQuiz);

  $("#finishQuiz").addEventListener("click", () => {
    $("#quizView").classList.add("hidden");
    $("#lessons").classList.remove("hidden");
    renderLessons();
    window.scrollTo({ top: $("#lessons").offsetTop - 75, behavior: "smooth" });
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// PROJECT GALLERY


function renderProjects() {
  const grid = document.getElementById("projectGrid");

  grid.innerHTML = projects.map(project => {
    let preview = "";

    if (project.type === "image" || project.type === "gif") {
      preview = `
        <img src="${project.src}" alt="${project.title}">
      `;
    } else if (project.type === "video") {
      preview = `
        <video muted playsinline preload="metadata" controls>
          <source src="${project.src}" type="video/mp4">
        </video>
      `;
    } else if (project.type === "website") {
      preview = `
        <div class="website-preview">
          <span>💻</span>
          <p>Interactive Website</p>
        </div>
      `;
    }

    return `
      <article class="project-card">

        <div class="project-preview">
          ${preview}
        </div>

        <div class="project-info">
          <span class="project-category">${project.category}</span>

          <h3>${project.icon} ${project.title}</h3>

          <p>${project.description}</p>

          <p class="project-tools">
            <strong>Tools:</strong> ${project.tools}
          </p>

          <a
            class="project-open"
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Project ↗
          </a>
        </div>

      </article>
    `;
  }).join("");
}

renderProjects();

// PROJECT MODAL

function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;

  $("#modalIcon").textContent = project.icon;
  $("#modalCategory").textContent = project.category;
  $("#modalTitle").textContent = project.title;
  $("#modalDescription").textContent =
    project.description + " " + project.details;
  $("#modalTools").textContent = "TOOLS: " + project.tools;

  $("#projectModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  $("#projectModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// FILTER CONTROLS

$("#lessonFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeLessonFilter = button.dataset.filter;

  document.querySelectorAll("#lessonFilters .filter-btn")
    .forEach(item => item.classList.remove("active"));

  button.classList.add("active");
  renderLessons();
});

$("#projectFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeProjectFilter = button.dataset.filter;

  document.querySelectorAll("#projectFilters .filter-btn")
    .forEach(item => item.classList.remove("active"));

  button.classList.add("active");
  renderProjects();
});

$("#lessonSearch").addEventListener("input", renderLessons);
$("#projectSearch").addEventListener("input", renderProjects);

// EVENT DELEGATION

$("#lessonGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-lesson]");
  if (button) openLesson(Number(button.dataset.lesson));
});

$("#projectGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-project]");
  if (button) openProject(Number(button.dataset.project));
});

// NAVIGATION

$("#menuToggle").addEventListener("click", () => {
  const menu = $("#navLinks");
  menu.classList.toggle("open");
  $("#menuToggle").textContent =
    menu.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-link,.brand[href]").forEach(link => {
  link.addEventListener("click", () => {
    $("#navLinks").classList.remove("open");
    $("#menuToggle").textContent = "☰";
  });
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item =>
      item.classList.remove("active")
    );
    link.classList.add("active");
  });
});

// THEME SWITCHER

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");

  $("#themeToggle").textContent = isLight ? "☾" : "☀";

  localStorage.setItem("mv-theme", isLight ? "light" : "dark");
});

if (localStorage.getItem("mv-theme") === "light") {
  document.body.classList.add("light-mode");
  $("#themeToggle").textContent = "☾";
}

// CREATIVE LAB: COLOUR

$("#colorPicker").addEventListener("input", event => {
  const colour = event.target.value;

  $("#colorPreview").style.background = colour;
  $("#colorValue").textContent = colour.toUpperCase();
});

// CREATIVE LAB: TYPOGRAPHY

$("#fontSlider").addEventListener("input", event => {
  const size = event.target.value;

  $("#typePreview").style.fontSize = `${size}px`;
  $("#fontSizeValue").textContent = size;
});

$("#fontSelector").addEventListener("change", event => {
  $("#typePreview").style.fontFamily = event.target.value;
});

// CREATIVE LAB: ANIMATION

$("#playAnimation").addEventListener("click", () => {
  $("#animationBall").classList.add("playing");
});

$("#resetAnimation").addEventListener("click", () => {
  $("#animationBall").classList.remove("playing");
});

// LESSON NAVIGATION

$("#startQuiz").addEventListener("click", startQuiz);

$("#backToLessons").addEventListener("click", () => {
  $("#lessonView").classList.add("hidden");
  $("#lessons").classList.remove("hidden");

  renderLessons();

  window.scrollTo({
    top: $("#lessons").offsetTop - 75,
    behavior: "smooth"
  });
});

$("#backToLesson").addEventListener("click", () => {
  $("#quizView").classList.add("hidden");
  $("#lessonView").classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// CONTACT FORM

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contactName").value.trim();
  const email = $("#contactEmail").value.trim();
  const subject = $("#contactSubject").value.trim();
  const message = $("#contactMessage").value.trim();

  if (!name || !email || !subject || !message) return;

  const body = `Hello,\n\n${message}\n\nRegards,\n${name}\n${email}`;

  // Opens the visitor's configured email application.
  const mailto = `mailto:YOUR_EMAIL@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  $("#contactFeedback").textContent =
    "Opening your email application...";

  window.location.href = mailto;
});

// MODAL EVENTS

$("#closeModal").addEventListener("click", closeProject);

$("#projectModal").addEventListener("click", event => {
  if (event.target === $("#projectModal")) closeProject();
});

$("#modalContact").addEventListener("click", closeProject);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProject();
});

// SCROLL EFFECTS

window.addEventListener("scroll", () => {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  $("#scrollProgress").style.width = `${percentage}%`;

  $("#backToTop").classList.toggle(
    "show",
    window.scrollY > 450
  );
});

$("#backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// INITIALIZE WEBSITE

function initializeWebsite() {
  $("#year").textContent = new Date().getFullYear();

  renderLessons();
  renderProjects();
  updateProgress();
}

initializeWebsite();
