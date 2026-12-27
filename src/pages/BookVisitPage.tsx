import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { SiteLink } from '../components/SiteLink';
import { ALL_CONDITIONS, SOUTH_DELHI_LOCALITIES } from '../data/conditionsIndex';

interface BookVisitPageProps {
  onNavigate: (path: string) => void;
  preselectedSlug?: string;
}

interface SavedRequest {
  id: string;
  patientName: string;
  phone: string;
  locality: string;
  conditionTitle: string;
  slot: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'southdelhi_physio_requests_v1';

export function BookVisitPage({ onNavigate, preselectedSlug }: BookVisitPageProps) {
  const initialTopic = preselectedSlug
    ? ALL_CONDITIONS.find((c) => c.slug === preselectedSlug)?.shortTitle || preselectedSlug
    : ALL_CONDITIONS[2].shortTitle;

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState(SOUTH_DELHI_LOCALITIES[0].name);
  const [conditionTitle, setConditionTitle] = useState(initialTopic);
  const selectedGuide = ALL_CONDITIONS.find(c => c.shortTitle === conditionTitle);
  const [slot, setSlot] = useState('Morning (8:00 AM – 11:30 AM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedRequest | null>(null);
  const [history, setHistory] = useState<SavedRequest[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setHistory(JSON.parse(raw) as SavedRequest[]);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (patientName.trim().length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const record: SavedRequest = {
      id: `${Date.now()}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      locality,
      conditionTitle,
      slot,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const next = [record, ...history].slice(0, 6);
    setHistory(next);
    setSubmitted(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    setPatientName('');
    setPhone('');
    setNotes('');
  };

  const removeRequest = (id: string) => {
    const next = history.filter((item) => item.id !== id);
    setHistory(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <main>
      <section className="border-b border-[#dde6e3] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#647a7c]">
            <SiteLink to="/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
              Home
            </SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#162a2c]">Prepare Home Visit</span>
          </nav>

          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] text-[#162a2c]">
            Prepare for a Home Physiotherapy Assessment in South Delhi
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4b6163]">
            Prepare a visit request for your preferred South Delhi timing window. This form saves details only on your device; it does not contact a coordinator or confirm an appointment.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#4b6163]">
            Review <SiteLink to="/conditions/" onNavigate={onNavigate} className="inline-condition-link">condition and recovery guides</SiteLink> or check <SiteLink to="/south-delhi-service-areas/" onNavigate={onNavigate} className="inline-condition-link">South Delhi service areas</SiteLink> before preparing details.
            {selectedGuide && <> For your selected topic: <SiteLink to={selectedGuide.canonicalPath} onNavigate={onNavigate} className="inline-condition-link">{selectedGuide.shortTitle} patient guide</SiteLink>.</>}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-lg border border-[#dde6e3] bg-white p-6 sm:p-8"
            >
              <h2 className="font-serif text-xl font-semibold text-[#162a2c]">Patient Visit Details</h2>

              {error && (
                <div role="alert" className="rounded-md border border-[#ead2ad] bg-[#fef7ec] px-4 py-3 text-sm text-[#92400e]">
                  {error}
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-md border border-[#b9dad5] bg-[#e2efed] p-4 text-sm text-[#0a504c]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Request saved on this device for {submitted.patientName}</p>
                    <p className="mt-1 text-xs text-[#162a2c]">
                      {submitted.conditionTitle} · {submitted.locality} · {submitted.slot}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="patient-name" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                    Patient Full Name
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g., Anita Sharma"
                    className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="patient-phone" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                    Mobile Number
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 98110 00000"
                    className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="locality" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                    South Delhi Locality
                  </label>
                  <select
                    id="locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                  >
                    {SOUTH_DELHI_LOCALITIES.map((loc) => (
                      <option key={loc.name} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="condition" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                    Condition / Concern
                  </label>
                  <select
                    id="condition"
                    value={conditionTitle}
                    onChange={(e) => setConditionTitle(e.target.value)}
                    className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                  >
                    {ALL_CONDITIONS.map((c) => (
                      <option key={c.slug} value={c.shortTitle}>
                        {c.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="slot" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                  Preferred Timing Window
                </label>
                <select
                  id="slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                >
                  <option>Morning (8:00 AM – 11:30 AM)</option>
                  <option>Midday (12:00 PM – 3:30 PM)</option>
                  <option>Evening (4:00 PM – 8:00 PM)</option>
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="mb-1.5 block text-xs font-semibold text-[#162a2c]">
                  Brief Symptom / Surgery Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share surgery date, MRI summary, mobility aid used, or preferred physiotherapist language..."
                  className="w-full rounded-md border border-[#c6d4d0] bg-white px-3 py-2.5 text-sm text-[#162a2c] focus:border-[#0f6b66] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-[#0f6b66] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a504c] sm:w-auto"
              >
                Save Request on This Device
              </button>
              <p className="text-xs text-[#647a7c]">
                This form stores details locally in your browser. No information is sent to the clinic and no booking is confirmed. Avoid entering sensitive medical details on a shared device.
              </p>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#dde6e3] bg-[#eef3f1] p-6">
              <h2 className="font-serif text-lg font-semibold text-[#162a2c]">
                What Is Included in Visit 1
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4b6163]">
                <li>45–60 minute private 1-on-1 clinical evaluation</li>
                <li>Review of MRI, X-ray, or surgeon discharge protocol</li>
                <li>Hands-on pain relief or gentle mobilization trial</li>
                <li>Home ergonomics, bed height, or fall-safety check</li>
                <li>Written week-1 home exercise routine &amp; session roadmap</li>
              </ul>
            </div>

            {history.length > 0 && (
              <div className="rounded-lg border border-[#dde6e3] bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-[#162a2c]">
                  Your Saved Requests
                </h2>
                <ul className="mt-3 divide-y divide-[#eef3f1]">
                  {history.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-[#162a2c]">
                          {item.patientName} · {item.conditionTitle}
                        </p>
                        <p className="text-xs text-[#647a7c]">
                          {item.locality} · {item.slot} · {item.createdAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove request for ${item.patientName}`}
                        onClick={() => removeRequest(item.id)}
                        className="rounded p-1 text-[#647a7c] hover:bg-[#eef3f1] hover:text-[#92400e]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
