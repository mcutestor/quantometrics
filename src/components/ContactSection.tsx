import React, { useState } from 'react';
import { 
  Send, 
  Check, 
  Mail, 
  Globe, 
  Terminal, 
  Lock, 
  Server, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    topic: 'data-preparing',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'transmitting' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const executeFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      setErrorMessage('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('transmitting');
    setErrorMessage(null);
    setConsoleLogs([]);

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const runLogs = async () => {
      setConsoleLogs(prev => [...prev, '⚡ Connecting to api.cryptoquantmetrics.online:443...']);
      await sleep(400);
      setConsoleLogs(prev => [...prev, '🔑 Socket authorized. Session initialized.']);
      await sleep(500);
      setConsoleLogs(prev => [...prev, '📦 Serializing form data payload...']);
      await sleep(500);
      setConsoleLogs(prev => [...prev, `   👉 Content-Type: application/json`]);
      setConsoleLogs(prev => [...prev, `   👉 payload: { name: "${formData.firstName} ${formData.lastName}", topic: "${formData.topic}" }`]);
      await sleep(600);
      setConsoleLogs(prev => [...prev, '🚀 Transmitting telemetry packet via TLSv1.3 tunnel...']);
      await sleep(700);
      setConsoleLogs(prev => [...prev, '✅ Ingest confirmation received. HTTP/2 201 Created.']);
      setConsoleLogs(prev => [...prev, '💾 Form response logged. Task assigned to developer ticket queue.']);
      await sleep(300);
      setSubmitStatus('success');
      setIsSubmitting(false);
    };

    runLogs();
  };

  const handleResetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      topic: 'data-preparing',
      message: ''
    });
    setSubmitStatus('idle');
    setErrorMessage(null);
    setConsoleLogs([]);
  };

  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Information, Mock SSH, Support details */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0E0E11] text-[11px] font-mono text-zinc-500">
              <Mail className="w-3.5 h-3.5" />
              SOCIETY_COMMUNICATION_HUB
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white tracking-tighter">Contact Developer Support</h1>
            <p className="text-sm text-zinc-500 dark:text-slate-400 leading-relaxed max-w-md font-sans">
              Need assistance integrating the quantmetrics API, provisioning high-performance sequences, or negotiating bespoke enterprise backtests? Inquire directly.
            </p>
          </div>

          {/* Quick Details List */}
          <div className="space-y-4 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-sm bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-500">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-widest">primary domain</div>
                <a href="https://cryptoquantmetrics.online" className="hover:underline font-bold text-zinc-900 dark:text-white">
                  cryptoquantmetrics.online
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-sm bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-500">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-widest">general gateway email</div>
                <a href="mailto:gateway@cryptoquantmetrics.online" className="hover:underline font-bold text-zinc-900 dark:text-white">
                  gateway@cryptoquantmetrics.online
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-sm bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 text-zinc-500">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-widest">cluster connection portal</div>
                <span className="font-bold text-zinc-900 dark:text-white">
                  ssh gateway@cryptoquantmetrics.online -p 2202
                </span>
              </div>
            </div>
          </div>

          {/* SLA Response card */}
          <div className="rounded border border-zinc-200 dark:border-white/5 p-5 bg-zinc-50/50 dark:bg-[#0E0E11]/40 space-y-2 max-w-md">
            <h4 className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-blue-500" />
              Developer SLA & Security
            </h4>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              All form requests are processed inside sandboxed secure queues. Under standard SLA contracts, our support staff reviews and logs responses within <strong>6 hours</strong>.
            </p>
          </div>

        </div>

        {/* Right Column: Custom Interactive Form / Console Transmission */}
        <div className="rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] p-6 shadow-sm relative overflow-hidden">
          
          {errorMessage && (
            <div className="mb-4 rounded-sm bg-red-500/10 border border-red-500/20 p-3 flex items-center gap-2.5 text-xs text-red-500 font-mono">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {submitStatus === 'idle' && (
            <form id="contact-inquiry-form" onSubmit={executeFormSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">first name *</label>
                  <input
                    id="input-firstname"
                    type="text"
                    name="firstName"
                    required
                    placeholder="Wade"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full text-xs font-mono px-3.5 py-2.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">last name</label>
                  <input
                    id="input-lastname"
                    type="text"
                    name="lastName"
                    placeholder="Watts"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full text-xs font-mono px-3.5 py-2.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">business email *</label>
                <input
                  id="input-email"
                  type="email"
                  name="email"
                  required
                  placeholder="wade@gss.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full text-xs font-mono px-3.5 py-2.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">interest topic</label>
                <select
                  id="input-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  className="w-full text-xs font-mono px-3.5 py-2.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm text-zinc-800 dark:text-slate-350 focus:outline-none"
                >
                  <option value="data-preparing">Data Preparing Pipelines</option>
                  <option value="forecasting-models">Sequence Forecasting Models</option>
                  <option value="quantitative-finance">Quantitative Risk Metrics</option>
                  <option value="api-access">Bespeak Enterprise API Access</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">message description *</label>
                <textarea
                  id="input-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Describe your quantitative calculations or machine learning integration requirements..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full text-xs font-mono px-3.5 py-2.5 bg-zinc-50 dark:bg-[#0E0E11] border border-zinc-200 dark:border-white/10 rounded-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30 resize-none"
                />
              </div>

              <button
                id="form-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-sm bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                submit request packet
              </button>
            </form>
          )}

          {/* TRANSMITTING AND LOGS VIEW */}
          {submitStatus !== 'idle' && (
            <div className="space-y-6 min-h-[350px] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-zinc-200 dark:border-white/5">
                  <Terminal className="w-4 h-4 text-blue-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-zinc-700 dark:text-slate-300">
                    Transmitting payload secure-tunnel...
                  </span>
                </div>

                {/* Live Console Output */}
                <div className="bg-zinc-950 dark:bg-black p-4 rounded-sm h-56 overflow-y-auto font-mono text-[10px] text-zinc-300 space-y-1.5">
                  {consoleLogs.map((log, idx) => (
                    <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                      <span className="text-zinc-600 select-none">qm_tunnel &gt; </span>
                      <span className={log.startsWith('✅') || log.startsWith('   👉') ? 'text-blue-400' : 'text-zinc-300'}>
                        {log}
                      </span>
                    </div>
                  ))}
                  {submitStatus === 'transmitting' && (
                    <div className="w-2 h-4 bg-zinc-400 animate-pulse inline-block" />
                  )}
                </div>
              </div>

              {/* Success Result Message Card */}
              {submitStatus === 'success' && (
                <div className="space-y-4">
                  <div className="rounded-sm bg-blue-500/10 border border-blue-500/20 p-4 flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-xs font-mono font-bold text-blue-500">Payload Accepted Successfully!</h4>
                      <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                        Thank you, {formData.firstName}. We have verified your business parameters. A quant specialist will follow up at <strong>{formData.email}</strong> shortly.
                      </p>
                    </div>
                  </div>

                  <button
                    id="form-reset-btn"
                    onClick={handleResetForm}
                    className="w-full py-2 rounded-sm border border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/5 text-xs font-mono text-zinc-500 cursor-pointer"
                  >
                    Send another packet
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
