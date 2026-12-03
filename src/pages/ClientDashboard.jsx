import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ClientDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/client/portal/dashboard').then((res) => setData(res.data.data)).catch(() => {});
  }, []);

  if (!data) return <div className="p-6 text-[#78827C]">Loading your dashboard...</div>;
  const s = data.stats;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#25332F]">Welcome, {data.client?.companyName}</h2>
        <p className="text-[13px] text-[#78827C]">Campaign performance, assigned vehicles &amp; billing summary</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Campaigns', val: s.totalCampaigns },
          { label: 'Active Campaigns', val: s.activeCampaigns },
          { label: 'Assigned Vehicles', val: s.assignedVehicles },
          { label: 'Running Ads', val: s.runningAds },
          { label: 'Stopped Ads', val: s.stoppedAds },
          { label: 'Total Billed', val: `₹${s.totalBilled?.toLocaleString()}` },
          { label: 'Total Received', val: `₹${s.totalReceived?.toLocaleString()}` },
          { label: 'Outstanding Balance', val: `₹${s.outstanding?.toLocaleString()}` },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-[#E8E7DE] p-5 hover:border-[#D9C39B] transition-colors">
            <p className="text-xs font-medium text-[#78827C]">{card.label}</p>
            <p className="mt-1.5 text-[26px] font-semibold text-[#25332F] tabular-nums">{card.val}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E8E7DE] p-5">
        <h3 className="text-sm font-semibold text-[#25332F] mb-3">Recent Campaigns</h3>
        <div className="divide-y divide-[#E8E7DE]">
          {data.campaigns.map((c) => (
            <div key={c._id} className="py-2.5 flex justify-between text-[13px]">
              <span className="font-medium text-[#25332F]">{c.name}</span>
              <span className="text-xs text-[#78827C]">{c.assignedVehicleCount} vehicles • {c.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
