"""
main.py — FastAPI server for Deutsch Lab
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
import traceback

from simulator import simulate

app = FastAPI(title="Deutsch Lab API", version="1.0.0")

# ─── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Models ───────────────────────────────────────────────────────────────────
class SimulateRequest(BaseModel):
    oracle_type: Literal["constant_0", "constant_1", "balanced_xor", "balanced_not"] = Field(
        ..., description="Which oracle function to use"
    )
    shots: int = Field(default=1024, ge=1, le=8192, description="Number of measurement shots")
    mode: Literal["statevector", "sampling"] = Field(default="statevector")


# ─── Routes ───────────────────────────────────────────────────────────────────
@app.get("/health")
def health():
    return {"status": "online", "service": "Deutsch Lab API", "qiskit": "ready"}


@app.post("/api/simulate")
def run_simulation(req: SimulateRequest):
    try:
        result = simulate(
            oracle_type=req.oracle_type,
            shots=req.shots,
            mode=req.mode,
        )
        return result
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/oracles")
def list_oracles():
    from oracles import ORACLE_DESCRIPTIONS
    return ORACLE_DESCRIPTIONS
