from sqlalchemy.orm import Session
from models import Task

def create_task(db: Session, title: str, description: str):

    task = Task(title=title, description=description)

    db.add(task)
    db.commit()
    db.refresh(task)

    return task

def get_tasks(db: Session):

    return db.query(Task).all()

def delete_task(db: Session, task_id: int):

    task = db.query(Task).filter(Task.id == task_id).first()

    db.delete(task)
    db.commit()