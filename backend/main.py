from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import json
import os

app = FastAPI(title="Creative Corner Expense Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = "expenses.json"


class Expense(BaseModel):
    id: int
    title: str
    amount: float
    category: str
    date: str


# -------------------------
# FILE HELPERS
# -------------------------
def load_expenses():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r") as f:
        return json.load(f)


def save_expenses(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=4)


# -------------------------
# ROUTES
# -------------------------
@app.get("/api/expenses", response_model=List[Expense])
def get_expenses():
    return load_expenses()


@app.post("/api/expenses", response_model=Expense)
def add_expense(expense: Expense):
    data = load_expenses()
    data.append(expense.dict())
    save_expenses(data)
    return expense


@app.delete("/api/expenses/{expense_id}")
def delete_expense(expense_id: int):
    data = load_expenses()
    data = [e for e in data if e["id"] != expense_id]
    save_expenses(data)
    return {"message": "deleted"}


@app.get("/api/expenses/summary")
def get_summary():
    data = load_expenses()

    total = sum(item["amount"] for item in data)

    category_totals = {}
    for item in data:
        cat = item["category"]
        category_totals[cat] = category_totals.get(cat, 0) + item["amount"]

    return {
        "total_spent": total,
        "by_category": category_totals
    }