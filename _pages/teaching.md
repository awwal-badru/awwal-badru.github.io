---
title: "Teaching"
layout: gridlay
sitemap: false
permalink: /teaching/
---

<div data-preview-slot="teaching-main" markdown="1">

### Teaching Philosophy

My teaching philosophy is grounded in **clarity, patience, and a genuine commitment to helping every student grow**. I believe that computing education thrives when instruction is well-structured, expectations are transparent, and students feel supported as they tackle challenging technical concepts. My goal as an educator is to help students build strong technical foundations while fostering curiosity, confidence, and an enduring sense of belonging in computer science.

### Classroom Experience & Pedagogical Approach

With over three years of university-level teaching experience, I have taught programming, mathematics, and information systems to first-generation learners and students with widely varied academic preparation. These experiences have shaped core principles in my instructional practice:

- **Meeting Students Where They Are:** Breaking complex computational problems into manageable, scaffolded steps through worked examples and guided practice.
- **Active Learning & Conceptual Reasoning:** Emphasizing both the *mechanics* of coding (syntax, debugging, execution) and the *reasoning* behind core ideas (design choices, efficiency, trade-offs).
- **Formative Feedback:** Using frequent low-stakes assessments, live coding exercises, and timely feedback to help students monitor their progress and address misconceptions early.
- **Collaborative Problem-Solving:** Structuring peer programming and team projects so students learn from diverse viewpoints and develop interpersonal communication skills essential for industry.

### Connecting Theory to Authentic Systems

Curiosity plays a central role in my classroom. I want students to view computing not merely as abstract exercises, but as a discipline full of creative possibilities and societal impact. 

Drawing on my background as a full-stack software engineer—having engineered applied systems including a statewide **Education Management Information System (EMIS)**, a **Financial Management Information System (FMIS)**, and a **real-time emergency alert platform**—I bring authentic system architectures into the classroom:
- Grounding data structures, database design, and web development in real-world use cases.
- Designing project-based assignments that mirror professional software development workflows (version control, modular architecture, code review, and testing).
- Helping students understand how foundational computing topics directly impact end users and real-world communities.

### Mentorship & Student-Centered Growth

Mentoring is an integral part of my identity as an educator. I have advised and mentored more than **100 students** through academic advising, professional career guidance, and applied software projects. 

I enjoy working closely with students to:
- Guide independent study and capstone projects from initial problem formulation to working, tested systems.
- Coach students on managing project complexity, system debugging, and technical documentation.
- Prepare students for internships, graduate study, and software engineering careers through technical interview preparation and portfolio development.

### Inclusive Pedagogy & Broadening Participation

I am deeply committed to creating welcoming, equitable learning environments where students from all backgrounds thrive. Having taught diverse cohorts of learners, I intentionally incorporate inclusive teaching strategies:
- Designing accessible instructional materials using multiple representations (visual diagrams, code walkthroughs, conceptual analogies, and interactive demos).
- Structuring transparent grading criteria and rubrics so all students understand what success looks like.
- Cultivating classroom norms that encourage curiosity, questions, and mutual respect, ensuring that every learner feels valued and empowered to contribute.

### Responsible Computing in the AI Era

As generative AI tools reshape software engineering, I teach students to be both technically proficient and thoughtfully critical:
- Leveraging AI productively for brainstorming, test generation, and debugging assistance while safeguarding independent problem-solving skills.
- Teaching rigorous code evaluation: verifying correctness, auditing for security vulnerabilities, identifying biases, and recognizing when AI-generated code fails.
- Fostering ethical awareness around software reliability, data privacy, and intellectual property.

<h3 id="courses-prepared-to-teach" data-preview-slot="teaching-courses-heading">Courses Prepared to Teach</h3>
<p data-preview-slot="teaching-courses-intro" style="display: none;"></p>

**Foundational & Core CS:**
- CS 1 / CS 2: Introduction to Computer Science & Programming (Python, Java, C++)
- Object-Oriented Programming & Design
- Data Structures and Algorithms
- Discrete Mathematics & Applied Mathematics for Computing

**Software Engineering & Systems:**
- Software Engineering (Requirements, Architecture, Agile Methodologies, Testing)
- Software Design & System Architecture
- Web and Mobile Application Development (Full-Stack, REST APIs, Cloud Systems)
- Management Information Systems (Database Design, Information Architecture)

**Advanced & Specialized Topics:**
- Software Security/Cybersecurity and Defensive Coding in the AI Era
- Human-Centered Computing & Educational Technologies

</div>

<div data-preview-slot="teaching-current-courses" style="display: none;" markdown="0"></div>

{% if site.data.teaching_exp %}
<div class="about-section teaching jumbotron" data-preview-slot="show-when-faculty" style="display: none;" markdown="0">
  <h3>Previously Taught Courses</h3>
  <ul class="teaching-list">
    {% for t in site.data.teaching_exp %}
      <li class="teaching-entry">
        <div class="teaching-period">{{ t.period }}</div>
        <div class="teaching-content">
          <div class="teaching-title">{{ t.title }}</div>
          {% if t.organization %}
            <div class="teaching-org">{{ t.organization }}</div>
          {% endif %}
          {% if t.courses and t.courses.size > 0 %}
            <ul class="teaching-courses" aria-label="Courses taught">
              {% for c in t.courses %}
                <li class="course">{{ c }}</li>
              {% endfor %}
            </ul>
          {% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}
