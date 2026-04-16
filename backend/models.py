from sqlalchemy import Column, Integer, String, JSON, DateTime, func
from database import Base
import datetime

class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, unique=True, index=True)
    title = Column(String)
    cuisine = Column(String)
    prep_time = Column(String)
    cook_time = Column(String)
    total_time = Column(String)
    servings = Column(Integer)
    difficulty = Column(String)
    ingredients = Column(JSON) # List of dicts: {quantity, unit, item}
    instructions = Column(JSON) # List of strings
    nutrition_estimate = Column(JSON) # Dict
    substitutions = Column(JSON) # List of strings
    shopping_list = Column(JSON) # Dict: {category: [items]}
    related_recipes = Column(JSON) # List of strings
    created_at = Column(DateTime, server_default=func.now())
