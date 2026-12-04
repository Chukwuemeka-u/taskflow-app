TaskFlow – System Architecture

1. Overview

TaskFlow is a client-side task management application built with HTML5, CSS3 and JavaScript.

The application follows a simple three-layer architecture consisting of the presentation layer, application logic layer and data storage layer.

2. Architecture Diagram

flowchart TD
    A[User] --> B[Presentation Layer]
    B --> C[Application Logic Layer]
    C --> D[Application State - Task Array]
    D <--> E[Browser Local Storage]
    C --> F[DOM Updates]
    F --> B

3. Architecture Components

3.1 Presentation Layer

Technologies: HTML5 and CSS3.

Responsibilities:

* Display the application interface.
* Provide task input fields.
* Display task statistics.
* Provide filtering controls.
* Display task cards.
* Handle responsive layouts.

3.2 Application Logic Layer

Technology: JavaScript.

Responsibilities:

* Handle user interactions.
* Create new tasks.
* Edit existing tasks.
* Delete tasks.
* Update task completion status.
* Filter tasks.
* Calculate task statistics.
* Update the user interface dynamically.

3.3 Data Storage Layer

Technology: Browser Local Storage.

Responsibilities:

* Store task information.
* Retrieve previously saved tasks.
* Preserve task data after page refresh.
* Maintain client-side data persistence.

4. Task Data Structure

Each task is represented as a JavaScript object.

Example:

{
    id: 1733200000000,
    title: "Learn JavaScript",
    completed: false
}

The task objects are stored in a JavaScript array.

5. Application Data Flow

1. The user interacts with the interface.
2. JavaScript processes the user’s action.
3. The application updates its task array.
4. Updated task data is saved to Local Storage.
5. The interface is refreshed to display the latest information.

6. Core Application Operations

Operation	Description
Create	Add a new task
Read	Display saved tasks
Update	Edit or complete a task
Delete	Remove a task
Filter	Display tasks by completion status
Statistics	Calculate task totals

7. Architecture Characteristics

* Client-side application.
* No backend server required.
* Browser-based data persistence.
* Event-driven JavaScript.
* Responsive user interface.
* Modular separation of HTML, CSS and JavaScript.

8. Future Architecture Improvements

Potential future improvements include:

* Backend API integration.
* Database integration.
* User authentication.
* Cloud-based task synchronisation.
* Multi-device access.

9. Deployment

The application is deployed through GitHub Pages.

Repository: https://github.com/Chukwuemeka-u/taskflow-app

Live Application: https://chukwuemeka-u.github.io/taskflow-app/
