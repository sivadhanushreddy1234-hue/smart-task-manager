from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal, engine, Base
from schemas import TaskCreate
import crud
import models

Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()

@app.post("/tasks")
def create_task(task: TaskCreate, db: Session = Depends(get_db)):

    return crud.create_task(db, task.title, task.description)

@app.get("/tasks")
def get_tasks(db: Session = Depends(get_db)):

    return crud.get_tasks(db)

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):

    crud.delete_task(db, task_id)

    return {"message": "Task Deleted"}