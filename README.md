# AI-First CRM: HCP Interaction Module

An AI-powered CRM module designed for pharmaceutical field representatives to log, manage, and retrieve interactions with Healthcare Professionals (HCPs) using a natural language "AI-First" interface.

## 🚀 Overview
Traditional CRMs rely on tedious manual data entry. This project implements an **AI-Controlled Form** paradigm where the representative describes their meeting to an AI Assistant, which then automatically extracts clinical data, sentiment, products discussed, and follow-up tasks to populate a structured CRM form.

## ✨ Key Features
- **AI-Driven Form Population**: Natural language processing extracts entities (HCP Name, Interaction Type, Sentiment, Topics, etc.) directly into the UI.
- **Split-Screen Interface**: Real-time synchronization between the Chat Assistant (Right) and Interaction Details Form (Left).
- **LangGraph Intelligence**: Uses 5 specialized tools for logging, editing, history retrieval, follow-ups, and product info.
- **Sentiment Analysis**: Automatic inference of HCP sentiment (Positive/Neutral/Negative) with visual icon representation.
- **Medical Product Database**: Simulated database for fetching details about drugs like *OncoBoost* and *CardioZyme*.
- **Task Management**: Integrated follow-up scheduling linked to specific HCP interactions.

## 🛠️ Tech Stack
- **Frontend**: React, Redux Toolkit, Tailwind CSS, Lucide Icons, Axios.
- **Backend**: FastAPI, LangGraph, LangChain, Groq (Llama-3.1-8b-instant).
- **Database**: PostgreSQL (via SQLAlchemy ORM).
- **Build Tool**: Vite.

## 📋 Prerequisites
- **Node.js** (v18+)
- **Python** (v3.10+)
- **PostgreSQL** instance
- **Groq API Key** (Get it at [console.groq.com](https://console.groq.com/))

## ⚙️ Installation & Setup

### 1. Database Setup
Create a PostgreSQL database named `hcp_crm` (or your preferred name).

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in the `backend` folder:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/hcp_crm
GROQ_API_KEY=your_groq_api_key_here
```

Run the backend server:
```bash
python main.py
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Run the frontend development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🤖 AI Tools (LangGraph)
The system implements 5 core AI tools:
1. `log_interaction`: Extracts and logs new interactions.
2. `edit_interaction`: Updates specific fields in existing records.
3. `get_hcp_history`: Retrieves past meeting summaries for an HCP.
4. `schedule_follow_up`: Links tasks and due dates to an interaction.
5. `get_product_info`: Provides clinical info on pharmaceutical products.

## 📝 Usage Guide
1. **Log a Meeting**: Type *"Met Dr. Smith today, discussed OncoBoost efficacy, observed positive sentiment"* into the chat.
2. **Review the Form**: Watch as the left panel auto-fills based on the AI's extraction.
3. **Refine Data**: Ask the AI *"Change the sentiment to Neutral"* or *"Add 'Shared Clinical PDF' to materials"*.
4. **Save**: Click **Save Interaction** to persist the data to the PostgreSQL database.
5. **View History**: Ask *"Show me history for Dr. Smith"* to see previous logs.

## 📄 License
This project was developed for the HCP CRM Module Challenge.
