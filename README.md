# Chronis — E2E User Experience Prototype

Welcome to the **Chronis** End-to-End User Experience Prototype. This project is a functional, highly interactive, and responsive web application designed for the Chronis Product & App Engineer hiring assessment. 

Chronis is an AI-powered behavioral intelligence engine that correlates wearbles data (like sleep, heart rate, activity) with digital log data (like phone screen time, keystroke patterns) to deliver actionable personal health insights.

---

## 🚀 Key Features

### 1. Interactive Dashboard (Component 1)
* **Persona Switcher**: Toggles between three distinct user personas (Alex the Overworked Dev, Sarah the Jet-Lagged Consultant, and Marcus the Elite Athlete) to see how the dashboard, insights, and data confidence adapt to different behavioral profiles.
![alt text](image.png)
![alt text](image-1.png)
* **Model Confidence Indicator**: Displays an interactive circular gauge representing overall data quality and model certainty. Users can expand this to see a detailed breakdown (Source Completeness, Sensor Reliability, and Data Recency) along with natural language explanations of recent data gaps.
* **Biometric Sparklines**: Beautiful, responsive, custom-built SVG sparklines showing 7-day trends for Sleep, Focus, Activity, and Stress.
* **Recent Changes Feed**: Highlights recent deviations in user patterns (e.g., "Screen time after 10 PM increased by 23 min/day").

### 2. Insight Explorer Deep-Dive (Component 2)
* **Custom SVG Interactive Charts**: A custom-drawn, animated, and responsive correlation chart plotting variables (e.g., *Deep Sleep Latency vs. Screen Time* or *REM Sleep vs. Alcohol Units*). Hovering over data points displays a custom tooltip.
![alt text](image-3.png)
![alt text](image-4.png)
* **Data Uncertainty & Gaps**: Outlines exactly what sensor data was missing, how the model estimated it, and lists a precise statistical margin of error.
* **Manual Data Correction**: Provides a simulated logging interface that lets users manually enter missing details to resolve data gaps and improve model confidence.
* **Feedback Loop**: Enables users to agree, disagree, or snooze the recommendation, helping the system learn and adapt.
![alt text](image-5.png)

### 3. Narrative Timeline (Component 3)
* **Chronological Navigation Scrubber**: A responsive horizontal timeline slider allowing users to scrub between weeks (May – June) to explore historical shifts.
* **Visual Milestones**: Categorized cards detailing systemic changes over time (e.g., *Marathon Race Day* or *Eastbound Jet Lag*).
* **Critical Pivot Points**: Flags high-impact weeks where the user's baseline changed significantly.
![alt text](image-2.png)


---

## 🛠️ Tech Stack & Architecture

* **Frontend Framework**: React 19 (TypeScript)
* **Build System**: Vite
* **Styling**: Vanilla CSS (no heavy CSS frameworks; uses modern variables, glassmorphism, flexbox/grid, and fluid transitions)
* **Icons**: Lucide React
* **Graphics**: Custom SVGs (for maximum responsiveness, pixel-perfection, and control over hover states and animations)

---

## 📦 Local Run Instructions

To run the application locally, ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd agitated-noether
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   *The app will be available locally at `http://localhost:5173` (or the port specified in your terminal).*

4. **Build for Production**:
   ```bash
   npm run build
   ```
   *Generates optimized, production-ready static assets in the `/dist` directory.*

---

## 📄 Product Judgment Document
The complete product rationale outlining the key design decisions, trade-offs, and future roadmap can be viewed in the markdown file at [`./product_judgment.md`](./product_judgment.md).
