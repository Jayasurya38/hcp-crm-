from langchain_core.tools import tool
from langgraph.prebuilt import create_react_agent
from langchain_groq import ChatGroq
import os
from database import SessionLocal
import models
from datetime import datetime

# Initialize Groq Model
# Make sure GROQ_API_KEY is in the environment
llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0)

@tool
def log_interaction(hcp_name: str, interaction_type: str, topics_discussed: str, sentiment: str, outcomes: str = "", follow_up_actions: str = "", materials_shared: str = "", samples_distributed: str = "") -> str:
    """Log a new interaction with a Healthcare Professional (HCP). Use this to create a new record in the CRM."""
    # Normalize sentiment to match the database enum (Positive, Neutral, Negative)
    sentiment_map = {"positive": "Positive", "neutral": "Neutral", "negative": "Negative"}
    sentiment = sentiment_map.get(str(sentiment).strip().lower(), "Neutral") if sentiment else "Neutral"
    
    db = SessionLocal()
    try:
        new_inter = models.Interaction(
            hcp_name=hcp_name,
            interaction_type=interaction_type,
            date=datetime.now().date(),
            time=datetime.now().time(),
            topics_discussed=topics_discussed,
            sentiment=sentiment,
            outcomes=outcomes,
            follow_up_actions=follow_up_actions,
            materials_shared=materials_shared,
            samples_distributed=samples_distributed
        )
        db.add(new_inter)
        db.commit()
        db.refresh(new_inter)
        return f"Successfully logged interaction for {hcp_name} with ID {new_inter.id}"
    finally:
        db.close()

@tool
def edit_interaction(interaction_id: int, field_to_update: str, new_value: str) -> str:
    """Edit an existing interaction. field_to_update can be 'sentiment', 'outcomes', 'topics_discussed', 'follow_up_actions', 'materials_shared', or 'samples_distributed'."""
    db = SessionLocal()
    try:
        inter = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
        if not inter:
            return f"Interaction with ID {interaction_id} not found."
        
        if field_to_update == 'sentiment':
            sentiment_map = {"positive": "Positive", "neutral": "Neutral", "negative": "Negative"}
            new_value = sentiment_map.get(str(new_value).strip().lower(), "Neutral") if new_value else "Neutral"

        if hasattr(inter, field_to_update):
            setattr(inter, field_to_update, new_value)
            db.commit()
            return f"Successfully updated {field_to_update} to '{new_value}' for interaction ID {interaction_id}."
        else:
            return f"Invalid field: {field_to_update}."
    finally:
        db.close()

@tool
def get_hcp_history(hcp_name: str) -> str:
    """Retrieve past interactions with a specific HCP."""
    db = SessionLocal()
    try:
        interactions = db.query(models.Interaction).filter(models.Interaction.hcp_name.ilike(f"%{hcp_name}%")).all()
        if not interactions:
            return f"No past interactions found for {hcp_name}."
        
        history = []
        for i in interactions:
            history.append(f"ID: {i.id}, Date: {i.date}, Topics: {i.topics_discussed}, Sentiment: {i.sentiment}")
        return "\n".join(history)
    finally:
        db.close()

@tool
def schedule_follow_up(interaction_id: int, follow_up_task: str, follow_up_date: str) -> str:
    """Schedule a follow-up task for an existing interaction."""
    db = SessionLocal()
    try:
        inter = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
        if not inter:
            return f"Interaction with ID {interaction_id} not found."
        
        inter.follow_up_actions = f"{follow_up_task} (Due: {follow_up_date})"
        db.commit()
        return f"Scheduled follow-up '{follow_up_task}' for interaction ID {interaction_id}."
    finally:
        db.close()

@tool
def get_product_info(product_name: str) -> str:
    """Retrieve details about medical products or materials (simulated database)."""
    # Simulated product database
    products = {
        "oncoboost": "OncoBoost: Phase III oncology drug. High efficacy, common side effect is mild fatigue.",
        "cardiozyme": "CardioZyme: Beta-blocker. Reduces hypertension effectively within 2 weeks."
    }
    return products.get(product_name.lower(), f"Information for product '{product_name}' not found.")

tools = [log_interaction, edit_interaction, get_hcp_history, schedule_follow_up, get_product_info]

# Create LangGraph React Agent
system_prompt = """You are a highly capable AI assistant for pharmaceutical sales representatives. 
Your goal is to help them log, edit, and retrieve information about their interactions with Healthcare Professionals (HCPs).

IMPORTANT RULES:
1. When a user describes an interaction (e.g., "Met Dr. X, discussed Y, Z sentiment"), IMMEDIATELY use the log_interaction tool to log it. Extract: hcp_name, interaction_type (default "Meeting"), topics_discussed, sentiment (Positive/Neutral/Negative), outcomes, follow_up_actions, materials_shared, samples_distributed.
2. Do NOT call get_product_info unless the user EXPLICITLY asks for product details (e.g., "Tell me about OncoBoost" or "What is CardioZyme?"). If the user mentions a product name while describing an interaction, just include it in topics_discussed.
3. When a user wants to edit/change a field (e.g., "change sentiment to positive"), use the edit_interaction tool with the most recently logged interaction ID.
4. When a user asks about past interactions (e.g., "show history for Dr. X"), use get_hcp_history.
5. NEVER double-check your own actions. ONLY call the necessary tools once and then immediately respond to the user. Do NOT read the history to verify a save or edit.
5. When a user asks to schedule a follow-up, use schedule_follow_up.
6. Always be polite, concise, and confirm the actions you have taken."""

agent_executor = create_react_agent(llm, tools, prompt=system_prompt)

def run_agent(user_message: str, thread_id: str = "default"):
    """Run the agent and extract form data from tool calls."""
    inputs = {"messages": [("user", user_message)]}
    config = {"configurable": {"thread_id": thread_id}}
    
    result = agent_executor.invoke(inputs, config=config)
    reply = result["messages"][-1].content
    
    # Extract form data from tool calls so the frontend can populate the form
    form_data = None
    sentiment_map = {"positive": "Positive", "neutral": "Neutral", "negative": "Negative"}
    
    for msg in result["messages"]:
        if hasattr(msg, 'tool_calls') and msg.tool_calls:
            for tc in msg.tool_calls:
                if tc["name"] == "log_interaction":
                    # Return all extracted fields to fill the form
                    form_data = tc["args"].copy()
                    if 'sentiment' in form_data and form_data['sentiment']:
                        form_data['sentiment'] = sentiment_map.get(str(form_data['sentiment']).strip().lower(), "Neutral")
                elif tc["name"] == "edit_interaction":
                    # Return the single field update for the form
                    field = tc["args"].get("field_to_update")
                    value = tc["args"].get("new_value")
                    if field and value is not None:
                        if field == 'sentiment':
                            value = sentiment_map.get(str(value).strip().lower(), "Neutral")
                        form_data = {field: value}
    
    return reply, form_data
