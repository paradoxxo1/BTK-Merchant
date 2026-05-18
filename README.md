# 🧠 MarketPilot AI — The Synthetic Merchant

> **AI-powered multi-agent product validation system for e-commerce sellers.**
>
> MarketPilot AI doesn't just generate product listings — it simulates real customers to determine whether a product is worth selling **before** you spend money on ads, inventory, and time.

<table>
  <tr>
    <td width="50%">
      <img src="https://github.com/user-attachments/assets/8f352ca9-5e0c-42ab-94b4-313703ec77a4" alt="Dashboard Preview 1" width="100%" />
    </td>
    <td width="50%">
      <img src="https://github.com/user-attachments/assets/c9141a5d-bb54-4dcc-b881-7fbb02985b24" alt="Dashboard Preview 2" width="100%" />
    </td>
  </tr>
</table>


---

![MarketPilot AI Dashboard](./assets/dashboard-preview.png)

---

## 🚀 Overview

Most AI tools can generate titles and descriptions.

**MarketPilot AI goes one step further.**

It creates a complete product listing and then tests it using synthetic customer personas such as:

* 🎯 Quality-focused buyers
* 💸 Price-sensitive students
* 🤔 Skeptical shoppers
* ⚡ Impulsive buyers

The system iteratively improves the listing until it receives virtual customer approval.

---

## 🏆 Why This Project Matters

Launching a product in e-commerce involves significant risk:

* ❌ Poor market demand
* ❌ Weak product positioning
* ❌ Unconvincing descriptions
* ❌ Low click-through rates
* ❌ Wasted advertising budget

### ✅ Our Solution

MarketPilot AI acts as a **Synthetic Merchant**, validating products before they go live.

It answers one critical question:

> **"Will this product actually sell?"**

---

## 🧠 Multi-Agent Feedback Loop

The core innovation is a self-criticizing AI system built with four autonomous agents.

```text
User Input
   ↓
Trend Analyst
   ↓
Creative Director
   ↓
Consumer Simulator
   ↓
Optimizer
   ↓
Final Approved Listing
```

---

## 🤖 Agents

### 📈 1. Trend Analyst — Live Scout

Identifies emerging micro-niches and rising trends.

#### Example

Instead of:

* "Cat T-Shirt"

Finds:

* "Minimalist illustrations for remote workers who own cats"

#### Responsibilities

* Market research
* Trend discovery
* Micro-niche identification
* Keyword extraction

---

### 🎨 2. Creative Director — Content Generator

Generates optimized e-commerce content using Gemini.

#### Outputs

* SEO-friendly title
* Persuasive description
* Product concept
* 13 optimized tags

---

### 🛒 3. Consumer Simulator — Virtual Critic

Acts as realistic buyer personas and critiques the generated listing.

#### Example Feedback

* "This description doesn't build trust."
* "The title feels generic."
* "I would not click on this listing."

---

### 🔧 4. The Optimizer — Revisionist

Refines the listing based on synthetic customer feedback until the score is acceptable.

#### Responsibilities

* Improve trust signals
* Strengthen benefits
* Optimize wording
* Increase conversion potential

---

## 📊 Key Features

* 🔍 Emerging trend analysis
* 🧠 Multi-agent autonomous workflow
* 👥 Synthetic customer simulation
* 🔁 Feedback-driven optimization
* 📈 Market trend visualization
* 📝 Real-time system logs
* 🏆 Sales success score
* 🏷️ Auto-generated SEO tags

---

## 🖥️ Dashboard Preview

### Agent Status Tracking

* Real-time progress of all agents

### Market Volume & Trend Analysis

* Interactive trend chart

### Live System Logs

* Detailed internal reasoning output

### Final Optimized Listing

* Sales score
* SEO title
* Description
* Critical tags

---

## 🏗️ Architecture

```text
Frontend (HTML/CSS/Bootstrap + Chart.js)
          ↓
FastAPI Backend
          ↓
LangGraph Orchestration
          ↓
Gemini 1.5 Pro API
          ↓
Multi-Agent Feedback Loop
```

---

## 🛠️ Tech Stack

| Layer           | Technology                 |
| --------------- | -------------------------- |
| LLM             | Gemini 1.5 Pro             |
| Agent Framework | LangGraph                  |
| Backend         | FastAPI                    |
| Frontend        | HTML, CSS, Bootstrap       |
| Charts          | Chart.js                   |
| Styling         | GitHub-inspired Dark Theme |

---

## 💡 Example Workflow

### User Input

```text
oyuncu koltuğu
```

### Trend Analyst Output

```text
RGB lighting integrated ergonomic gaming chair accessories
```

### Creative Director Output

* SEO title
* Sales description
* Product tags

### Consumer Simulator Critique

```text
"This description sounds generic and lacks trust signals."
```

### Optimizer Output

* Revised title
* Improved description
* 96/100 Sales Success Score

---

## 📈 Example Output

| Metric                    | Value  |
| ------------------------- | ------ |
| Sales Success Score       | 96/100 |
| Virtual Customer Approval | 98%    |
| Generated Tags            | 13     |
| Optimization Rounds       | 1–3    |

---

## 🔥 Innovation Highlights

### 🧠 Agentic AI

Multiple specialized agents collaborate and critique each other.

### 👤 Synthetic Customer Validation

Products are tested from a buyer's perspective.

### 💰 Cost Reduction

Avoids launching low-performing products.

### 🚀 Competitive Advantage

Transforms AI from content generation to business decision-making.

---

## 🎯 Target Users

* Etsy sellers
* Amazon FBA entrepreneurs
* Shopify store owners
* Print-on-demand creators
* Digital product sellers

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/marketpilot-ai.git
cd marketpilot-ai
```

### Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # macOS/Linux
venv\Scripts\activate      # Windows
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Environment Variables

Create a `.env` file:

```env
GOOGLE_API_KEY=your_gemini_api_key
```

### Run Backend

```bash
uvicorn main:app --reload
```

### Open Frontend

```bash
http://127.0.0.1:8000
```

---

## 📁 Project Structure

```text
marketpilot-ai/
│── backend/
│   ├── agents/
│   │   ├── trend_analyst.py
│   │   ├── creative_director.py
│   │   ├── consumer_sim.py
│   │   └── optimizer.py
│   ├── graph.py
│   ├── main.py
│   └── schemas.py
│
│── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
│── assets/
│   └── dashboard-preview.png
│
│── requirements.txt
│── .env.example
│── README.md
```

---

## 🧪 Future Improvements

* 🌍 Multi-language listing generation
* 🛍️ Etsy and Amazon API integration
* 📊 Historical performance tracking
* 🤖 Multiple consumer personas
* 💸 Profitability forecasting
* 🖼️ AI-generated product mockups

---

## 🏅 Hackathon Scoring Alignment

| Criteria               | Impact |
| ---------------------- | ------ |
| Innovation             | ⭐⭐⭐⭐⭐  |
| Use of Gemini          | ⭐⭐⭐⭐⭐  |
| Agentic Systems        | ⭐⭐⭐⭐⭐  |
| Business Value         | ⭐⭐⭐⭐⭐  |
| Presentation Potential | ⭐⭐⭐⭐⭐  |

---

## 📽️ Demo Concept

A cinematic presentation where AI agents debate internally:

* Trend Analyst discovers opportunity
* Creative Director builds listing
* Consumer Simulator rejects weak copy
* Optimizer refines
* Final approval score appears

---

## 🤝 Team Workflow

* **Frontend Developer:** Dashboard UI and data visualization
* **Backend Developer:** LangGraph orchestration and API
* **Presentation Lead:** Video and pitch preparation

---

## 📜 License

MIT License

---

## 🌟 Final Vision

> **"Don't launch products blindly. Let AI simulate the market before you invest."**

MarketPilot AI transforms e-commerce from guesswork into data-driven decision making.

---

### ⭐ If you like this project, give it a star on GitHub!
