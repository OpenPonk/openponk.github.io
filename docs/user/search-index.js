window.OPENPONK_DOCS_INDEX = [
  {
    "id": "getting-started",
    "title": "Getting Started",
    "url": "index.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "opening-the-project-browser",
        "text": "Opening the Project Browser"
      },
      {
        "id": "creating-a-new-project",
        "text": "Creating a New Project"
      },
      {
        "id": "opening-a-built-in-example",
        "text": "Opening a Built-In Example"
      },
      {
        "id": "opening-an-existing-project",
        "text": "Opening an Existing Project"
      },
      {
        "id": "main-workbench-areas",
        "text": "Main Workbench Areas"
      },
      {
        "id": "opening-this-user-guide-anytime",
        "text": "Opening This User Guide Anytime"
      },
      {
        "id": "next-steps",
        "text": "Next Steps"
      }
    ],
    "text": "Getting Started OpenPonk (openponk.org) is an open-source modeling platform developed at FIT CTU for creating and working with conceptual and software engineering diagrams. If you are reading this guide inside OpenPonk, you can use the Quick Setup bar at the bottom of this page to switch UI themes, adjust light canvas or export defaults (in Dark mode), and open the display scaling tool. For all preferences, see Settings and Appearance. Opening the Project Browser The OpenPonk Project Browser is the main starting window for creating and opening projects. It opens automatically when you start OpenPonk with no windows open (you can turn this off with the Open Project Browser on startup checkbox or in Settings and Appearance). In the top Pharo menu bar, click OpenPonk. Inside an open project window, click OpenPonk → New project. Inside this guide: Open OpenPonk Project Browser. OpenPonk button in the top Pharo menu bar OpenPonk Project Browser areas labeled 1 to 6 Recent Projects: Projects saved inside the Pharo image; select one and click Open Selected Recent. Open Project from File...: Load an existing .opp project file from disk. Quick Start: Pick a modeling notation on the left and an empty template or built-in example on the right. Project Name & Create Project: Name the new project and click Create Project (or press Enter). Startup, Settings & User Guide: Toggle Open Project Browser on startup, or open Settings... and User Guide from the top bar. Interactive Tips: Browse short tips with quick action buttons below the top bar. Creating a New Project Open OpenPonk Project Browser. Under Quick Start (3), select a notation in the left list (for example, UML Class Editor, BPMN, ER Diagram, or OntoUML UFO-A). Select an empty template in the right list (for example, Empty UML Class Diagram). Type a name in the project name field (4). Click Create Project (or press Enter in the project name field). Opening a Built-In Example Every notation includes ready-made example projects under Quick Start. Select a notation, pick an example from the template list, and click Create Project. You can also open a few common examples directly from this guide: Open UML Rich Class Example (or select UML Class Editor → Rich Class in Quick Start). Open BPMN Order Fulfillment Example (or select BPMN → Order Fulfillment in Quick Start). Open ER Diagram Order Management Example (or select ER Diagram → Order Management ERD in Quick Start). Opening an Existing Project From Recent Projects (1): In OpenPonk Project Browser, select a project stored in the image and click Open Selected Recent. From an .opp file (2): Click Open Project from File... in OpenPonk Project Browser, or use Project → Open Project... inside an open project window. Drag and drop: Drag an .opp file from your file manager directly onto the OpenPonk window. See Saving and Exporting to learn how .opp project files and Pharo image saves work together. Main Workbench Areas When a project is open, the workbench window is divided into six areas: OpenPonk Workbench areas labeled 1 to 6 Area What It Does Top Toolbar Save, Undo/Redo with history arrows, OpenPonk / Project / Model / Diagram menus, and ? (F1). Project Tree Shows all models and model elements in the project (top-left). Diagrams Lists all diagrams grouped by model; double-click to open (bottom-left). Palette Holds Select (Esc), notation tools, Note, and Boundary. Canvas & Zoom Bar Drawing area with -, 100%, +, and Zoom to Fit along the bottom. Properties Form for viewing and editing the selected element's properties (right). Opening This User Guide Anytime Press F1 inside any project window (jumps straight to the active notation chapter when available). Click the ? button at the right end of the project toolbar. Use OpenPonk → User Guide inside a project window, Help → OpenPonk User Guide in the top Pharo bar, or User Guide in OpenPonk Project Browser. Read the online version in your web browser at openponk.org/docs/user. Next Steps Learn the project structure and Delete vs. Hide in Projects, Models, and Diagrams. Learn drawing, snapping, routing, and layouts in Working with Diagrams. Learn .opp project saving, Pharo image saving, and PNG/SVG/PDF export in Saving and Exporting. Keep Keyboard and Mouse Shortcuts handy while modeling."
  },
  {
    "id": "projects-models-diagrams",
    "title": "Projects, Models, and Diagrams",
    "url": "projects-models-diagrams.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "the-three-level-hierarchy",
        "text": "The Three-Level Hierarchy"
      },
      {
        "id": "using-project-tree-and-diagrams-panels",
        "text": "Using Project Tree and Diagrams Panels"
      },
      {
        "id": "delete-remove-from-model-vs-hide",
        "text": "Delete (Remove from Model) vs. Hide"
      },
      {
        "id": "showing-and-hiding-elements-on-a-diagram",
        "text": "Showing and Hiding Elements on a Diagram"
      },
      {
        "id": "merging-projects-and-models",
        "text": "Merging Projects and Models"
      }
    ],
    "text": "Projects, Models, and Diagrams OpenPonk separates your underlying data from its visual layout using three levels: Project, Model, and Diagram. The Three-Level Hierarchy Project: The top-level container opened in one OpenPonk workbench window and saved into one .opp file. A single project can contain multiple independent models. Model: Stores the actual domain elements, their properties, and their relationships without visual positions or colors. Add another model to the current project with Project → New model.... Diagram: A visual view of one model. One model can have multiple diagrams, and each diagram can display all elements or only a selected subset. Because diagrams share the same underlying model, editing an element's properties or renaming it updates that element everywhere it appears in that model. Using Project Tree and Diagrams Panels Project Tree (top-left): Browse all models and elements in the project. Right-click an item to Create empty diagram, Rename, or Remove (some notations add extra model actions here). Diagrams (bottom-left): Double-click any diagram to open its tab. Right-click a diagram to Open diagram, Copy diagram..., Rename diagram, or Delete diagram. Rename the project: Use Project → Rename Project.... Close the project: Use Project → Close Project to close the current project window without quitting OpenPonk. Delete (Remove from Model) vs. Hide Deleting and hiding are two very different actions: Action Shortcut / Menu Effect Remove from model Delete / right-click → Remove from model Deletes from model and every diagram. Hide Ctrl+H / right-click → Show/hide → Hide Hides on current diagram only; stays in model. Tip: Removing an element with Delete runs directly without a confirmation popup and is recorded in Undo history. Press Ctrl+Z (Cmd+Z on macOS) if you removed an element by mistake. Showing and Hiding Elements on a Diagram To control which elements of a model appear on the active diagram, open Diagram → Show/Hide Elements: Diagram menu with Show/Hide Elements highlighted Show and Hide Elements dialog The Show / Hide Elements window has two tabs: By dependency: Check or uncheck individual elements. When you show an element that depends on another element (for example, a relationship connecting two classes), required dependencies are included automatically. By type: Show or hide whole categories of elements at once. Merging Projects and Models OpenPonk provides two merge commands under the Project menu: Project menu with Merge with project highlighted Project → Merge with project...: Selects another .opp file and imports its models and diagrams into your currently open project. Project → Merge all models/diagrams: Combines multiple models or multiple diagrams of the same notation inside the current project into a single model and diagram. This menu item appears only when a loaded notation supports model merging (currently UML Class Editor and OntoUML UFO-A). Merging models and diagrams is irreversible and cannot be undone. Save a backup .opp file first (see Saving and Exporting)."
  },
  {
    "id": "saving-and-exporting",
    "title": "Saving and Exporting",
    "url": "saving-and-exporting.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "recommended-everyday-workflow",
        "text": "Recommended Everyday Workflow"
      },
      {
        "id": "saving-a-project-to-an-opp-file",
        "text": "Saving a Project to an .opp File"
      },
      {
        "id": "saving-the-pharo-image-application-state",
        "text": "Saving the Pharo Image (Application State)"
      },
      {
        "id": "comparison-opp-file-vs-pharo-image-save",
        "text": "Comparison: .opp File vs. Pharo Image Save"
      },
      {
        "id": "exporting-diagrams-png-svg-pdf",
        "text": "Exporting Diagrams (PNG, SVG, PDF)"
      }
    ],
    "text": "Saving and Exporting OpenPonk uses two complementary saving systems: saving a single project to an .opp file, and saving the Pharo application image. Both are important because they save different things. Recommended Everyday Workflow While working: Save your active project to an .opp file (Ctrl+S / Cmd+S or Project → Save Project) at key milestones so you have a portable backup. When closing OpenPonk: Save the Pharo image (Pharo → Save and quit, OpenPonk → Close OpenPonk, or click Save when prompted on exit) so your settings, theme, open windows, and recent projects stay exactly as you left them. Saving a Project to an .opp File An .opp (OpenPonk Project) file is a compact ZIP archive containing one project's models, diagrams, layout, and metadata. It is the standard way to store, back up, submit, version-control in Git, or share a project with teammates and across OpenPonk versions. How to Save an .opp File Project menu with Save Project highlighted Click the Save Project icon on the project toolbar, Press Ctrl+S (Cmd+S on macOS), or Use Project → Save Project (or Project → Save Project as... to choose a new file name or folder). How to Open an .opp File Open OpenPonk Project Browser and click Open Project from File... (area 2 in Getting Started). Inside an open project window, click Project → Open Project.... Drag and drop an .opp file from your file manager directly onto the OpenPonk window. Saving the Pharo Image (Application State) OpenPonk runs inside the Pharo environment. Saving the Pharo image stores the entire application state—your settings (such as UI theme, display scaling, and snapping options), open windows and tabs, and closed or unsaved projects listed in Recent Projects—into the .image and .changes files inside your OpenPonk folder. How to Save the Pharo Image Top Pharo menu bar with Pharo and Save highlighted In the top Pharo menu bar, choose Pharo → Save (Ctrl+Shift+S / Cmd+Shift+S), Pharo → Save as..., or Pharo → Save and quit. When closing the main OpenPonk window, choose Save if prompted (using OpenPonk → Close OpenPonk also saves the image and quits). Important Limit of Image-Only Saves Image files are large and tied to your local OpenPonk installation. If you move to another computer, download a newer OpenPonk build, or if the image stops opening, you need .opp files to transfer or recover your projects. Keep important projects saved in .opp files in addition to saving the Pharo image. Comparison: .opp File vs. Pharo Image Save Feature .opp Project File Pharo Image Save Saves One project (models, diagrams) Settings, open windows, Recent Projects Portable Yes (computers & versions) No (local OpenPonk folder only) Shortcut Ctrl+S (Project → Save Project) Ctrl+Shift+S (Pharo → Save) Use for Backups, sharing, submissions Keeping workspace & preferences on exit Exporting Diagrams (PNG, SVG, PDF) Open the diagram you want to export and choose Diagram → Export diagram as...: Diagram Export submenu with Export as PNG highlighted Export diagram as PNG dialog with Export in light theme and Zoom options highlighted Export as PNG...: Raster image suitable for slides, documents, and web pages. Set Zoom % to control image resolution (for example, 200 % for crisp printing or high-DPI slides). Toggle Export in light theme as needed. Export as SVG...: Scalable vector graphic that stays sharp at any zoom level. Includes Export in light theme. Export as PDF...: Vector PDF suitable for LaTeX documents and printing. Includes Export in light theme. Tip: Export in light theme is turned on by default so diagrams stay readable on white pages even when you work in Dark mode. You can change the default in Settings and Appearance (Open OpenPonk Settings)."
  },
  {
    "id": "working-with-diagrams",
    "title": "Working with Diagrams",
    "url": "working-with-diagrams.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "adding-elements-from-the-palette",
        "text": "Adding Elements from the Palette"
      },
      {
        "id": "quick-create-adornments",
        "text": "Quick-Create Adornments"
      },
      {
        "id": "selecting-elements",
        "text": "Selecting Elements"
      },
      {
        "id": "panning-and-zooming",
        "text": "Panning and Zooming"
      },
      {
        "id": "moving-drag-snapping-and-resizing",
        "text": "Moving, Drag Snapping, and Resizing"
      },
      {
        "id": "routing-connections-waypoints",
        "text": "Routing Connections (Waypoints)"
      },
      {
        "id": "coloring-elements",
        "text": "Coloring Elements"
      },
      {
        "id": "editing-properties-and-renaming",
        "text": "Editing Properties and Renaming"
      },
      {
        "id": "undo-and-redo",
        "text": "Undo and Redo"
      },
      {
        "id": "automatic-layouts",
        "text": "Automatic Layouts"
      }
    ],
    "text": "Working with Diagrams This chapter covers everyday diagram editing tools shared across all OpenPonk notations. Adding Elements from the Palette The Palette sits on the left or right side of the canvas (you can change the side in Settings and Appearance). Click a node tool in the palette and left-click on the canvas (or inside a valid container element) to place it. Click a connection tool in the palette, left-click the source element, and then left-click the target element. Press Esc (or click Select at the top of the palette) to return to normal selection mode. Notes and Boundaries Every diagram palette includes two diagram-only tools: Note: Adds a text comment box on the diagram. Boundary: Adds a visual grouping rectangle around elements. Notes and boundaries belong only to the current diagram and do not alter your underlying domain model. Quick-Create Adornments In supported notations (such as UML Class Editor, OntoUML UFO-A, ER Diagram, FSM, and Markov Chains), selecting a node displays small icon buttons (adornments) next to its border. Click an adornment to quickly create a related element or connection without moving back to the palette. Selected class showing quick-create adornments next to its right border Selecting Elements Select one element: Left-click it. Select or deselect multiple elements: Hold Ctrl (Cmd on macOS) and left-click each element. Box (marquee) select: Left-drag on empty canvas space to draw a rectangle around all elements you want to select. Clear selection: Left-click empty canvas space. Panning and Zooming Panning (Moving Around the Canvas) Right-drag anywhere on the canvas. Press the Arrow keys (hold Shift + Arrow to scroll 4× faster). Drag the canvas scrollbars. Zooming Scroll the mouse wheel up to zoom in or down to zoom out. Press + or - on the main keyboard or numeric keypad. Use the Zoom bar at the bottom of the canvas: : Zoom out. 100%: Reset zoom to 100%. : Zoom in. Zoom to Fit: Scale and center the view so all diagram elements fit inside the canvas. Moving, Drag Snapping, and Resizing Move: Drag a selected element. When multiple elements are selected, dragging any of them moves the entire selection together. Drag snapping: While dragging, elements automatically snap to align horizontally or vertically with nearby elements. Hold Alt while dragging to turn snapping off temporarily. To change snapping tolerance or turn snapping off permanently, edit Shapes checked for drag snapping (0 disables snapping) and Margin for drag snapping in Settings and Appearance. Resize: Select a resizable element and drag its border or corner handles. Hold Shift while dragging to preserve the element's aspect ratio. Routing Connections (Waypoints) Select any connection line to reveal its routing handles: Selected connection showing midpoint handle, waypoint handle, and automatic border attach point Add a bend point (waypoint): Click or drag a small midpoint handle on a line segment. Move a bend point: Drag an existing waypoint handle to reshape the path. Remove a bend point: Either drag the waypoint nearly onto the straight line between its two neighboring points, or right-click the waypoint handle and click Remove point. Straighten the entire connection: Right-click any waypoint handle and click Straighten line. Border attachment: Where a line meets an element's border is calculated automatically toward the nearest waypoint (or toward the opposite element when there are no waypoints). Add or move a waypoint to change which side of an element the line attaches to. Coloring Elements Right-click one or more selected elements to customize visual colors: Fill color Stroke color Font color Choose a color from the menu or pick Default to restore the active theme color. Editing Properties and Renaming Select any element to view and edit its fields in the Properties panel on the right. Press F2 (or right-click → Rename) to jump straight into the element's name field in Properties with the current text selected. Undo and Redo Undo and Redo track edits across the entire open project (all models and diagrams): Click Undo (Ctrl+Z / Cmd+Z) or Redo (Ctrl+Y or Ctrl+Shift+Z; Cmd+Y / Cmd+Shift+Z on macOS) in the top toolbar. Click the small down-arrow next to Undo or Redo to open Undo history or Redo history and undo or redo several steps in one click. Automatic Layouts To arrange elements automatically, open Diagram → Layout and choose a layout: Diagram Layout submenu with Hierarchical highlighted Hierarchical: Layered top-to-bottom layout well suited for directed flows and inheritance trees. Tree: Standard tree layout. Dominance Tree: Dominance-based hierarchy layout. Grid: Compact grid arrangement. Notation-specific layouts: Notations such as BPMN and BORM add specialized layout commands to this menu. Every automatic layout is a single undoable step, so press Ctrl+Z (Cmd+Z) if you prefer your previous positions."
  },
  {
    "id": "shortcuts",
    "title": "Keyboard and Mouse Shortcuts",
    "url": "shortcuts.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "project-and-window-shortcuts",
        "text": "Project and Window Shortcuts"
      },
      {
        "id": "diagram-canvas-and-element-shortcuts",
        "text": "Diagram Canvas and Element Shortcuts"
      },
      {
        "id": "mouse-actions-and-modifiers",
        "text": "Mouse Actions and Modifiers"
      },
      {
        "id": "pharo-environment-shortcuts",
        "text": "Pharo Environment Shortcuts"
      },
      {
        "id": "development-mode-shortcuts",
        "text": "Development Mode Shortcuts"
      }
    ],
    "text": "Keyboard and Mouse Shortcuts Platform note: On Windows and Linux, use Ctrl. On macOS, use Cmd in place of Ctrl. Canvas focus note: Canvas shortcuts (Delete, F2, Ctrl+H, +/-, and arrow keys) require focus inside the diagram canvas. If a canvas shortcut does not react, left-click once on the canvas area. Project and Window Shortcuts Shortcut Action Menu / Button Ctrl+S Save Project (.opp file) Project → Save Project Ctrl+Z Undo last action Undo Ctrl+Y / Ctrl+Shift+Z Redo action Redo F1 Open User Guide (active notation) OpenPonk → User Guide / ? Esc Switch back to Select tool Select in palette Diagram Canvas and Element Shortcuts Shortcut Action Notes Delete Remove from model All diagrams (undoable) Ctrl+H Hide element(s) Current diagram only F2 Rename element Focuses name in Properties Arrow keys Pan the canvas Smooth scroll Shift + Arrow Pan faster 4× faster scroll / - Zoom in / out Main keyboard or numpad Mouse Actions and Modifiers Mouse Action Result Left-click Select element (or click empty canvas to deselect) Ctrl + Left-click Add or remove element from current selection Left-drag (empty canvas) Box-select (marquee) multiple elements Left-drag (on element) Move selected element(s) with drag snapping Alt + Left-drag Move element(s) without drag snapping Shift + Left-drag (resize handle) Resize element while preserving aspect ratio Right-drag Pan (drag) the diagram canvas Mouse wheel Zoom in or zoom out Right-click (element) Context menu (Rename, Hide, Remove, Colors) Right-click (waypoint) Waypoint menu (Remove point, Straighten line) Pharo Environment Shortcuts Shortcut Action Ctrl+Shift+S Save Pharo image (Pharo → Save) Alt + . / Cmd + . Interrupt frozen operation (main keyboard ., not numpad) Development Mode Shortcuts These shortcuts work only when Enable Development Mode is turned on in Settings and Appearance: Shortcut Action Ctrl+I Inspect selected element's Pharo model Ctrl+Shift+I Inspect selected element's controller"
  },
  {
    "id": "settings",
    "title": "Settings and Appearance",
    "url": "settings.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "appearance-and-theme",
        "text": "Appearance and Theme"
      },
      {
        "id": "display-scaling-hi-dpi-monitors",
        "text": "Display Scaling (Hi-DPI Monitors)"
      },
      {
        "id": "canvas-navigation-and-snapping",
        "text": "Canvas Navigation and Snapping"
      },
      {
        "id": "notation-specific-settings",
        "text": "Notation-Specific Settings"
      },
      {
        "id": "openponk-development",
        "text": "OpenPonk Development"
      }
    ],
    "text": "Settings and Appearance To open all OpenPonk preferences, use OpenPonk → Settings inside any project window, or click Open OpenPonk Settings. OpenPonk menu with Settings highlighted You can also adjust the most common appearance options directly in the Quick Setup bar at the bottom of Getting Started. Appearance and Theme Setting Default Description User interface theme Light / Dark Visual theme for Pharo and OpenPonk windows. Always use light diagram canvas Off Keeps diagram canvases light in Dark mode. Always export diagrams in light theme On Exports PNG, SVG, and PDF in light theme. Open Project Browser on startup On Opens the Project Browser automatically when OpenPonk starts with no windows open. Editor Layout Style Palette on left Places Palette on the left or right. Quick theme switches inside OpenPonk: Switch to Light Theme (menu: OpenPonk → Settings → User interface theme) Switch to Dark Theme (menu: OpenPonk → Settings → User interface theme) Display Scaling (Hi-DPI Monitors) Display zoom / scaling tool: Opens Zoomer: Display Scaling (OPZoomer) so you can adjust display scaling on 4K, Retina, or scaled monitors. Quick action: Open Display Scaling Tool (menu: OpenPonk → Settings → Display zoom / scaling tool). Display Scaling Tool (OPZoomer) dialog Choose a target zoom percentage from the dropdown and click Apply Zoom. If you move OpenPonk to another monitor with different scaling, click Refresh first. Canvas Navigation and Snapping Setting Default Description Prevent moving away from canvas content Off Keeps diagram content in view (new diagrams). Shapes checked for drag snapping 10 Nearby shapes checked (0 disables snapping). Margin for drag snapping 5 Alignment snap distance in pixels. To turn off snapping for a single drag without changing settings, hold Alt while dragging (see Working with Diagrams). Notation-Specific Settings OntoUML Element Styles: Customize stereotype colors for OntoUML diagrams. Open OntoUML Element Styles (menu: OpenPonk → Settings → OntoUML Element Styles). OntoUML Verifications: Enable or disable individual OntoUML model verification rules. Open OntoUML Verifications Settings (menu: OpenPonk → Settings → OntoUML Verifications). OntoUML Anti-patterns: Enable or disable individual OntoUML anti-pattern detection rules. Open OntoUML Anti-patterns Settings (menu: OpenPonk → Settings → OntoUML Anti-patterns). BPMN Validations: Enable or disable individual BPMN validation rules. Open BPMN Validations Settings (menu: OpenPonk → Settings → BPMN Validations). OpenPonk Development OpenPonk Development → Enable Development Mode (default: Off): Adds Pharo developer menus and inspector shortcuts (Ctrl+I / Ctrl+Shift+I) for inspecting internal models and controllers. Most users can keep this off. Quick action: Open OpenPonk Development Settings (menu: OpenPonk → Settings → OpenPonk Development)."
  },
  {
    "id": "troubleshooting",
    "title": "Troubleshooting",
    "url": "troubleshooting.html",
    "section": "User Guide",
    "headings": [
      {
        "id": "openponk-stops-responding",
        "text": "OpenPonk Stops Responding"
      },
      {
        "id": "text-or-icons-look-too-small-too-large-or-blurry",
        "text": "Text or Icons Look Too Small, Too Large, or Blurry"
      },
      {
        "id": "keyboard-shortcuts-do-not-respond",
        "text": "Keyboard Shortcuts Do Not Respond"
      },
      {
        "id": "elements-disappeared-from-a-diagram",
        "text": "Elements Disappeared from a Diagram"
      },
      {
        "id": "checking-for-a-new-version",
        "text": "Checking for a New Version"
      },
      {
        "id": "reporting-bugs",
        "text": "Reporting Bugs"
      }
    ],
    "text": "Troubleshooting Solutions for the most common issues when working with OpenPonk. OpenPonk Stops Responding If OpenPonk freezes or stops responding to clicks: Press Alt + . (Windows/Linux) or Cmd + . (macOS) several times. Use the period key (.) on the main keyboard, not on the numeric keypad. This interrupts a stuck operation and may open a Pharo debugger window. Close the debugger window and save your work to an .opp file (Project → Save Project). Text or Icons Look Too Small, Too Large, or Blurry On high-DPI screens (4K, Retina, or 125%–200% OS display scaling), open the Display Scaling Tool: Display Scaling Tool (OPZoomer) dialog Direct link: Open Display Scaling Tool (menu: OpenPonk → Settings → Display zoom / scaling tool). Select a target zoom percentage from the dropdown and click Apply Zoom. If you move OpenPonk to a monitor with different scaling, click Refresh first and then apply your preferred zoom. Keyboard Shortcuts Do Not Respond Canvas shortcuts (Delete, F2, Ctrl+H, +/-, and arrow keys) work only when the diagram canvas has keyboard focus. Left-click once inside the diagram drawing area (even if mouse hover already reacts) and press the shortcut again. See Keyboard and Mouse Shortcuts for all verified bindings. Elements Disappeared from a Diagram Check Project Tree in the top-left corner of the workbench: The element is still in Project Tree: It is only hidden on the current diagram. Open Diagram → Show/Hide Elements and check the element to show it again. The element is missing from Project Tree too: It was removed from the model. Press Ctrl+Z (Cmd+Z on macOS) or click the Undo history arrow on the top toolbar to restore it. See Projects, Models, and Diagrams for the difference between Hide and Remove from model. Checking for a New Version Inside any project window, click OpenPonk → Check for new version: OpenPonk menu with Check for new version highlighted The OpenPonk version info dialog compares your current build with the latest official release and latest nightly build and links to the download pages. Before switching to a newer build, save all your projects as .opp files (see Saving and Exporting). Reporting Bugs If you find a bug or crash: Report core platform issues at github.com/OpenPonk/openponk/issues. For notation-specific problems, open an issue in the corresponding repository under github.com/OpenPonk. Include these details to help fix the issue faster: Your operating system and OpenPonk build version (from OpenPonk → Check for new version). Step-by-step instructions to reproduce the issue. A screenshot or .opp file showing the problem, if possible. Any error message or debugger stack trace if an error dialog appeared."
  },
  {
    "id": "notations",
    "title": "Modeling Notations",
    "url": "notations/index.html",
    "section": "User Guide",
    "headings": [],
    "text": "Modeling Notations Select a modeling notation below to see its palette tools, workflows, settings, and built-in examples. UML Class Editor Classes, attributes, operations, associations, generalizations, interfaces, enumerations, packages, and UML profiles. OntoUML UFO-A Conceptual modeling with UFO-A stereotypes, verification rules, anti-pattern detection, pattern wizards, and UML transformation. BPMN Business processes with pools, lanes, events, gateways, sub-processes, validation, simulation, and XML export. Borm OR Diagram Object Relation process diagrams with participants, states, activities, communications, data flows, simulation, and BormLang DSL editor. ER Diagram Chen-style entity-relationship diagrams with weak entities, relations, attributes, specialization extensions, and GraphML export/import. DEMO Diagram Organization Construction Diagrams with actors, transactions, facts banks, links, and scope of interest. Petri Net Concurrent systems with places, tokens, transitions, weighted/inhibitor/reset arcs, and token-firing simulation. FSM Diagram Finite state machines with interactive input simulation and GraphML export/import. MC Diagram Markov chains with random and predicted simulation, local web server view, and GraphML export/import."
  },
  {
    "id": "uml-class",
    "title": "UML Class Editor",
    "url": "notations/uml-class.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-shortcuts-and-quick-create-adornments",
        "text": "Palette, Shortcuts, and Quick-Create Adornments"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "UML Class Editor The UML Class Editor lets you model static object-oriented structures using UML classes, attributes, operations, associations, generalizations, interfaces, enumerations, packages, and custom UML profiles. UML Class Editor example showing an interface, classes, and attributes/operations Palette, Shortcuts, and Quick-Create Adornments The most frequent UML Class Editor tools have single-key shortcuts when the canvas has focus: Tool Shortcut Use Class C Place a class on the canvas or inside a package; configure Is Abstract, Visibility, Stereotype, and Comment in Properties (a commented element displays a small comment bubble icon in its bottom-right corner). Attribute A Click a class to add an attribute (type, multiplicity, default value, static, derived, read-only, ordered, unique). Operation O Click a class or interface to add an operation (abstract, static). Association S Connect two classifiers; configure source/target end names, multiplicities, aggregation, navigability, visibility, derived flag, stereotype, or switch direction in Properties. Generalization G Draw an inheritance arrow from a subclass to a superclass. Additional palette tools include Enumeration and Enumeration Literal, Interface and Interface Realization, Package, Package Import, and Profile. When you edit a Profile, the palette also provides Stereotype and Extension. When a profile is applied to a package, its concrete stereotypes appear automatically at the bottom of the palette. Quick-create adornments: Select a class, interface, or enumeration to display small icon buttons next to its border. Click an adornment to quickly add an attribute, operation, literal, association, or generalization without returning to the palette. Notation-Specific Tools and Workflows Generalization sets: Select a Generalization (or the owning Package) and use the Generalization Sets button in Properties to create, edit, or delete disjoint/covering generalization sets. Association end labels: Right-click an association or the diagram canvas and open Association end labels to choose Show all, Hide all, Hide same as class name, or Use diagram-level setting. UML Profiles and Profile Generator: Apply existing profiles to a package via Applied Profiles in the package's Properties. To generate a reusable Pharo profile package from a modeled UML Profile, right-click the Profile in the Project Tree and click Generate Profile.... XMI Import and Export: Right-click any UML Package in the Project Tree and choose Export as XMI... or Import from XMI.... Merging models: UML Class Editor supports Project → Merge all models/diagrams and Project → Merge with project... (see Projects, Models, and Diagrams). Git model repository: Use Model → Git model repository to upload or download models with GitHub or GitLab. For general editing, waypoints, colors, and layouts, see Working with Diagrams and Keyboard and Mouse Shortcuts. Built-In Examples Open an example directly inside OpenPonk, or select UML Class Editor under Quick Start in OpenPonk Project Browser: Open Rich Class — Class with attributes, operations, visibility, and multiplicities. Open Simple Association — Two classes connected by a labeled association. Open Simple Generalization — Basic superclass and subclass inheritance. Open Generalization Sets — Multiple inheritance grouped with disjoint and complete generalization sets. Open Interfaces — Interface definition and interface realization. Open Package Architecture — Packages, nested enumerations, and package imports. Open Security Profile — Custom UML profile with stereotypes and extensions."
  },
  {
    "id": "ontouml",
    "title": "OntoUML UFO-A",
    "url": "notations/ontouml.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-and-stereotypes",
        "text": "Palette and Stereotypes"
      },
      {
        "id": "verification-and-anti-pattern-detection",
        "text": "Verification and Anti-Pattern Detection"
      },
      {
        "id": "modeling-pattern-wizards",
        "text": "Modeling Pattern Wizards"
      },
      {
        "id": "transforming-ontouml-to-plain-uml",
        "text": "Transforming OntoUML to Plain UML"
      },
      {
        "id": "ontouml-settings",
        "text": "OntoUML Settings"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "OntoUML UFO-A OntoUML UFO-A extends the UML Class Editor with the Unified Foundational Ontology (UFO-A) profile for conceptual modeling, along with automated model verification, anti-pattern detection, modeling pattern wizards, and transformation to plain UML. OntoUML UFO-A Role Mixin Pattern example Palette and Stereotypes OntoUML includes all standard UML Class Editor tools, shortcuts (C, A, O, S, G), and quick-create adornments, plus dedicated OntoUML stereotype tools at the bottom of the palette: Class stereotypes (13): Kind, SubKind, Phase, Role, Collective, Quantity, Relator, Mode, Quality, Category, Mixin, PhaseMixin, RoleMixin. Relationship stereotypes (10): Mediation, Characterization, Derivation, Material, DomainFormal, ComponentOf, MemberOf, Containment, SubCollectionOf, SubQuantityOf. Elements are color-coded automatically according to their OntoUML stereotype in both Light and Dark themes. Verification and Anti-Pattern Detection Open Model → Verification to check your ontology against UFO-A rules: Verify model: Runs 9 OntoUML structural verification rules and highlights issues in a results window and on the diagram. Detect anti-patterns: Runs 20 OntoUML anti-pattern checks to spot common conceptual modeling pitfalls. Remove highlights: Clears verification and anti-pattern highlights from the diagram. The validation results window keeps Auto-refresh enabled by default to update results automatically on edits, undo, and redo (automatically pausing with a status banner and manual Re-run if validation becomes slow on very large models), and marks elements currently hidden from the diagram with (off-diagram). Modeling Pattern Wizards Open Model → Patterns to insert standard OntoUML patterns interactively instead of building them piece by piece. Available wizards include: Relator and relation patterns: Characterisation pattern, Formal relation pattern, General relator pattern, Generic relator pattern. Generalization patterns: Generalization category pattern, Generalization mixin pattern, Generalization rolemixin pattern. Partition patterns: Partition category pattern, Partition mode pattern, Partition phase pattern, Partition relator pattern, Partition role pattern, Partition rolemixin pattern, Partition subkind pattern. Transforming OntoUML to Plain UML Click Model → Transform to UML to convert the active OntoUML model into a plain UML Class model. OpenPonk opens the transformed result in a new project window with all elements shown. OntoUML Settings OntoUML Element Styles: Customize stereotype colors for Light and Dark themes. Open OntoUML Element Styles (menu: OpenPonk → Settings → OntoUML Element Styles). OntoUML Verifications: Enable or disable individual verification rules. Open OntoUML Verifications Settings (menu: OpenPonk → Settings → OntoUML Verifications). OntoUML Anti-patterns: Enable or disable individual anti-pattern detection rules. Open OntoUML Anti-patterns Settings (menu: OpenPonk → Settings → OntoUML Anti-patterns). See Settings and Appearance for general theme and display preferences. Built-In Examples Open an example directly inside OpenPonk, or select OntoUML UFO-A under Quick Start in OpenPonk Project Browser: Open Blood Donation — Complete domain ontology using kinds, phases, roles, relators, and mediations. Open Role Mixin Pattern — RoleMixin uniting individual and corporate customers through a contract relator. Open Alcohol — Compact quantity and subkind example."
  },
  {
    "id": "bpmn",
    "title": "BPMN",
    "url": "notations/bpmn.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-and-key-elements",
        "text": "Palette and Key Elements"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "bpmn-settings",
        "text": "BPMN Settings"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "BPMN BPMN (Business Process Model and Notation) lets you model business processes, organizational pools and lanes, events, gateways, sub-processes, data objects, and message exchanges, then validate, simulate, and export your model as BPMN XML. BPMN Order Fulfillment example diagram Palette and Key Elements Group Palette Tools Key Properties Activities & Sub-Processes Activity, Expanded SubProcess, Collapsed SubProcess Type (None, Service, User, Manual, Send, Receive), Is Call Activity?, Marker (None, MarkerParallel, MarkerSequential, MarkerLoop, MarkerCompensation, MarkerAdhoc). Events Start Event, Intermediate Event, End Event, Boundary Event Event Type (None, Timer, Receive/Send, Conditional, Escalation, Error, Cancel, Compensation, Signal, Link, Multiple, ParallelMultiple, Terminate) and Is Non-Interrupting (Start/Boundary). Gateways Gateway Type (Exclusive (empty), Exclusive, Inclusive, Parallel, Complex, Eventbased). Swimlanes Pool, Lane Organize responsibilities across participants (Pool) and roles/departments (Lane inside a Pool). Flows & Artifacts Sequence Flow, Message Flow, Data Flow, Association, Data Object, Annotation Sequence Flow Type (Normal, Default, Conditional), Data Object Type (DataObject, DataInput, DataOutput, DataStore), Association direction, Text. Place Boundary Event directly on the border of an Activity or SubProcess, and place Lane inside a Pool. Notation-Specific Tools and Workflows Process Flow layout: Click Diagram → Layout → Process Flow to arrange pools, lanes, and flows from left to right. General layouts are also available under Diagram → Layout (see Working with Diagrams). Model validation: Click Model → Validations → Validate model to run 36 BPMN validation rules. Results appear in the validation panel and highlight offending elements on the diagram. The validation panel enables Auto-refresh by default to update results automatically as you edit, undo, or redo (pausing automatically with a status banner and manual Re-run if validation becomes slow on very large models), and appends (off-diagram) to issues on elements currently hidden from the diagram. Click Model → Validations → Remove highlights to clear validation highlights. Process simulation: Click Model → Simulation to open the simulation window. Use Play / Pause, Step, Reset, Configure, Step delay, and Animate steps to watch tokens move through your process. Editing the model reloads the simulation automatically before stepping; editing after stepping pauses playback and shows a Reload banner until you click Reload or Reset. BPMN XML export: Click Model → Export as XML... to save the BPMN model to an XML file. BPMN Settings BPMN Validations: Enable or disable individual BPMN validation rules. Open BPMN Validations Settings (menu: OpenPonk → Settings → BPMN Validations). Built-In Examples Open an example directly inside OpenPonk, or select BPMN under Quick Start in OpenPonk Project Browser: Open Order Fulfillment — Multi-pool order process with lanes, sub-process, timer boundary event, data object, and message flow. Open All Elements and Types — Visual reference showing every supported BPMN element and event/gateway/activity marker type."
  },
  {
    "id": "borm",
    "title": "Borm OR Diagram",
    "url": "notations/borm.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-and-key-elements",
        "text": "Palette and Key Elements"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "Borm OR Diagram The Borm OR Diagram (Business Object Relation Modeling — Object Relation diagram) models business processes as interacting participants, each moving between states and activities while exchanging communications and data flows. Borm OR Diagram Loan Approval example Palette and Key Elements Palette Tool Where to Place / Connect Key Properties Participant Canvas Type (Person, System, Organization) and Name. State Inside a Participant Name, Initial (red triangle marker), Final (double border), Submodel, and simulation conditions. Activity Inside a Participant Name, Submodel, and simulation conditions (Input Transition Condition, Input Communication Condition, Output Condition). Transition Between a State and an Activity inside the same Participant Flow order within one participant. Communication Between Activities in different Participants Cross-participant interaction. Data Flow Attached to a Communication Type (input, output) and Name. Constraint Attached to a Transition Condition label guarding a transition branch. Notation-Specific Tools and Workflows Process Flow layout: Click Diagram → Layout → Process Flow to arrange participants, states, activities, and communications cleanly. Simulation: Click Model → Simulation to animate process execution across participants. Controls include Play / Pause, Step all, Reset, Constraints (opens the constraint conditions sidebar so you can pick active branches), Step delay, and Animate steps. Editing the model (or applying changes from the DSL Editor) reloads the simulation automatically before stepping; editing after stepping pauses playback and shows a Reload banner until you click Reload or Reset. BormLang DSL Editor: Click Model → DSL Editor to view and edit the current BORM model as text using the BormLang syntax. Edit the textual definition and click Apply (or press Ctrl+S) to parse the BormLang text, replace the model contents, and rebuild and lay out the diagram; syntax or reference errors highlight the offending line in red and display the reason below the editor without modifying the model. Click Refresh from Model to regenerate the DSL text from the current diagram, or use the toolbar actions (New, Save, Save as..., Open, Open Editor) to work with standalone .txt files. For general canvas controls, waypoints, and exporting diagrams as PNG/SVG/PDF, see Working with Diagrams and Saving and Exporting. Built-In Examples Open an example directly inside OpenPonk, or select Borm OR Diagram under Quick Start in OpenPonk Project Browser: Open Pizza Delivery — Classic customer and pizzeria process with communications and constraints. Open Traveling Card — Multi-participant public transit card workflow. Open Data Flows — Demonstrates input and output data flows attached to communications. Open Loan Approval — Applicant and loan officer process with branching constraints and notifications."
  },
  {
    "id": "erd",
    "title": "ER Diagram",
    "url": "notations/erd.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-properties-and-quick-create-adornments",
        "text": "Palette, Properties, and Quick-Create Adornments"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "ER Diagram The ER Diagram (Entity-Relationship diagram) models conceptual database schemas using Chen-style entities, relationships, attributes, participation constraints, and specialization hierarchies. ER Diagram University Specialization example Palette, Properties, and Quick-Create Adornments Group Palette Tools Key Properties Entities Regular Entity, Weak Entity Name, Weak checkbox. Relations Regular Relation, Identifying Relation Name, Identifying checkbox. Attributes Regular Attribute, Derived Attribute, Multivalued Attribute, Key Attribute Name, Derived, Multivalued, and Key Value checkboxes. Connections Regular Connection, Total Connection, Inheritance Connection Name (for cardinality labels such as 1, N, 0..*), Total (double line), and Inheritance checkboxes. Specialization Extensions Custom State, Union, Disjoint, Overlapping Name, Union, Disjoint, and Overlapping checkboxes. You can change an element's variant at any time in Properties without recreating it (for example, turning a regular attribute into a Key Value attribute or a regular connection into a Total connection). Quick-create adornments: Select an entity or other node to reveal small icon buttons next to its border for quickly creating a connected attribute, relation, or connection. Notation-Specific Tools and Workflows GraphML Export and Import: Click Model → Export as GraphML... to save the ER model to a .graphml (or .xml) file. Click Model → Import from GraphML... to load an ER model from a GraphML file into the active editor; OpenPonk refreshes the Project Tree, displays all imported elements, and arranges them automatically. Automatic layouts: Use Diagram → Layout (Hierarchical, Tree, Dominance Tree, Grid) to tidy up large schemas (see Working with Diagrams). Built-In Examples Open an example directly inside OpenPonk, or select ER Diagram under Quick Start in OpenPonk Project Browser: Open Order Management ERD — Entities (Customer, Order, Item), key attributes, and relationships (places, contains). Open University Specialization ERD — Disjoint specialization hierarchy dividing Person into Teacher and Student."
  },
  {
    "id": "demo",
    "title": "DEMO Diagram",
    "url": "notations/demo.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-and-key-elements",
        "text": "Palette and Key Elements"
      },
      {
        "id": "modeling-tips",
        "text": "Modeling Tips"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "DEMO Diagram The DEMO Diagram (Design & Engineering Methodology for Organizations — Organization Construction Diagram) models enterprise actor roles, transactions, facts banks, links, and the organizational scope of interest. DEMO Diagram Procurement Process example Palette and Key Elements Group Palette Tools Key Properties Actors Internal Actor, Composite Actor ID (for example, A1, CA1) and Name (role label such as buyer). Transactions Transaction, Composite Transaction, Multiple Transaction, Multiple Composite Transaction ID (for example, T1), Type (Ontological, Informational, Documental, Material), and Product Kind. Facts Facts ID and Name for shared production fact banks. Links Initiator Link, Executor Link, Access Link, Waiting Link Connect actors, transactions, and facts to define who initiates, executes, inspects, or waits on each transaction. Boundary Scope of interest Name; encloses the internal actors and transactions belonging to the organization under study. Modeling Tips Place internal actors and transactions inside a Scope of interest frame, and keep external Composite Actor roles outside the frame. Use Initiator Link and Executor Link to distinguish the actor role that requests a transaction from the actor role responsible for completing it (marked with the filled diamond). Use Working with Diagrams tools (waypoints, drag snapping, colors, Show/Hide Elements, and PNG/SVG/PDF export) to keep large construction diagrams clear; see Working with Diagrams and Saving and Exporting. Built-In Examples Open an example directly inside OpenPonk, or select DEMO Diagram under Quick Start in OpenPonk Project Browser: Open Car Rental — Complete car-rental organization with internal and composite actors, transactions, facts, and links. Open Procurement Process — Compact purchasing department scope with buyer, warehouse clerk, supplier, and multiple/composite transactions."
  },
  {
    "id": "petri-nets",
    "title": "Petri Net",
    "url": "notations/petri-nets.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-and-key-elements",
        "text": "Palette and Key Elements"
      },
      {
        "id": "simulating-a-petri-net",
        "text": "Simulating a Petri Net"
      },
      {
        "id": "built-in-example",
        "text": "Built-In Example"
      }
    ],
    "text": "Petri Net The Petri Net notation models concurrent systems with places, tokens, transitions, and weighted, inhibitor, or reset arcs, and lets you simulate token firing step by step or continuously. Petri Net example diagram with places, tokens, transitions, and arcs Palette and Key Elements Palette Tool Use Key Properties Place Holds tokens representing system state or resources. Name, Tokens (initial token count), Limited capacity (enables a finite Capacity limit). Transition Event that fires when input conditions are met. Name. Arc Standard directed arc between a Place and a Transition. Weight (number of tokens consumed or produced on firing). Inhibitor Arc Connects a Place to a Transition (circle arrowhead); blocks firing while the place contains any tokens. Connects place to transition. Reset Arc Connects a Place to a Transition (double arrowhead); removes all tokens from the place when the transition fires. Connects place to transition. Simulating a Petri Net Click Model → Simulation to open the Petri Net simulation toolbar. Simulation runs independently of the saved model, and places whose simulated token count differs from the saved marking are highlighted in the simulation accent color on the canvas: Play (random) / Pause: Continuously fires randomly chosen enabled transitions. Step (random): Fires one randomly chosen enabled transition. Step (all): Fires all currently enabled transitions in one step. Reset: Stops the simulation and reloads the saved model token counts (also reloads the simulator if the model was edited after stepping). Save state: Writes the current simulated token distribution back into the model as a single undoable step. Disabled while the simulation needs a reload after a mid-run edit. If any changed place exceeds its configured capacity, a dialog lets you Cancel, Clamp to capacity, or Save over capacity. Step delay and Animate steps: Control playback speed and visual token animation on the canvas. Editing the model before stepping reloads the simulation automatically; editing after stepping pauses playback and shows a Reload banner until you click Reload or Reset. You can also click directly on an enabled transition on the canvas during simulation to fire it manually. For general editing, waypoints, layouts, and exports, see Working with Diagrams and Saving and Exporting. Built-In Example Open the example directly inside OpenPonk, or select Petri Net under Quick Start in OpenPonk Project Browser: Open Petri Net Example — Demonstrates places with tokens, transitions, normal arcs, an inhibitor arc, and a reset arc."
  },
  {
    "id": "fsm",
    "title": "FSM Diagram",
    "url": "notations/fsm.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-properties-and-quick-create-adornments",
        "text": "Palette, Properties, and Quick-Create Adornments"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "FSM Diagram The FSM Diagram (Finite State Machine) lets you model deterministic and nondeterministic automata with initial, regular, and final states, test input strings in an interactive simulator, and exchange models in GraphML format. FSM Diagram Decimal example Palette, Properties, and Quick-Create Adornments Palette Tool Use Key Properties Initial state Starting point marker (solid black circle) pointing into the first state. Connects to the starting state via a Transition. State Regular automaton state (single circle). Name (supports multiline labels), Final checkbox (toggles accepting double-circle border). Final state Accepting state (double circle). Name (supports multiline labels), Final checkbox. Transition Directed arrow between states (including self-loops). Name (input symbol such as 0, 1, or comma-separated symbols like a,b), Match Regex (optional regular expression such as ^[0-9]$; when set, overrides Name during simulation). Quick-create adornments: Select any state to show small icon buttons beside it for quickly adding a connected transition or another state. Notation-Specific Tools and Workflows Interactive Simulator: Click Model → Open Simulator to open the FSM Simulation window for the active diagram (re-clicking activates the existing simulator window, and closing the diagram editor closes the simulator automatically). Enter an input sequence in Input: (leave empty to test the empty string ε, or use Separated by: for multi-character tokens; default ,), choose a playback Step delay: (0.1 s to 5 s), and click Start. Step through recognition with Next, Back, Play / Pause, Reset (restarts from the initial state), and Stop (ends the run, clears highlights, and unlocks input editing). Active states and transitions highlight live on the diagram, and the terminal bar shows which tokens have been consumed. Editing or undoing changes to the FSM while a run is started pauses playback, clears highlights, and shows a Model changed banner with a Restart button until you click Restart or Stop (layout and style changes do not interrupt the run). GraphML Export and Import: Click Model → Export as GraphML... to save the automaton to a .graphml (or .xml) file. Click Model → Import from GraphML... to import an FSM from GraphML into the active editor; OpenPonk refreshes the Project Tree, displays all imported elements, and applies the default layout. For general editing, layouts, and PNG/SVG/PDF export, see Working with Diagrams and Saving and Exporting. Built-In Examples Open an example directly inside OpenPonk, or select FSM Diagram under Quick Start in OpenPonk Project Browser: Open Divisibility — Recognizes binary numbers divisible by 3 (%3=0, %3=1, %3=2). Open Decimal — Recognizes signed decimal numbers with optional fractional digits."
  },
  {
    "id": "markov-chains",
    "title": "MC Diagram",
    "url": "notations/markov-chains.html",
    "section": "Modeling Notations",
    "headings": [
      {
        "id": "palette-properties-and-quick-create-adornments",
        "text": "Palette, Properties, and Quick-Create Adornments"
      },
      {
        "id": "notation-specific-tools-and-workflows",
        "text": "Notation-Specific Tools and Workflows"
      },
      {
        "id": "built-in-examples",
        "text": "Built-In Examples"
      }
    ],
    "text": "MC Diagram The MC Diagram (Markov Chain) models discrete-time stochastic processes with states and weighted transition probabilities, and provides random simulation, predicted-path simulation, and GraphML import/export. MC Diagram Markov Weather example Palette, Properties, and Quick-Create Adornments Palette Tool Use Key Properties State Represents a state of the Markov chain (circle). Name (for example, sunny, cloudy, rainy). Transition Directed edge between states (including self-loops). Name (transition probability as a decimal or fraction such as 0.6, 0.3, 1/3, 1/27; outgoing probabilities from each state must sum to 1.0). Quick-create adornments: Select a state to show small icon buttons next to its border for quickly creating a transition or another state. Notation-Specific Tools and Workflows Random Simulation: Click Model → Open Simulator to open the Markov Chain Simulation window and simulate random walks according to transition probabilities. Set the number of Steps and Step delay: (0.1 s to 5 s), click Start, and control execution with Play / Pause, Next, Back, Stop (ends the run and clears canvas highlights while keeping the results table visible), and Reset (clears counters and the results table). The States / Enterings table tracks how many times each state has been visited without modifying the saved model. Predicted Simulation: Click Model → Open Predicted Simulation to open the Predicted Markov Chain Simulation window, replay a specific sequence of states entered in Input: (with configurable Separated by: delimiter and Step delay:), and inspect how the chain steps through it. Opening Predicted Simulation replaces an open Random Simulation window for the same diagram (and vice versa), and closing the diagram editor closes the simulator automatically. Editing While Simulating: Editing or undoing changes to the Markov chain while a simulation is started pauses playback, clears highlights, and shows a Model changed banner with a Restart button until you click Restart or Stop (layout and style changes do not interrupt the run). GraphML Export and Import: Click Model → Export as GraphML... to save the Markov chain to a .graphml (or .xml) file. Click Model → Import from GraphML... to load a Markov chain from a GraphML file into the active editor; OpenPonk refreshes the Project Tree, displays all elements, and runs the default layout. For general editing, waypoints, layouts, and PNG/SVG/PDF export, see Working with Diagrams and Saving and Exporting. Built-In Examples Open an example directly inside OpenPonk, or select MC Diagram under Quick Start in OpenPonk Project Browser: Open Markov Weather — Compact 3-state weather model (sunny, cloudy, rainy) with self-loops and transition probabilities. Open Markov Chain — Larger multi-state Markov chain example."
  }
];
