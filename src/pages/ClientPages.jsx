import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import LeafletMapView from '../components/LeafletMapView';

export function ClientProfile() {
  const { user } = useAuth();
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/change-password', pwForm);
      Swal.fire('Success', 'Password updated successfully', 'success');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Failed to update password', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div className="bg-white rounded-xl border border-[#E5EAF1] p-6 space-y-3">
        <h2 className="text-xl font-bold">My Profile</h2>
        <p className="text-sm"><strong>Name:</strong> {user?.name}</p>
        <p className="text-sm"><strong>Email:</strong> {user?.email}</p>
        <p className="text-sm capitalize"><strong>Role:</strong> {user?.role?.replace('_', ' ')}</p>
      </div>
      <form onSubmit={handlePasswordChange} className="bg-white rounded-xl border border-[#E5EAF1] p-6 space-y-3">
        <h3 className="font-bold text-sm">Change Password</h3>
        <input type="password" required placeholder="Current Password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
        <input type="password" required minLength={6} placeholder="New Password (min 6 chars)" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
        <button type="submit" className="px-4 py-2 bg-[#16B8A6] text-white rounded-lg text-sm font-semibold">Update Password</button>
      </form>
    </div>
  );
}

export function ClientCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', city: '', startDate: '', endDate: '', budget: '', capacity: 10 });

  const load = () => api.get('/campaign/portal/my-campaigns').then((r) => setCampaigns(r.data.data.campaigns));
  useEffect(() => { load(); }, []);

  const handleRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/campaign/portal/request', form);
      Swal.fire('Submitted', 'Campaign request sent to Admin for review', 'success');
      setShowModal(false);
      load();
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Failed', 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">My Campaigns</h2>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-[#16B8A6] text-white rounded-lg text-sm font-semibold">Request Campaign</button>
      </div>
      <div className="bg-white rounded-xl border border-[#E5EAF1] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-[#718096] border-b">
            <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">City</th><th className="px-4 py-3">Vehicles</th><th className="px-4 py-3">Budget</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y">
            {campaigns.map((c) => (
              <tr key={c._id}>
                <td className="px-4 py-3 font-mono text-xs">{c.campaignCode}</td>
                <td className="px-4 py-3 font-semibold">{c.name}</td>
                <td className="px-4 py-3">{c.city}</td>
                <td className="px-4 py-3">{c.assignedVehicleCount} / {c.capacity}</td>
                <td className="px-4 py-3">₹{c.budget?.toLocaleString()}</td>
                <td className="px-4 py-3">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold">Request New Campaign</h3>
            <form onSubmit={handleRequest} className="space-y-3">
              <input required placeholder="Campaign Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
              <input required placeholder="Target City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
                <input required type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" placeholder="Budget (₹) *" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
                <input required type="number" placeholder="Vehicles *" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} className="w-full px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-[#E5EAF1] rounded-lg text-sm">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#16B8A6] text-white rounded-lg text-sm font-semibold">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function ClientVehicles() {
  const [assignments, setAssignments] = useState([]);
  useEffect(() => {
    api.get('/assignment/portal/vehicles').then((r) => setAssignments(r.data.data.assignments));
  }, []);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Assigned Vehicles</h2>
      <div className="bg-white rounded-xl border border-[#E5EAF1] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-[#718096] border-b">
            <tr><th className="px-4 py-3">Vehicle ID</th><th className="px-4 py-3">Campaign</th><th className="px-4 py-3">City / Area</th><th className="px-4 py-3">Ad Status</th><th className="px-4 py-3">Last GPS Update</th></tr>
          </thead>
          <tbody className="divide-y">
            {assignments.map((a) => (
              <tr key={a._id}>
                <td className="px-4 py-3 font-mono text-xs font-semibold">{a.vehicleId?.vehicleCode}</td>
                <td className="px-4 py-3">{a.campaignId?.name}</td>
                <td className="px-4 py-3">{a.vehicleId?.city} ({a.vehicleId?.operatingArea})</td>
                <td className="px-4 py-3 font-semibold">{a.status}</td>
                <td className="px-4 py-3 text-xs text-[#718096]">{a.vehicleId?.lastLocation?.timestamp ? new Date(a.vehicleId.lastLocation.timestamp).toLocaleString() : 'Unavailable'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClientGps() {
  const [assignments, setAssignments] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [history, setHistory] = useState(null);

  useEffect(() => {
    api.get('/assignment/portal/vehicles').then((r) => setAssignments(r.data.data.assignments));
  }, []);

  const loadHistory = async (vId) => {
    setSelectedVehicle(vId);
    if (!vId) return;
    const { data } = await api.get(`/gps/history/${vId}`);
    setHistory(data.data);
  };

  const assignedVehicles = assignments.map((a) => a.vehicleId).filter(Boolean);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Permitted GPS Tracking</h2>
      <LeafletMapView vehicles={assignedVehicles} />
      <select value={selectedVehicle} onChange={(e) => loadHistory(e.target.value)} className="px-3 py-2 border border-[#E5EAF1] rounded-lg text-sm bg-white">
        <option value="">Select Assigned Vehicle...</option>
        {assignments.map((a) => (
          <option key={a._id} value={a.vehicleId?._id}>{a.vehicleId?.vehicleCode} — {a.campaignId?.name}</option>
        ))}
      </select>
      {history && (
        <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 space-y-3">
          <p className="text-sm"><strong>GPS Status:</strong> {history.gpsStatus}</p>
          <div className="divide-y text-xs">
            {history.logs.map((l) => (
              <div key={l._id} className="py-2 flex justify-between">
                <span>Lat: {l.latitude.toFixed(4)}, Lng: {l.longitude.toFixed(4)}</span>
                <span className="text-[#718096]">{new Date(l.timestamp).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ClientReports() {
  const [assignments, setAssignments] = useState([]);
  useEffect(() => {
    api.get('/assignment/portal/vehicles').then((r) => setAssignments(r.data.data.assignments));
  }, []);

  const exportCsv = () => {
    const rows = [['VehicleCode', 'Campaign', 'City', 'Status', 'StartDate', 'EndDate']];
    assignments.forEach((a) => rows.push([a.vehicleId?.vehicleCode, a.campaignId?.name, a.vehicleId?.city, a.status, a.startDate, a.endDate]));
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'evijay-ads-campaign-report.csv';
    link.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Campaign Reports</h2>
        <button onClick={exportCsv} className="px-4 py-2 bg-[#16B8A6] text-white rounded-lg text-sm font-semibold">Export CSV</button>
      </div>
      <p className="text-sm text-[#718096]">Total assigned vehicle records: {assignments.length}</p>
    </div>
  );
}

export function ClientInvoices() {
  const [invoices, setInvoices] = useState([]);
  useEffect(() => {
    api.get('/invoice/portal/my-invoices').then((r) => setInvoices(r.data.data.invoices));
  }, []);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Invoices (Read-Only)</h2>
      <div className="bg-white rounded-xl border border-[#E5EAF1] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-[#718096] border-b">
            <tr><th className="px-4 py-3">Invoice #</th><th className="px-4 py-3">Campaign</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Received</th><th className="px-4 py-3">Outstanding</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y">
            {invoices.map((i) => (
              <tr key={i._id}>
                <td className="px-4 py-3 font-mono text-xs">{i.invoiceNumber}</td>
                <td className="px-4 py-3">{i.campaignId?.name}</td>
                <td className="px-4 py-3 font-semibold">₹{i.totalAmount?.toLocaleString()}</td>
                <td className="px-4 py-3 text-[#16A36A]">₹{i.receivedAmount?.toLocaleString()}</td>
                <td className="px-4 py-3 text-[#E05252]">₹{i.outstandingBalance?.toLocaleString()}</td>
                <td className="px-4 py-3">{i.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClientPayments() {
  const [payments, setPayments] = useState([]);
  useEffect(() => {
    api.get('/payment/portal/my-payments').then((r) => setPayments(r.data.data.payments));
  }, []);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Payment History (Read-Only)</h2>
      <div className="bg-white rounded-xl border border-[#E5EAF1] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-[#718096] border-b">
            <tr><th className="px-4 py-3">Receipt #</th><th className="px-4 py-3">Invoice #</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Reference</th></tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p._id}>
                <td className="px-4 py-3 font-mono text-xs">{p.receiptNumber}</td>
                <td className="px-4 py-3 font-mono text-xs">{p.invoiceId?.invoiceNumber}</td>
                <td className="px-4 py-3 font-bold text-[#16A36A]">₹{p.amount?.toLocaleString()}</td>
                <td className="px-4 py-3">{p.paymentMethod}</td>
                <td className="px-4 py-3 font-mono text-xs">{p.transactionRef}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClientSupport() {
  const [tickets, setTickets] = useState([]);
  const [description, setDescription] = useState('');
  const load = () => api.get('/support').then((r) => setTickets(r.data.data.tickets));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/support', { category: 'Other', description });
    Swal.fire('Submitted', 'Support ticket created', 'success');
    setDescription('');
    load();
  };

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold">Support</h2>
      <form onSubmit={submit} className="bg-white rounded-xl border border-[#E5EAF1] p-4 space-y-3 max-w-lg">
        <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your issue..." className="w-full p-3 border border-[#E5EAF1] rounded-lg text-sm" rows={3} />
        <button type="submit" className="px-4 py-2 bg-[#16B8A6] text-white rounded-lg text-sm font-semibold">Submit Ticket</button>
      </form>
      <div className="bg-white rounded-xl border border-[#E5EAF1] divide-y">
        {tickets.map((t) => (
          <div key={t._id} className="p-4 flex justify-between text-sm">
            <div><span className="font-mono text-xs mr-2">{t.ticketCode}</span>{t.description}</div>
            <span className="font-semibold">{t.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

