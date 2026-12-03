TaskFlow — Application Architecture

1. Project Overview

TaskFlow is a responsive task management application designed to help users organise, manage and track their daily activities.

2. Technology Stack

* HTML5: Application structure.
* CSS3: Styling and responsive layout.
* JavaScript: Application logic and interactivity.
* Local Storage: Persistent browser-based data storage.

3. Application Architecture

TaskFlow follows a client-side architecture consisting of three layers.

Presentation Layer

* HTML
* CSS
* User Interface

Application Logic Layer

* JavaScript
* DOM Manipulation
* Event Handling
* CRUD Operations

Data Storage Layer

* Browser Local Storage
* Task Data Persistence

4. Architecture Diagram

flowchart TD
    A[User] --> B[HTML and CSS Interface]
    B --> C[JavaScript Application Logic]
    C --> D[Application State]
    D <--> E[Browser Local Storage]
    C --> B

5. Core Functionalities

* Create tasks.
* View tasks.
* Edit existing tasks.
* Delete tasks.
* Mark tasks as completed.
* Filter tasks by status.
* Save tasks after browser refresh.

6. Data Flow

1. The user interacts with the interface.
2. JavaScript processes the interaction.
3. The application updates its task data.
4. Changes are saved to Local Storage.
5. The updated tasks are displayed on the interface.
