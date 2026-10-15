# Extensions Manager UI

A responsive and interactive browser extensions management dashboard built with HTML5, CSS3, and vanilla JavaScript. This project provides a clean interface for viewing, managing, filtering, and organizing browser extensions, with support for active and inactive states and customizable color themes.

The project was developed as a solution to the **Browser Extensions Manager UI** challenge by [Frontend Mentor](https://www.frontendmentor.io/), with a focus on responsive design, interactive functionality, and translating static design references into a functional web application.

## Live Demo

🌐 **[Explore the Live Application](https://extensions-manager-ui.netlify.app/)**

## Project Preview

![Extensions Manager UI Preview](preview.jpg)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Application Functionality](#application-functionality)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Implementation Details](#implementation-details)
- [Responsive Design](#responsive-design)
- [Accessibility and Usability](#accessibility-and-usability)
- [Learning Outcomes](#learning-outcomes)
- [Future Improvements](#future-improvements)
- [Design Challenge](#design-challenge)
- [Author](#author)
- [License](#license)

## Overview

The Extensions Manager UI is a frontend project that recreates a browser extensions management interface. It allows users to interact with a collection of extensions through a straightforward dashboard without navigating through multiple pages.

The interface presents extension information in individual cards, making it easy to scan the available extensions and identify which ones are currently enabled or disabled.

Beyond the visual interface, the application incorporates client-side functionality for changing extension states, filtering the displayed collection, removing entries, and switching the color theme.

The project demonstrates how core web technologies can be combined to create an interactive user interface without relying on a frontend framework or external UI library.

### Project Goals

- Recreate the supplied desktop and mobile design references as closely as practical.
- Build a responsive layout that adapts to different screen sizes.
- Implement functional controls using vanilla JavaScript.
- Organize extension information separately from the HTML markup using JSON data.
- Provide clear visual feedback for interactive elements.
- Maintain a simple project structure that is easy to understand, maintain, and extend.

## Features

### 1. Extension Listing

Extensions are presented in a card-based layout that organizes their information into a consistent visual structure.

Each extension entry can display its associated icon, name, description, and current active or inactive state. This allows users to browse the collection and understand the purpose and status of each extension at a glance.

### 2. Active and Inactive States

Each extension has an enabled or disabled state that users can change through an interactive toggle control.

- **Active:** Indicates that the extension is enabled within the application's interface.
- **Inactive:** Indicates that the extension is disabled within the application's interface.

The interface updates to reflect state changes so users can distinguish between enabled and disabled entries.

**Note:** This is a frontend demonstration. Changing a state in this project does not enable or disable an actual browser extension.

### 3. Extension Filtering

The application provides filtering controls to help users navigate the extension collection.

Available filter categories include:

- **All:** Displays all extensions currently present in the interface.
- **Active:** Displays extensions marked as active.
- **Inactive:** Displays extensions marked as inactive.

Filtering is based on each extension's current state. This allows the displayed list to change dynamically as users interact with the toggle controls.

### 4. Extension Removal

Users can remove individual extensions from the displayed collection through the available removal control.

This functionality demonstrates client-side list management and the ability to update the interface in response to user actions.

Removed entries are excluded from the current in-memory collection. Unless persistent storage has been implemented, a page reload may restore the original entries from the local JSON data.

### 5. Theme Switching

The interface supports switching between available color themes to provide a different visual appearance.

Theme selection updates the interface styling, demonstrating how CSS and JavaScript can work together to support theme customization.

The design follows the color palette and typography guidance provided with the original challenge.

### 6. Responsive Layout

The dashboard adapts to different viewport sizes, including desktop and mobile screens.

The layout adjusts the arrangement and spacing of extension cards to maintain readability and usability across devices.

### 7. Interactive Feedback

Interactive elements include visual feedback for relevant hover and focus states.

These details help users identify clickable controls, understand available interactions, and navigate the interface more comfortably.

## Application Functionality

| Feature | Description |
|---|---|
| Extension listing | Displays extension information in individual cards. |
| State toggling | Changes an extension's active or inactive state. |
| Filtering | Displays all, active, or inactive extensions. |
| Removal | Removes an extension from the current collection. |
| Theme selection | Switches between available color themes. |
| Responsive layout | Adapts the interface to different screen sizes. |
| Dynamic rendering | Uses locally stored JSON data to populate the interface. |

## Technology Stack

### HTML5

HTML provides the semantic structure of the application, including the page layout, extension cards, filter controls, toggle controls, and other interactive elements.

### CSS3

CSS is responsible for the application's visual presentation, including:

- Layout and alignment.
- Typography and color schemes.
- Extension card styling.
- Spacing and visual hierarchy.
- Responsive behavior.
- Hover and focus states.
- Theme-related styling.

### Vanilla JavaScript

JavaScript provides the interactive behavior of the application without requiring a frontend framework.

It handles functionality such as:

- Rendering extension data.
- Updating active and inactive states.
- Filtering extensions.
- Removing entries from the displayed collection.
- Responding to theme selection.
- Updating the interface following user interactions.

### JSON

The `data.json` file contains the extension data used by the application.

Keeping the content separate from the presentation makes the project easier to maintain and allows extension information to be updated without manually recreating every card in the HTML.

### Deployment

The application is deployed on Netlify and is accessible through the live demo linked above.

## Project Structure

```text
Extensions-Manager-UI/
│
├── assets/
│   └── images/
│       └── Extension icons and other visual assets
│
├── design/
│   └── Desktop and mobile design references
│
├── .gitignore
├── data.json
├── index.html
├── preview.jpg
├── script.js
├── style.css
├── style-guide.md
├── README.md
└── README-template.md
```

### Key Files and Directories

| File or directory | Purpose |
|---|---|
| `index.html` | Defines the structure of the dashboard. |
| `style.css` | Contains layout, styling, responsive rules, and visual states. |
| `script.js` | Implements interactive behavior and DOM updates. |
| `data.json` | Stores the extension information used to populate the interface. |
| `assets/images/` | Contains the visual assets supplied with the challenge. |
| `design/` | Contains the original desktop and mobile design references. |
| `style-guide.md` | Documents the challenge's color palette and typography guidance. |
| `preview.jpg` | Provides a visual preview of the project on GitHub. |

## Getting Started

Follow these instructions to download and run the project locally.

### Prerequisites

You will need:

- A modern web browser, such as Chrome, Firefox, or Edge.
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor.
- Git, if you want to clone the repository using the command line.
- A local development server, such as the VS Code Live Server extension, for convenient development.

No Node.js installation or package manager is required for the basic version of this project.

### 1. Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/BharatBhati14/Extensions-Manager-UI.git
```

### 2. Navigate to the Project Directory

```bash
cd Extensions-Manager-UI
```

### 3. Open the Project

If you use Visual Studio Code, run:

```bash
code .
```

Alternatively, open the project folder directly in your editor.

### 4. Run the Application

Open `index.html` in your browser.

For development, you can also use the Live Server extension in Visual Studio Code:

1. Install Live Server if it is not already installed.
2. Open `index.html`.
3. Select **Go Live** from the editor's status bar.
4. Open the local URL provided by the development server.

Using a local server is recommended because browsers may restrict certain resource-loading operations when pages are opened directly through the `file://` protocol.

## Usage Guide

### Viewing Extensions

Open the application to view the available extensions in the dashboard. Each card provides the relevant extension details and controls.

### Changing an Extension's State

Use the toggle control on an extension card to change its state.

The interface should update the extension's displayed status to reflect the selected state.

### Filtering the Collection

Use the filter controls to switch between:

- All extensions.
- Active extensions.
- Inactive extensions.

The visible collection changes according to the selected filter and the current state of each extension.

### Removing an Extension

Use the removal control associated with an extension to remove it from the displayed collection.

The remaining cards update to reflect the change.

### Switching Themes

Use the theme control provided by the interface to switch between available color schemes.

The interface styling changes to reflect the selected theme.

## Implementation Details

### Data-Driven Rendering

The application uses a separate JSON file to store extension information.

This separates the application's content from its presentation and provides a straightforward way to maintain the collection.

A typical workflow involves loading the extension data, rendering the corresponding interface elements, and connecting each card to the relevant interaction handlers.

### Client-Side State Management

The application manages extension states in the browser using JavaScript.

When a user changes an extension's state, the relevant data and visible interface are updated. The filtering functionality then uses the current state to determine which entries should be displayed.

This approach demonstrates fundamental state-management concepts without introducing the additional complexity of a framework.

### DOM Manipulation

JavaScript interacts with the Document Object Model (DOM) to update the displayed extension collection in response to user actions.

This includes changing the visible list, reflecting state changes, and removing individual entries from the interface.

### Separation of Responsibilities

The project separates its core responsibilities across three primary technologies:

- **HTML:** Structure and content containers.
- **CSS:** Visual presentation and responsive behavior.
- **JavaScript:** Interaction and client-side logic.

Extension data is maintained separately in JSON, helping reduce unnecessary duplication between the content and the markup.

## Responsive Design

The interface is designed to work across desktop and mobile viewport sizes using the provided design references.

Responsive styling helps ensure that the extension cards, page controls, spacing, and typography remain usable as the available screen width changes.

The implementation focuses on:

- Appropriate layout changes for different screen widths.
- Consistent spacing and alignment.
- Readable extension descriptions.
- Usable interactive controls on smaller screens.
- A clear visual hierarchy across devices.

## Accessibility and Usability

The interface incorporates interactive feedback to improve usability.

Important considerations include:

- Providing visible focus states for interactive controls.
- Maintaining sufficient contrast between text and backgrounds.
- Using meaningful labels for controls.
- Ensuring interactive elements are usable with appropriate keyboard interactions.
- Keeping extension information easy to scan and understand.

These are important considerations for a polished frontend implementation. The extent of keyboard and assistive-technology support depends on the final HTML semantics and interaction handling.

## Learning Outcomes

This project provided an opportunity to practice and reinforce several frontend development concepts.

### Responsive UI Development

Translating desktop and mobile design references into a consistent, responsive interface.

### JavaScript and DOM Manipulation

Building interactive functionality by responding to user input and updating page elements dynamically.

### State Management

Maintaining extension states and using them to determine the content displayed by the selected filter.

### Working with JSON

Separating extension information from the presentation layer and using structured data to populate the interface.

### Event Handling

Connecting user actions, such as toggles, filter selection, removal, and theme switching, to the corresponding application behavior.

### CSS Styling and Interaction States

Implementing visual hierarchy, card layouts, responsive styling, and interactive feedback.

### Project Organization

Structuring a small frontend project so that markup, styles, logic, and data have clearly defined responsibilities.

## Future Improvements

The current project focuses on the frontend challenge. Several improvements could extend its functionality and make it more robust.

- **Persistent Preferences:** Store theme selection and extension changes in `localStorage` so they survive page reloads.
- **Search Functionality:** Add a search field to find extensions by name or description.
- **Confirmation Before Removal:** Ask for confirmation before removing an extension.
- **Empty States:** Display a helpful message when a filter returns no results.
- **Undo Removal:** Allow users to restore an extension after removing it.
- **Improved Accessibility:** Add comprehensive keyboard navigation, semantic labels, and screen-reader support.
- **Automated Testing:** Introduce tests for filtering, toggling, removal, and theme selection.
- **TypeScript Migration:** Explore stronger type safety by migrating the JavaScript logic to TypeScript.
- **Framework-Based Version:** Rebuild the application using React to explore component-driven development and more structured state management.

These are potential extensions rather than features claimed to be implemented in the current version.

## Design Challenge

This project was created as a solution to the **Browser Extensions Manager UI** challenge by [Frontend Mentor](https://www.frontendmentor.io/).

The original challenge provides desktop and mobile design references, extension assets, a local JSON data file, and a style guide. The objective is to reproduce the interface and implement its interactive requirements using web technologies.

The project uses the supplied design materials as a foundation while providing a working frontend implementation.

## Author

**Bharat Bhati**

- GitHub: [@BharatBhati14](https://github.com/BharatBhati14)
- Live Demo: [Extensions Manager UI](https://extensions-manager-ui.netlify.app/)
- Repository: [Extensions-Manager-UI](https://github.com/BharatBhati14/Extensions-Manager-UI)

## License

This project was created for educational and portfolio purposes as a solution to a Frontend Mentor challenge.

The original challenge assets and design materials remain subject to their respective terms. If you intend to redistribute this project or its assets, review the applicable licensing terms first.

---

**If you found this project useful, consider giving the repository a star!**
