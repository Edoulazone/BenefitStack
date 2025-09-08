/*
Tenant selector, queries, mutation and webhook call
Queries populate UI; mutations change state
After chooseBenefit, we refetch choices to get the new record
The “Admin → Simulate” button calls a REST endpoint to mimic a partner webhook\
*/

import React, { useState } from 'react';
import { gql, useMutation, useQuery } from '@apollo/client';

// 1) Define GraphQL operations
const Q_BENEFITS = gql`query { benefits { id code title description netCost } }`;
const Q_CHOICES  = gql`query { choices  { id userId benefitCode status } }`;
const M_CHOOSE   = gql`mutation($userId:String!, $benefitCode:String!, $idempotencyKey:String){
  chooseBenefit(userId:$userId, benefitCode:$benefitCode, idempotencyKey:$idempotencyKey){ id status benefitCode }
}`;

// 2) A tiny helper to create a demo token with a tenantId
function issueDemoJWT(tenantId: string) {
  // Super fake token: first part is base64 JSON. Guard only cares about payload in this demo.
  const payload = btoa(JSON.stringify({ tenantId, sub: 'user-123', roles: ['employee'] }));
  const token = `${payload}.${payload}.signature`;
  localStorage.setItem('demo_jwt', token);
}

const TENANTS = [
  { label: 'Acme', id: 'acme' },
  { label: 'BetaCorp', id: 'betacorp' },
];

export default function App(){
  // Track selected tenant for the UI (token carries the real truth)
  const [tenant, setTenant] = useState('acme');
  const [userId, setUserId] = useState('user-123');
  const [selected, setSelected] = useState<string>('');

  // 3) Fetch data via GraphQL
  const { data: benefitsData, loading: loadingBenefits } = useQuery(Q_BENEFITS);
  const { data: choicesData, loading: loadingChoices, refetch: refetchChoices } = useQuery(Q_CHOICES);

  // 4) Prepare the mutation function
  const [chooseBenefit] = useMutation(M_CHOOSE, {
    // After mutation, refresh choices so UI shows the new row
    refetchQueries: [{ query: Q_CHOICES }],
  });

  // 5) Simulate a partner webhook call (REST)
  async function simulateFulfillment(choiceId: string){
    const url = import.meta.env.VITE_WEBHOOK_URL || 'http://localhost:4000/webhooks/partner';
    const token = localStorage.getItem('demo_jwt') || '';
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ choiceId }),
    });
    await refetchChoices(); // reflect new status
  }

  return (
    <div>
      {/* Header with tenant selector issues a demo token */}
      <header style={{display:'flex', gap:12, alignItems:'center', padding:12, borderBottom:'1px solid #ddd'}}>
        <strong>Benefits Demo</strong>
        <span>Tenant:</span>
        <select
          value={tenant}
          onChange={e => { setTenant(e.target.value); issueDemoJWT(e.target.value); }}
        >
          {TENANTS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        <button onClick={()=> { localStorage.removeItem('demo_jwt'); alert('Cleared demo token'); }}>
          Clear Token
        </button>
      </header>

      <main style={{display:'flex', gap:16}}>
        {/* Employee side */}
        <section style={{flex:1, padding:12, borderRight:'1px solid #eee'}}>
          <h2>Choose a Benefit</h2>
          {loadingBenefits ? <p>Loading benefits…</p> : (
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:12}}>
              {benefitsData?.benefits?.map((b:any) => (
                <div key={b.id} style={{border:'1px solid #ddd', borderRadius:8, padding:12}}>
                  <h3 style={{marginTop:0}}>{b.title}</h3>
                  <div style={{opacity:0.8}}>{b.description}</div>
                  <div style={{margin:'8px 0'}}>Net cost: €{b.netCost}</div>
                  <button onClick={() => setSelected(b.code)}>Select</button>
                </div>
              ))}
            </div>
          )}

          {/* A small confirm area after selecting a benefit */}
          {selected && (
            <div style={{marginTop:16}}>
              <label>
                User ID:&nbsp;
                <input value={userId} onChange={e => setUserId(e.target.value)} />
              </label>
              <button
                style={{marginLeft:8}}
                onClick={() => chooseBenefit({
                  variables: { userId, benefitCode: selected, idempotencyKey: crypto.randomUUID() },
                })}
              >
                Confirm choice
              </button>
            </div>
          )}
        </section>

        {/* Admin side */}
        <section style={{flex:1, padding:12}}>
          <h2>Admin – Choices</h2>
          {loadingChoices ? <p>Loading choices…</p> : (
            <table>
              <thead><tr><th>ID</th><th>User</th><th>Benefit</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {choicesData?.choices?.map((c:any) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.userId}</td>
                    <td>{c.benefitCode}</td>
                    <td>{c.status}</td>
                    <td>
                      {c.status !== 'FULFILLED' && (
                        <button onClick={() => simulateFulfillment(c.id)}>Simulate Fulfillment</button>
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