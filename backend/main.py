from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os

import models, schemas, database, extractor
from database import engine

@app.on_event("startup")
async def startup_event():
    models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Recipe Extractor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/extract", response_model=schemas.RecipeOut)
def extract_recipe(request: schemas.ExtractRequest, db: Session = Depends(database.get_db)):
    # Check if URL already exists in DB
    existing_recipe = db.query(models.Recipe).filter(models.Recipe.url == str(request.url)).first()
    if existing_recipe:
        return existing_recipe

    try:
        content = extractor.scrape_url(str(request.url))
        recipe_data = extractor.extract_recipe_data(content, str(request.url))
        
        db_recipe = models.Recipe(**recipe_data.dict())
        db.add(db_recipe)
        db.commit()
        db.refresh(db_recipe)
        return db_recipe
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to extract recipe: {str(e)}")

@app.get("/recipes", response_model=List[schemas.RecipeOut])
def get_recipes(db: Session = Depends(database.get_db)):
    return db.query(models.Recipe).order_by(models.Recipe.created_at.desc()).all()

@app.get("/recipes/{recipe_id}", response_model=schemas.RecipeOut)
def get_recipe(recipe_id: int, db: Session = Depends(database.get_db)):
    recipe = db.query(models.Recipe).filter(models.Recipe.id == recipe_id).first()
    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe
