<div align="center">
##TRY : https://dendra-ade.onrender.com
# Dendra

**Autonomous Development Engineer**

Review JavaScript projects, inspect AI findings, and apply focused changes from a terminal-inspired workspace.

[**Open the prototype ↗**](https://dendra-ade.onrender.com/home) &nbsp; · &nbsp; [Download the sample ZIP](./ZipToTry/messy-express-backend.zip?raw=true) &nbsp; · &nbsp; [Run locally](#run-locally)

![Status](https://img.shields.io/badge/status-prototype-ffca70?style=flat-square)
![React](https://img.shields.io/badge/React-19-13303a?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-172822?style=flat-square&logo=nodedotjs)
![Socket.IO](https://img.shields.io/badge/Socket.IO-10181b?style=flat-square&logo=socketdotio)
![Gemini](https://img.shields.io/badge/Google_Gemini-253052?style=flat-square&logo=googlegemini&logoColor=white)

</div>

![Dendra workspace in Amber with options to upload a ZIP or resume a project](../ZipToTry/homedendra.png)

## Try a code review

Open the [dashboard](https://dendra-ade.onrender.com/home) and choose **PREVIEW_2** to explore an existing analysis without uploading code. Search for `hashPassword` and select the result. The inspector shows where the function lives, why it was flagged, and the source behind the finding.

To try an edit, download the [sample Express project](./ZipToTry/messy-express-backend.zip?raw=true) and upload your own copy.

1. Choose **New project**, drop in the ZIP, and select **Upload ZIP**.
2. Select **Run analysis**. Dendra extracts the file tree and reviews functions in batches.
3. Open **Issues**, filter by severity, and inspect the source before choosing **Improve function**.
4. Compare the original and updated code in **Changes**. Use **Download ZIP** to retrieve the project and run its tests locally.

> [!IMPORTANT]
> Use a disposable copy. Uploads go to the backend, and AI review sends code to Google Gemini. Remove credentials, private data, and any code you lack permission to share. Confirming an edit updates the server copy. Keep the original ZIP because server-side undo is unavailable.

## Inside the workspace

### From a finding to its source

In this example, Dendra found two paths for submitting a chat message. The keyboard listener repeats logic from the submission handler. A shared handler would give both paths the same validation and error handling.

![Dashboard showing nine functions, one medium-severity finding, and a suggestion to share chat submission logic](./ZipToTry/dashdendra.png)

| View | What you can do |
| --- | --- |
| **Issues** | Search open high- and medium-severity findings by name, ID, path, or explanation. |
| **Organize** | Inspect proposed file moves and destinations before applying a plan. |
| **Changes** | Compare earlier and updated function bodies, wrap long lines, and copy code. |
| **File history** | See which organization plans have been applied. |
| **Source** | Browse source files by path and reload their current contents. |

<table>
<tr>
<td width="44%" valign="top">
<strong>Import a project</strong><br><br>
<img src="./ZipToTry/uploaderdendra.png" alt="Upload dialog with a ZIP drop zone and file picker" width="100%">
</td>
<td width="56%" valign="top">
<strong>Review previous changes</strong><br><br>
<img src="./ZipToTry/dashdendra2.png" alt="Changes tab listing generateResponse and PrintChat with their original review findings" width="100%">
</td>
</tr>
</table>

### Explore the project tree

Switch to **Tree** to see the folder hierarchy. Pan, zoom, or drag nodes to follow a branch. **Reset Layout** restores the original arrangement.

![Mini-AI-Chat folder branching into HTML, CSS, JavaScript, and media files](./ZipToTry/treedendra.png)

<details>
<summary><strong>Keyboard shortcuts and themes</strong></summary>

| Key | Action |
| --- | --- |
| <kbd>U</kbd> | Open the ZIP uploader |
| <kbd>/</kbd> | Focus the results filter |
| <kbd>T</kbd> | Switch between the dashboard and tree after analysis |
| <kbd>Esc</kbd> | Clear the search and inspector, or dismiss an idle upload dialog |

Choose **Mint**, **Amber**, or **Ice** from the navigation bar. Your browser remembers the choice. The screenshots use Amber.

</details>

## How it works

The React dashboard sends project actions to Express over HTTP. Socket.IO carries progress updates back to the browser while the backend analyzes files and reviews functions.

```mermaid
flowchart TD
    A["React workspace"] -->|Upload ZIP| B["Express API"]
    B --> C["Project files on disk"]
    C --> D["Parse files and extract functions"]
    D --> E["Gemini review"]
    E --> F["Findings and suggested changes"]
    F --> G{"Developer decision"}
    G -->|Keep original| H["Continue review"]
    G -->|Confirm edit| I["Update files and record changes"]
    I --> J["Download project ZIP"]
```

| Layer | Implementation |
| --- | --- |
| Interface | React, Vite, React Flow for the tree, and Recharts for review totals |
| API and progress | Node.js, Express, Multer, and Socket.IO |
| Code analysis | Babel-based parsing, function extraction, and import/export analysis |
| AI review | Google Gemini for function reviews, rewrites, and organization suggestions |
| Storage | Project files and analysis JSON in `backend/workspace/`. The server also connects to MongoDB through Mongoose. |

## Run locally

Use Node.js 24 with npm, a MongoDB connection, and a Gemini API key. The frontend and backend have separate package manifests.

### 1. Clone the repository

```bash
git clone https://github.com/manojkl200627/Dendra-Autonomous.Development.Engineer.git
cd Dendra-Autonomous.Development.Engineer
```

### 2. Configure the environment

Create `backend/.env` and replace the placeholders with local values.

```dotenv
POORT=4202
MONGO_URI=mongodb://127.0.0.1:27017/dendra
GEMINI_API1=your_gemini_api_key
JWT_SECRET=your_private_random_secret
```

The current server reads `POORT` with two O's. The AI client requires at least one numbered key, starting with `GEMINI_API1`. Keep credentials out of Git and the frontend.

Create `frontend/.env.local` with the API origin.

```dotenv
VITE_BACK_URI=http://localhost:4202
```

### 3. Start the API

From the repository root, run these commands in your first terminal.

```bash
cd backend
npm install
npm start
```

Keep the `backend/workspace/` directory in place. Check [API health](http://localhost:4202/new/health) before opening the frontend.

### 4. Start the dashboard

Open a second terminal at the repository root.

```bash
cd frontend
npm install
npm run dev
```

Visit [localhost:4200/home](http://localhost:4200/home). Use `localhost` to match the backend's allowed development origin. For a production frontend build, set `VITE_BACK_URI` to the deployed API origin and run `npm run build` inside `frontend/`.

## Roadmap

The current prototype analyzes uploaded snapshots on demand. The next goal is to bring that review loop into the developer's working directory.

- [ ] Initialize a local project with `dendra init` and review affected files on save.
- [ ] Check imports and exports after moving files.
- [ ] Run project tests and build checks before accepting generated changes.
- [ ] Restore earlier versions from change history.
- [ ] Benchmark refactoring time, resource use, and frontend performance on reproducible examples.

## Contributing

[Report an issue](https://github.com/manojkl200627/Dendra-Autonomous.Development.Engineer/issues) with the steps to reproduce it, the expected result, and what happened. Use a minimal example with secrets removed. For interface changes, include a screenshot and the viewport size.

---

Built by **Manoj K L** &nbsp; · &nbsp; [GitHub](https://github.com/manojkl200627) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/manoj-k-l-8178182b2/) &nbsp; · &nbsp; [Email](mailto:itsmemanojkl@gmail.com)
