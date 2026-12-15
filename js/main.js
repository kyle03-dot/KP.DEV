
/* =================================
   KP.DEV - MAIN JAVASCRIPT
================================= */

// Wait for the HTML document to load
document.addEventListener("DOMContentLoaded", () => {
    console.log("KP.DEV Portfolio Loaded!");
});


/* =================================
   FEATURED PROJECTS CAROUSEL
================================= */

const featuredProjects = document.getElementById("featuredProjects");
const prevProject = document.getElementById("prevProject");
const nextProject = document.getElementById("nextProject");
const projectCounter = document.getElementById("projectCounter");

if (featuredProjects && prevProject && nextProject && projectCounter) {

    const projects = Array.from(
        featuredProjects.querySelectorAll(".project-card")
    );

    const totalSlides = projects.length;
    let currentSlide = 0;

    function displayProjects() {

        const firstProject = currentSlide;
        const secondProject = (currentSlide + 1) % totalSlides;

        projects.forEach((project, index) => {
            project.hidden = (
                index !== firstProject &&
                index !== secondProject
            );
        });

        projectCounter.textContent =
            `${String(currentSlide + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
    }

    if (totalSlides > 0) {

        nextProject.addEventListener("click", () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            displayProjects();
        });

        prevProject.addEventListener("click", () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            displayProjects();
        });

        displayProjects();
    }
}


/* =================================
   SCROLL REVEAL ANIMATIONS
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-content,
        .journey-content,
        .focus-grid,
        .interests-content,
        .goals-content,
        .projects-grid,
        .technical-skills-grid,
        .learning-content,
        .contact-grid,
        .message-container,
        .project-card,
        .skill-card,
        .technical-skill-card,
        .contact-card,
        .highlight-card,
        .focus-card,
        .journey-item
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal-on-scroll");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }

});


/* =================================
   INTERACTIVE DEVELOPER TERMINAL
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const terminalForm = document.getElementById("terminalForm");
    const terminalInput = document.getElementById("terminalInput");
    const terminalOutput = document.getElementById("terminalOutput");

    if (!terminalForm || !terminalInput || !terminalOutput) {
        return;
    }


    /* -----------------------------
       AVAILABLE COMMANDS
    ----------------------------- */

    const commands = [
        {
            name: "help",
            description: "Display all available commands"
        },
        {
            name: "about",
            description: "Learn more about me"
        },
        {
            name: "projects",
            description: "Explore my projects"
        },
        {
            name: "skills",
            description: "View my technical skills"
        },
        {
            name: "contact",
            description: "Find my contact information"
        },
        {
            name: "whoami",
            description: "Display developer information"
        },
        {
            name: "clear",
            description: "Clear the terminal"
        }
    ];


    /* -----------------------------
       COMMAND HISTORY
    ----------------------------- */

    let commandHistory = [];
    let historyIndex = -1;
    let savedInput = "";


    /* -----------------------------
       CREATE SUGGESTION PANEL
    ----------------------------- */

    const suggestionPanel = document.createElement("div");

    suggestionPanel.className = "terminal-suggestions";
    suggestionPanel.setAttribute("role", "listbox");
    suggestionPanel.setAttribute("aria-label", "Command suggestions");
    suggestionPanel.hidden = true;

    terminalForm.insertAdjacentElement("afterend", suggestionPanel);


    /* -----------------------------
       TERMINAL OUTPUT FUNCTIONS
    ----------------------------- */

    function addTerminalLine(text, className = "terminal-response") {

        const line = document.createElement("p");

        line.className = className;
        line.textContent = text;

        terminalOutput.appendChild(line);
    }


    function addTerminalLink(text, url) {

        const paragraph = document.createElement("p");
        paragraph.className = "terminal-response";

        const link = document.createElement("a");

        link.href = url;
        link.textContent = text;

        paragraph.appendChild(link);
        terminalOutput.appendChild(paragraph);
    }


    function scrollTerminal() {
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }


    /* -----------------------------
       AUTO-SUGGESTIONS
    ----------------------------- */

    function showSuggestions(value) {

        const searchValue = value.trim().toLowerCase();

        suggestionPanel.innerHTML = "";

        if (!searchValue) {
            suggestionPanel.hidden = true;
            return;
        }

        const matches = commands.filter(command =>
            command.name.startsWith(searchValue) &&
            command.name !== searchValue
        );

        if (matches.length === 0) {
            suggestionPanel.hidden = true;
            return;
        }

        matches.forEach(command => {

            const suggestion = document.createElement("button");

            suggestion.type = "button";
            suggestion.className = "terminal-suggestion";
            suggestion.setAttribute("role", "option");

            const commandName = document.createElement("span");
            commandName.className = "suggestion-name";
            commandName.textContent = command.name;

            const commandDescription = document.createElement("span");
            commandDescription.className = "suggestion-description";
            commandDescription.textContent = command.description;

            suggestion.appendChild(commandName);
            suggestion.appendChild(commandDescription);

            suggestion.addEventListener("click", () => {

                terminalInput.value = command.name;

                suggestionPanel.hidden = true;

                submitCommand(command.name);

                terminalInput.focus();

            });

            suggestionPanel.appendChild(suggestion);

        });

        suggestionPanel.hidden = false;
    }


    terminalInput.addEventListener("input", () => {

        historyIndex = -1;
        showSuggestions(terminalInput.value);

    });


    /* -----------------------------
       EXECUTE COMMANDS
    ----------------------------- */

    function executeCommand(command) {

        const normalizedCommand = command.trim().toLowerCase();

        if (!normalizedCommand) return;

        addTerminalLine(
            `visitor@kp-dev:~$ ${command}`,
            "terminal-line"
        );

        switch (normalizedCommand) {

            case "help":

                addTerminalLine("Available commands:");

                addTerminalLine("about     - Learn more about me");
                addTerminalLine("projects  - Explore my projects");
                addTerminalLine("skills    - View my technical skills");
                addTerminalLine("contact   - Find my contact information");
                addTerminalLine("whoami    - Display developer information");
                addTerminalLine("clear     - Clear the terminal");

                break;


            case "about":

                addTerminalLine(
                    "I'm Kyle Pabon, a Computer Science student interested in software development."
                );

                addTerminalLine(
                    "I'm currently strengthening my programming and web development foundations."
                );

                addTerminalLink("Visit my About page →", "about.html");

                break;


            case "whoami":

                addTerminalLine("Name: Kyle Pabon");
                addTerminalLine("Role: Aspiring Software Developer");
                addTerminalLine("Field: Computer Science");
                addTerminalLine("Currently learning: JavaScript, Python, and Web Development");

                break;


            case "projects":

                addTerminalLine("Here are my current featured projects:");

                addTerminalLine("01 - StudyFlow: Student Productivity Manager");
                addTerminalLine("02 - KP.DEV: Personal Portfolio");
                addTerminalLine("03 - Future Project: Coming Soon");

                addTerminalLink("Explore all projects →", "projects.html");

                break;


            case "skills":

                addTerminalLine("Technologies and tools I'm currently working with:");

                addTerminalLine("Frontend: HTML5, CSS3, JavaScript");
                addTerminalLine("Programming: Python, C");
                addTerminalLine("Database: SQL, MySQL, SQLite");
                addTerminalLine("Tools: Git, GitHub, VS Code");

                addTerminalLink("Explore my skills →", "skills.html");

                break;


            case "contact":

                addTerminalLine(
                    "Interested in connecting or discussing a project?"
                );

                addTerminalLink("Visit my Contact page →", "contact.html");

                break;


            case "clear":

                terminalOutput.innerHTML = "";

                break;


            default:

                addTerminalLine(
                    `Command not found: ${command}. Type "help" to see available commands.`,
                    "terminal-error"
                );

        }

        scrollTerminal();
    }


    /* -----------------------------
       SUBMIT COMMAND
    ----------------------------- */

    function submitCommand(command) {

        const cleanCommand = command.trim();

        if (!cleanCommand) return;

        commandHistory.push(cleanCommand);

        historyIndex = -1;
        savedInput = "";

        suggestionPanel.hidden = true;

        executeCommand(cleanCommand);

        terminalInput.value = "";
    }


    terminalForm.addEventListener("submit", (event) => {

        event.preventDefault();

        submitCommand(terminalInput.value);

    });


    /* -----------------------------
       KEYBOARD NAVIGATION
    ----------------------------- */

    terminalInput.addEventListener("keydown", (event) => {

        if (event.key === "ArrowUp") {

            event.preventDefault();

            if (commandHistory.length === 0) return;

            if (historyIndex === -1) {

                savedInput = terminalInput.value;
                historyIndex = commandHistory.length - 1;

            } else if (historyIndex > 0) {

                historyIndex--;

            }

            terminalInput.value = commandHistory[historyIndex];

            showSuggestions(terminalInput.value);

        }


        if (event.key === "ArrowDown") {

            event.preventDefault();

            if (historyIndex === -1) return;

            if (historyIndex < commandHistory.length - 1) {

                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];

            } else {

                historyIndex = -1;
                terminalInput.value = savedInput;

            }

            showSuggestions(terminalInput.value);

        }


        if (event.key === "Escape") {

            suggestionPanel.hidden = true;

        }

    });


    /* -----------------------------
       CLOSE SUGGESTIONS WHEN CLICKING
       OUTSIDE THE TERMINAL INPUT
    ----------------------------- */

    document.addEventListener("click", (event) => {

        if (
            !terminalForm.contains(event.target) &&
            !suggestionPanel.contains(event.target)
        ) {
            suggestionPanel.hidden = true;
        }

    });

});
