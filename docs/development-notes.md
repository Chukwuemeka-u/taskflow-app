TaskFlow – Development Notes

1. Project Overview

TaskFlow is a responsive task management application developed using HTML5, CSS3 and JavaScript.

The application allows users to create, view, edit, delete, organise and track daily tasks. It uses browser Local Storage to preserve task data between sessions.

2. Technologies Used

* HTML5 – Application structure.
* CSS3 – Styling, layout and responsive design.
* JavaScript – Application logic and interactivity.
* Browser Local Storage – Persistent client-side data storage.
* GitHub – Version control and source code hosting.
* GitHub Pages – Application deployment.

3. HTML Development

HTML5 was used to create the application’s structure.

Key elements include:

* Header and navigation area.
* Task input form.
* Task statistics dashboard.
* Task filtering controls.
* Task list.
* Footer.

Semantic HTML elements such as header, main, section and footer were used to organise the application.

4. CSS Development

CSS3 was used to create a clean and responsive user interface.

Key concepts implemented:

* Flexbox layout.
* Responsive media queries.
* CSS transitions.
* Hover effects.
* Task card styling.
* Button styling.
* Completed-task visual indicators.
* Responsive statistics dashboard.

5. JavaScript Development

JavaScript powers the application’s functionality.

DOM Manipulation

The document.getElementById() method selects HTML elements for interaction.

The document.createElement() method dynamically creates task elements.

Functions

Functions were created to organise application logic, including:

* displayTasks()
* saveTasks()
* updateTaskStats()

Arrays and Objects

Tasks are stored as JavaScript objects inside an array.

Each task contains:

* A unique ID.
* A task title.
* A completion status.

Event Listeners

Event listeners handle user interactions such as:

* Adding tasks.
* Editing tasks.
* Deleting tasks.
* Completing tasks.
* Filtering tasks.

Array Methods

The project uses:

* forEach() to display tasks.
* filter() to filter and delete tasks.

6. CRUD Operations

TaskFlow implements the four fundamental CRUD operations:

* Create – Add new tasks.
* Read – Display existing tasks.
* Update – Edit task titles and completion status.
* Delete – Remove tasks.

7. Local Storage

Browser Local Storage allows tasks to remain available after refreshing the website.

The application uses:

* localStorage.setItem() to save tasks.
* localStorage.getItem() to retrieve tasks.
* JSON.stringify() to convert JavaScript data into a string.
* JSON.parse() to convert stored data back into JavaScript objects.

8. Task Statistics

A dashboard displays:

* Total tasks.
* Pending tasks.
* Completed tasks.

The statistics update dynamically whenever task data changes.

9. Task Filtering

Users can filter tasks into three categories:

* All.
* Pending.
* Completed.

The application uses JavaScript array filtering to display the selected category.

10. Testing and Debugging

The application was tested to verify:

* Task creation.
* Task editing.
* Task deletion.
* Task completion.
* Task filtering.
* Local Storage persistence.
* Empty-state display.
* Statistics updates.
* Mobile responsiveness.

Issues encountered during development were investigated and resolved through code inspection and testing.

11. Deployment

The application is hosted using GitHub Pages.

Repository: https://github.com/Chukwuemeka-u/taskflow-app

Live Application: https://chukwuemeka-u.github.io/taskflow-app/

12. Key Learning Outcomes

This project provided practical experience with:

* Frontend development.
* JavaScript fundamentals.
* DOM manipulation.
* Event-driven programming.
* CRUD application development.
* Client-side data persistence.
* Responsive web design.
* Debugging and testing.
* GitHub version control.
* Web application deployment.

13. Project Status

Core application functionality, responsive styling, task management and documentation are implemented.

Further improvements may be introduced as the project evolves.
