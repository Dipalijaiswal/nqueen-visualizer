

# ♛ N-Queen Visualizer

### Interactive Backtracking Algorithm Visualization

An interactive web-based application that visualizes the **N-Queen Problem** using the Backtracking algorithm. It demonstrates how queens are placed on a chessboard while ensuring that no two queens attack each other.

\<p align="center">   🚀 \<a href="[https://nqueen-visualizer-vert.vercel.app/](https://nqueen-visualizer-vert.vercel.app/)">\<b>Live Demo\</b>\</a> |   💻 \<a href="[https://github.com/Dipalijaiswal/nqueen-visualizer](https://github.com/Dipalijaiswal/nqueen-visualizer)">\<b>GitHub Repository\</b>\</a> \</p>

---

## 📌 Table of Contents

- [Introduction](#-introduction)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Algorithm Used](#-algorithm-used)
- [How It Works](#how-it-works)
- [Project Preview](#-project-preview)
- [Installation and Setup](#-installation-and-setup)
- [Project Structure](#-project-structure)
- [Learning Outcomes](#-learning-outcomes)
- [Author](#-about-the-developer)

---

## 🚀 Introduction

The N-Queen Visualizer is an interactive web application designed to demonstrate the N-Queen problem through visual representation.

The N-Queen problem involves placing N queens on an N×N chessboard so that no two queens attack each other.

This project uses the Backtracking algorithm to explore possible queen placements and display valid solutions.

## 🌐 Live Demo

🚀 [**Try N-Queen Visualizer**](https://nqueen-visualizer-vert.vercel.app/)

💻 [**Explore GitHub Repository**](https://github.com/Dipalijaiswal/nqueen-visualizer)

---

## ✨ Features

- ♛ Visual representation of the N-Queen problem.
- 🧠 Step-by-step Backtracking algorithm visualization.
- ⚡ Adjustable animation speed (Slow to Fast).
- 🔢 User-defined number of queens (1–8).
- 📊 Displays possible queen arrangements.
- ♟️ Interactive chessboard visualization.
- 🎨 Simple and user-friendly interface.
- 🔄 Allows users to run the visualization again with a different input without refreshing the page.

---

## 🛠️ Technologies Used

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| HTML5        | Application structure               |
| CSS3         | Styling and layout                  |
| JavaScript   | Application logic and visualization |
| Font Awesome | Chess queen icons                   |
| Git          | Version control                     |
| GitHub       | Source code management              |
| Vercel       | Application deployment              |

---

## 🧠 Algorithm Used

### Backtracking Algorithm

Backtracking is an algorithmic technique that solves problems by exploring possible solutions and abandoning a path when it cannot lead to a valid solution.

In the N-Queen problem, queens are placed row by row while checking whether each position is safe.

### How It Works

1. Start with an empty chessboard.
2. Place a queen in a safe position in the current row.
3. Check whether another queen can attack that position.
4. If the position is safe, move to the next row.
5. If no safe position is available, backtrack to the previous row.
6. Try another column.
7. Continue until all valid arrangements are found.

### Conditions for a Valid Placement

A queen cannot be placed if another queen exists:

- In the same column.
- In the upper-left diagonal.
- In the upper-right diagonal.

---

## 📸 Project Preview

The application provides a visual representation of the backtracking process and displays the valid queen arrangements.

### Main Features

- **Search Board:** Displays the queen placement and backtracking process.
- **Solution Boards:** Display the valid arrangements found by the algorithm.
- **Speed Control:** Allows users to adjust visualization speed.

---

## 💻 Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Web browser
- Visual Studio Code
- Git
- VS Code Live Server extension (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Dipalijaiswal/nqueen-visualizer.git
```

### Step 2: Navigate to the Project Folder

```bash
cd nqueen-visualizer
```

### Step 3: Open in VS Code

```bash
code .
```

### Step 4: Run the Application

Open `index.html` in your browser.

Alternatively, right-click `index.html` in VS Code and select **Open with Live Server**.

---

## 📂 Project Structure

```text
nqueen-visualizer/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Understanding recursion and backtracking.
- Visualizing algorithm execution.
- Improving logical thinking and problem-solving skills.
- JavaScript DOM manipulation.
- Creating interactive web applications.
- Understanding the N-Queen problem and its valid arrangements.

---

## 👩‍💻 About the Developer

**Dipali Jaiswal**

MCA Candidate | Aspiring Full Stack Developer

Passionate about web development, algorithm visualization, problem-solving, and learning new technologies.

### Connect With Me

- 💼 LinkedIn: [Dipali Jaiswal](https://www.linkedin.com/in/dipali04/)
- 💻 GitHub: [Dipalijaiswal](https://github.com/Dipalijaiswal)
- 🚀 Live Project: [N-Queen Visualizer](https://nqueen-visualizer-vert.vercel.app/)

---

## ⭐ Support

If you find this project interesting, please consider giving the repository a star ⭐.

\<p align="center">
&#x20; \<b>Built with ❤️ by Dipali Jaiswal\</b>
\</p>

\<p align="center">
&#x20; 🚀 Code • Learn • Build • Innovate
\</p>

