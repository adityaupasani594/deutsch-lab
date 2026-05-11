// Report.jsx — Auto-generated scientific analysis report (Printable A4)
import { motion } from 'framer-motion';

export default function Report({ quizData, simulationData, onViewCertificate }) {
  if (!quizData) return null;

  const { score, percentage, weakAreas = [] } = quizData;
  const timeStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="report" className="py-24 px-6 min-h-screen print:py-0 print:px-0">

      {/* Floating Action Bar (Hidden on print) */}
      <div className="max-w-[21cm] mx-auto mb-6 flex justify-end print:hidden">
        <motion.button
          onClick={handlePrint}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors font-mono font-bold flex items-center gap-2 shadow-lg"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          Print / PDF
        </motion.button>
      </div>

      <div className="max-w-[21cm] mx-auto bg-white text-black shadow-2xl print:shadow-none p-12 md:p-16 print:p-0">
        {/* Report card — Formal white document */}
        <div className="border-2 border-black p-8 md:p-12">

          {/* Header */}
          <div className="border-b-2 border-black pb-8 mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-6 uppercase tracking-wider">
              Deutsch's Algorithm Analysis
            </h2>
            <div className="flex flex-col md:flex-row justify-between items-center text-sm font-sans gap-2 md:gap-0">
              <div className="text-gray-800"><span className="font-bold uppercase tracking-wider text-black">Date:</span> {timeStr}</div>
              <div className="text-gray-800"><span className="font-bold uppercase tracking-wider text-black">Subject:</span> Quantum Information Processing</div>
            </div>
          </div>

          <div className="space-y-12 font-serif text-gray-900 leading-relaxed text-left">
            {/* 1. Aim */}
            <section>
              <h3 className="font-sans text-xs md:text-sm tracking-widest uppercase font-bold text-black border-b border-black pb-2 mb-4">
                I. Experimental Aim
              </h3>
              <p>
                To empirically demonstrate the quantum computational speedup offered by Deutsch's algorithm.
                Specifically, to determine whether a given unknown Boolean function <span className="font-mono text-black font-bold">f(x)</span> is <b>constant</b> or <b>balanced</b>
                using exactly <i>one</i> query to a quantum oracle, outperforming the classical requirement of two deterministic queries.
              </p>
            </section>

            {/* 2. Apparatus */}
            <section>
              <h3 className="font-sans text-xs md:text-sm tracking-widest uppercase font-bold text-black border-b border-black pb-2 mb-4">
                II. Apparatus & Constraints
              </h3>
              <ul className="list-disc pl-8 space-y-2">
                <li><b>Environment:</b> Qiskit-Aer Quantum Simulator</li>
                <li><b>Register Size:</b> 2 Qubits (1 Query, 1 Ancilla)</li>
                <li><b>Oracle Type (<span className="font-mono">U_f</span>):</b> {simulationData ? simulationData.oracle_info?.label : "None configured"}</li>
                <li><b>Simulation Precision:</b> {simulationData ? simulationData.shots : "0"} discrete measurement operations (shots).</li>
              </ul>
            </section>

            {/* 3. Theory */}
            <section>
              <h3 className="font-sans text-xs md:text-sm tracking-widest uppercase font-bold text-black border-b border-black pb-2 mb-4">
                III. Theoretical Background
              </h3>
              <p className="mb-4">
                The algorithm exploits two fundamental quantum mechanical properties: <b>superposition</b> and <b>interference</b>. By preparing the query qubit in the <span className="font-mono">|+⟩</span> state and the ancilla in the <span className="font-mono">|-⟩</span> state, passing both through the target oracle <span className="font-mono">U_f</span> induces a phenomenon known as <i>phase kickback</i>. This phase factor is formally represented as:
              </p>
              <div className="my-6 p-4 border border-gray-300 bg-gray-50 text-center font-mono font-bold text-sm">
                |ψ⟩ = [ (-1)ᶠ⁽⁰⁾|0⟩ + (-1)ᶠ⁽¹⁾|1⟩ ] ⊗ |-⟩ / √2
              </div>
              <p>
                Applying a terminal Hadamard gate to the query register deterministically interferes the basis states. An observation collapsing to <span className="font-mono">|0⟩</span> unequivocally maps to a <b>constant</b> function, whilst <span className="font-mono">|1⟩</span> indicates a <b>balanced</b> function.
              </p>
            </section>

            {/* 4. Experimental Data */}
            <section>
              <h3 className="font-sans text-xs md:text-sm tracking-widest uppercase font-bold text-black border-b border-black pb-2 mb-4">
                IV. Experimental Data
              </h3>
              {simulationData ? (
                <div className="space-y-8">
                  {/* ASCII Diagram */}
                  <div>
                    <div className="font-sans text-xs font-bold text-gray-500 mb-2 uppercase">Figure 1: Generated Circuit Topology</div>
                    <div className="border border-black p-6 bg-white overflow-x-auto">
                      <pre className="font-mono text-black text-xs leading-loose">
                        {simulationData.circuit_diagram_ascii}
                      </pre>
                    </div>
                  </div>

                  {/* Distribution & Results */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <div className="overflow-x-auto">
                      <div className="font-sans text-xs font-bold text-gray-500 mb-2 uppercase">Table 1: Measurement Distribution ({simulationData.shots} shots)</div>
                      <table className="w-full border-collapse border border-black font-sans text-[11px] md:text-xs">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-black p-2 text-left">Collapsed State</th>
                            <th className="border border-black p-2 text-left">Function Indication</th>
                            <th className="border border-black p-2 text-right">Raw Counts</th>
                            <th className="border border-black p-2 text-right">Probability</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-black p-2 font-mono font-bold">|0⟩</td>
                            <td className="border border-black p-2">Constant</td>
                            <td className="border border-black p-2 text-right">{simulationData.counts["0"] || 0}</td>
                            <td className="border border-black p-2 text-right">
                              {((simulationData.counts["0"] || 0) / simulationData.shots * 100).toFixed(1)}%
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-black p-2 font-mono font-bold">|1⟩</td>
                            <td className="border border-black p-2">Balanced</td>
                            <td className="border border-black p-2 text-right">{simulationData.counts["1"] || 0}</td>
                            <td className="border border-black p-2 text-right">
                              {((simulationData.counts["1"] || 0) / simulationData.shots * 100).toFixed(1)}%
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="border border-black p-6 md:p-8 flex flex-col justify-center items-center text-center self-start">
                      <div className="font-sans text-xs font-bold text-gray-500 mb-4 uppercase">Deduction</div>
                      <div className="text-4xl font-sans font-bold text-black uppercase tracking-widest border-b border-black pb-2">
                        {simulationData.result}
                      </div>
                      <div className="font-sans text-sm text-gray-700 mt-4">
                        Algorithm measured terminal state <span className="font-mono font-bold text-black">|{simulationData.dominant_outcome}⟩</span>.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 border border-dashed border-gray-400 text-center text-gray-500 italic">
                  No simulation trace data found. The experiment must be executed in the virtual environment to append metrics to this log.
                </div>
              )}
            </section>

            {/* 6. Conclusion */}
            <section className="print:break-inside-avoid">
              <h3 className="font-sans text-xs md:text-sm tracking-widest uppercase font-bold text-black border-b border-black pb-2 mb-4">
                V. Conclusion
              </h3>
              <p>
                The empirical simulation successfully validated the theoretical theorem: the oracle was deterministically identified as <b>{simulationData ? simulationData.result.toUpperCase() : '[PENDING]'}</b> using precisely <b>1</b> algorithmic progression. This represents a demonstrated 50% query complexity reduction for the tested 1-bit boolean permutation space, successfully proving the paradigm of quantum superposition mapping onto computational phase spaces.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
