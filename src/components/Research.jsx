import React from 'react';

const Research = () => {
    return (
        <section id="research" className="section">
            <div className="container">
                <h2 className="section-title">Research Work</h2>

                <div className="research-item">
                    <h3>CLOUD MORPH (Springer, ICDSA 2025)</h3>
                    <p>
                        Proposed a hybrid optimization framework combining IDMOA + BResRNN for trust-aware workload migration in heterogeneous cloud systems.
                        Achieved better energy savings, faster response times, and reduced operational costs compared to GA/PSO — offering scalability for modern cloud and edge–cloud environments.
                    </p>
                </div>

                <div className="research-item">
                    <h3>CIGIN Model – Chemically Interpretable Graph Interaction Network</h3>
                    <p>
                        Reproduced and extended CIGIN using PyTorch + RDKit, leveraging Graph Neural Networks (GNNs) with attention pooling for interpretable solvation energy prediction — bridging AI, chemistry, and drug discovery.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Research;
