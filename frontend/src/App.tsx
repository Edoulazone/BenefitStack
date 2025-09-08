import React, { useState } from 'react';
import { gql, useMutation, useQuery } from '@apollo/client';

const GET_BENEFITS = gql`
    query GetBenefits {
        benefits {
            id code title description netCost
        }
    }
`;

const GET_CHOICES = gql`
    query GetChoices {
        choices {
            id userId benefitCode status
        }
    }
`;

const CHOOSE_BENEFIT = gql`
    mutation ChooseBenefit($userId: String!, $benefitCode: String!, $idempotencyKey: String) {
        chooseBenefit(userId: $userId, benefitCode: $benefitCode, idempotencyKey: $idempotencyKey) {
            id status benefitCode
        }
    }
`;

function createDemoToken(tenantId: string): string {
    const payload = { tenantId, sub: 'demo-user', roles: ['employee'] };
    const payloadB64 = btoa(JSON.stringify(payload));
    return `header.${payloadB64}.signature`;
}

const DEMO_TENANTS = [
    { id: 'acme-corp', name: 'Acme Corp' },
    { id: 'beta-inc', name: 'Beta Inc' },
];

export default function App() {
    const [selectedTenant, setSelectedTenant] = useState('acme-corp');
    const [selectedBenefit, setSelectedBenefit] = useState<string>('');
    const [userId, setUserId] = useState('demo-user-123');

    const { data: benefitsData, loading: loadingBenefits } = useQuery(GET_BENEFITS);
    const { data: choicesData, loading: loadingChoices, refetch: refetchChoices } = useQuery(GET_CHOICES);

    const [chooseBenefit, { loading: submitting }] = useMutation(CHOOSE_BENEFIT, {
        refetchQueries: [{ query: GET_CHOICES }],
        onCompleted: () => setSelectedBenefit(''),
    });

    const handleTenantChange = (tenantId: string) => {
        setSelectedTenant(tenantId);
        localStorage.setItem('demo_token', createDemoToken(tenantId));
        window.location.reload();
    };

    const handleSubmitChoice = async () => {
        if (!selectedBenefit || !userId) return;

        await chooseBenefit({
            variables: {
                userId,
                benefitCode: selectedBenefit,
                idempotencyKey: `${userId}-${selectedBenefit}-${Date.now()}`,
            },
        });
    };

    const simulateFulfillment = async (choiceId: string) => {
        const token = localStorage.getItem('demo_token') || '';
        const response = await fetch('/api/webhooks/partner', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ choiceId }),
        });

        if (response.ok) {
            refetchChoices();
        }
    };

    React.useEffect(() => {
        if (!localStorage.getItem('demo_token')) {
            localStorage.setItem('demo_token', createDemoToken(selectedTenant));
        }
    }, [selectedTenant]);

    return (
        <div className="app">
            <header className="header">
                <h1>Benefits Portal</h1>
                <div className="tenant-selector">
                    <label>
                        Current Tenant:
                        <select 
                            value={selectedTenant} 
                            onChange={(e) => handleTenantChange(e.target.value)}
                        >
                            {DEMO_TENANTS.map(tenant => (
                                <option key={tenant.id} value={tenant.id}>
                                    {tenant.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            </header>

            <main className="main-content">
                <section className="employee-section">
                    <h2>Available Benefits</h2>
                    
                    {loadingBenefits ? (
                        <div className="loading">Loading benefits...</div>
                    ) : (
                        <div className="benefits-grid">
                            {benefitsData?.benefits?.map((benefit: any) => (
                                <div 
                                    key={benefit.id} 
                                    className={`benefit-card ${selectedBenefit === benefit.code ? 'selected' : ''}`}
                                >
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                    <div className="benefit-cost">Cost: €{benefit.netCost}</div>
                                    <button 
                                        onClick={() => setSelectedBenefit(benefit.code)}
                                        disabled={selectedBenefit === benefit.code}
                                        className="select-btn"
                                    >
                                        {selectedBenefit === benefit.code ? 'Selected' : 'Select'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {selectedBenefit && (
                        <div className="confirmation">
                            <h3>Confirm Your Choice</h3>
                            <label>
                                User ID:
                                <input 
                                    type="text"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                />
                            </label>
                            <button 
                                onClick={handleSubmitChoice}
                                disabled={submitting || !userId}
                                className="confirm-btn"
                            >
                                {submitting ? 'Submitting...' : 'Confirm Choice'}
                            </button>
                        </div>
                    )}
                </section>

                <section className="admin-section">
                    <h2>Admin Dashboard</h2>
                    
                    {loadingChoices ? (
                        <div className="loading">Loading choices...</div>
                    ) : (
                        <table className="choices-table">
                            <thead>
                                <tr>
                                    <th>Choice ID</th>
                                    <th>User</th>
                                    <th>Benefit</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {choicesData?.choices?.map((choice: any) => (
                                    <tr key={choice.id}>
                                        <td>{choice.id.slice(-6)}</td>
                                        <td>{choice.userId}</td>
                                        <td>{choice.benefitCode}</td>
                                        <td>
                                            <span className={`status-${choice.status.toLowerCase()}`}>
                                                {choice.status}
                                            </span>
                                        </td>
                                        <td>
                                            {choice.status === 'PENDING' && (
                                                <button 
                                                    onClick={() => simulateFulfillment(choice.id)}
                                                    className="fulfill-btn"
                                                >
                                                    Simulate Fulfillment
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>
            </main>
        </div>
    );
}
