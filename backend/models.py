from sqlalchemy import Column, Integer, String, Text, Date, Time, Enum
import enum
from database import Base

class SentimentEnum(str, enum.Enum):
    Positive = "Positive"
    Neutral = "Neutral"
    Negative = "Negative"

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(255), index=True)
    interaction_type = Column(String(100))
    date = Column(Date)
    time = Column(Time)
    attendees = Column(String(500))
    topics_discussed = Column(Text)
    materials_shared = Column(Text)
    samples_distributed = Column(Text)
    sentiment = Column(Enum(SentimentEnum), default=SentimentEnum.Neutral)
    outcomes = Column(Text)
    follow_up_actions = Column(Text)
