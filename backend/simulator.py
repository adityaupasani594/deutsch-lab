"""
simulator.py — Deutsch Algorithm simulation using Qiskit-Aer
"""
from typing import Literal
import numpy as np
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit.quantum_info import Statevector

from oracles import build_oracle, ORACLE_DESCRIPTIONS


def _qasm_dumps(qc):
    """Export circuit to QASM2 string, compatible with Qiskit 1.x and 2.x."""
    try:
        from qiskit.qasm2 import dumps
        return dumps(qc)
    except ImportError:
        return qc.qasm()



def _complex_to_dict(c: complex) -> dict:
    return {"re": round(c.real, 6), "im": round(c.imag, 6), "mag": round(abs(c), 6), "phase": round(float(np.angle(c)), 6)}


def simulate(oracle_type: str, shots: int = 1024, mode: Literal["statevector", "sampling"] = "statevector") -> dict:
    """Run the Deutsch algorithm circuit and return rich simulation data."""

    # ─── Build full Deutsch circuit ───────────────────────────────────────────
    qc = QuantumCircuit(2, 1)
    qc.x(1)              # |1⟩ on ancilla
    qc.h(0)              # H on input
    qc.h(1)              # H on ancilla → |−⟩

    # Snapshot state after initial Hadamards
    state_after_init = Statevector(qc).data.tolist()

    oracle = build_oracle(oracle_type)
    qc.barrier(label="Init")
    qc.compose(oracle, inplace=True)
    qc.barrier(label="Oracle")

    state_after_oracle = Statevector(qc).data.tolist()

    qc.h(0)              # H on input qubit
    qc.barrier(label="H₂")
    qc.measure(0, 0)

    # ─── Steps with state vectors ─────────────────────────────────────────────
    steps = _compute_steps(oracle_type)

    # ─── Get QASM ─────────────────────────────────────────────────────────────
    circuit_qasm = _qasm_dumps(qc)

    # ─── ASCII diagram ────────────────────────────────────────────────────────
    circuit_diagram_ascii = str(qc.draw(output="text", fold=-1))

    # ─── Run simulation ───────────────────────────────────────────────────────
    backend = AerSimulator()

    if mode == "statevector":
        # Statevector sim — run transpiled circuit
        sv_circuit = QuantumCircuit(2, 1)
        sv_circuit.x(1)
        sv_circuit.h(0)
        sv_circuit.h(1)
        sv_circuit.compose(build_oracle(oracle_type), inplace=True)
        sv_circuit.h(0)
        sv_circuit.measure(0, 0)

        transpiled = transpile(sv_circuit, backend)
        job = backend.run(transpiled, shots=shots)
        result = job.result()
        counts_raw = result.get_counts()

    else:
        transpiled = transpile(qc, backend)
        job = backend.run(transpiled, shots=shots)
        result = job.result()
        counts_raw = result.get_counts()

    # Normalise counts → always have "0" and "1" keys
    counts = {"0": counts_raw.get("0", 0), "1": counts_raw.get("1", 0)}

    # ─── Determine result ─────────────────────────────────────────────────────
    oracle_info = ORACLE_DESCRIPTIONS[oracle_type]
    verdict = oracle_info["type"]  # "constant" or "balanced"
    dominant = max(counts, key=lambda k: counts[k])
    # Deutsch: measuring |0⟩ → constant, |1⟩ → balanced (with probability 1)

    # Build statevector at final pre-measurement step
    pre_measure_qc = QuantumCircuit(2)
    pre_measure_qc.x(1)
    pre_measure_qc.h(0)
    pre_measure_qc.h(1)
    pre_measure_qc.compose(build_oracle(oracle_type), inplace=True)
    pre_measure_qc.h(0)
    final_sv = Statevector(pre_measure_qc).data

    statevector = [_complex_to_dict(a) for a in final_sv]

    return {
        "circuit_qasm": circuit_qasm,
        "circuit_diagram_ascii": circuit_diagram_ascii,
        "statevector": statevector,
        "counts": counts,
        "result": verdict,
        "dominant_outcome": dominant,
        "oracle_info": oracle_info,
        "steps": steps,
        "shots": shots,
        "mode": mode,
    }


def _compute_steps(oracle_type: str) -> list:
    """Compute state vectors at each step for the step-by-step animation."""
    steps = []

    # Step 0: |01⟩
    qc0 = QuantumCircuit(2)
    qc0.x(1)
    sv0 = Statevector(qc0).data
    steps.append({
        "label": "Initial State",
        "gate": "|01⟩",
        "description": "Input qubit in |0⟩, ancilla in |1⟩",
        "state": [_complex_to_dict(a) for a in sv0],
    })

    # Step 1: After H⊗H
    qc1 = QuantumCircuit(2)
    qc1.x(1)
    qc1.h(0)
    qc1.h(1)
    sv1 = Statevector(qc1).data
    steps.append({
        "label": "After H⊗H",
        "gate": "H⊗H",
        "description": "Superposition: |+⟩|−⟩ = ½(|00⟩−|01⟩+|10⟩−|11⟩)",
        "state": [_complex_to_dict(a) for a in sv1],
    })

    # Step 2: After Oracle
    qc2 = QuantumCircuit(2)
    qc2.x(1)
    qc2.h(0)
    qc2.h(1)
    qc2.compose(build_oracle(oracle_type), inplace=True)
    sv2 = Statevector(qc2).data
    steps.append({
        "label": "After Oracle U_f",
        "gate": "U_f",
        "description": "Oracle encodes f(x) via phase kickback",
        "state": [_complex_to_dict(a) for a in sv2],
    })

    # Step 3: After final H on qubit 0
    qc3 = QuantumCircuit(2)
    qc3.x(1)
    qc3.h(0)
    qc3.h(1)
    qc3.compose(build_oracle(oracle_type), inplace=True)
    qc3.h(0)
    sv3 = Statevector(qc3).data
    steps.append({
        "label": "After Final H",
        "gate": "H",
        "description": "Interference collapses input qubit: |0⟩ if constant, |1⟩ if balanced",
        "state": [_complex_to_dict(a) for a in sv3],
    })

    return steps
