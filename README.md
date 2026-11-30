# JSON Anonymizer

A fast, local, developer-focused tool built to anonymize, censor, and truncate JSON payloads. Perfect for sanitizing API responses or database dumps before sharing them in bug reports, documentation, or public forums.

## 🚀 Features

- **Real-time Processing:** Paste your JSON and watch it get anonymized instantly.
- **Advanced Code Editor:** Powered by `@monaco-editor/react` (the engine behind VS Code) for syntax highlighting, bracket matching, and auto-formatting.
- **Value Censoring:** Automatically converts strings to `***[length]***`, numbers to `9999`, and booleans to `false` to maintain data structure without revealing secrets.
- **Targeted Key Censorship:** Specify a comma-separated list of keys (e.g., `email, phone, ssn`) to rename those specific properties and hide their identities.
- **Array Truncation:** Limit massive arrays of objects to a specific length (up to 100). Enter `0` to keep the array length infinite.
- **Workspace Views:** Use equal columns, stacked editors, or a wider output pane. Hide either editor or the title and description in **Ansicht**. View preferences are saved in the browser.

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (Components)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)

## 📦 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/json-anonymizer.git
   cd json-anonymizer
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 💡 How to Use

1. Paste your JSON into **Input JSON**. Click **Formatieren** to pretty-print it.
2. Open **Optionen** to toggle **Werte maskieren**, enter comma-separated keys under **Schlüssel maskieren**, or set **Max. Array-Länge**. Set the limit to `0` to keep all items.
3. Click **Kopieren** in **Output** to copy the result to your clipboard.
