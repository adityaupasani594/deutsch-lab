"""
oracles.py — Deutsch Algorithm oracle circuits
All 4 oracle types for f: {0,1} → {0,1}
"""
from qiskit import QuantumCircuit


def build_oracle(oracle_type: str) -> QuantumCircuit:
    """
    Returns a 2-qubit oracle circuit.
    Qubit 0 = input (x), Qubit 1 = ancilla (output).
    Oracle implements |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩
    """
    oracle = QuantumCircuit(2, name=f"U_f ({oracle_type})")

    if oracle_type == "constant_0":
        # f(x) = 0 for all x → do nothing (identity)
        pass

    elif oracle_type == "constant_1":
        # f(x) = 1 for all x → flip ancilla regardless of x
        oracle.x(1)

    elif oracle_type == "balanced_xor":
        # f(x) = x → CNOT: flip ancilla when x=1
        oracle.cx(0, 1)

    elif oracle_type == "balanced_not":
        # f(x) = 1-x (NOT x) → X on control, CNOT, X back
        oracle.x(0)
        oracle.cx(0, 1)
        oracle.x(0)

    else:
        raise ValueError(f"Unknown oracle type: {oracle_type}")

    return oracle


ORACLE_DESCRIPTIONS = {
    "constant_0": {
        "label": "Constant-0",
        "math": "f(x) = 0",
        "description": "Returns 0 for all inputs. The oracle does nothing (identity).",
        "type": "constant",
    },
    "constant_1": {
        "label": "Constant-1",
        "math": "f(x) = 1",
        "description": "Returns 1 for all inputs. The oracle flips the ancilla qubit unconditionally.",
        "type": "constant",
    },
    "balanced_xor": {
        "label": "Balanced (XOR / Identity)",
        "math": "f(x) = x",
        "description": "Returns x itself. Balanced: f(0)=0, f(1)=1. Oracle uses a CNOT gate.",
        "type": "balanced",
    },
    "balanced_not": {
        "label": "Balanced (NOT)",
        "math": "f(x) = 1 \\oplus x",
        "description": "Returns the complement of x. Balanced: f(0)=1, f(1)=0. Oracle uses X-CNOT-X.",
        "type": "balanced",
    },
}
