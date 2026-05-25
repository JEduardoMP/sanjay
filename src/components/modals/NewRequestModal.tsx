import { FC } from 'react';
import { NewRequestForm } from '../../types';
import { ModalShell, Button } from '../ui/index';

interface NewRequestModalProps {
  onClose: () => void;
  form: NewRequestForm;
  onChange: (form: NewRequestForm) => void;
  onSubmit: () => void;
}

const ASSET_TYPE_OPTIONS: Array<{
  value: NewRequestForm['assetType'];
  label: string;
}> = [
  { value: 'any', label: 'Not sure yet' },
  { value: 'kpi', label: 'KPI' },
  { value: 'dataviz', label: 'Data viz' },
  { value: 'layout', label: 'Layout' },
  { value: 'storyboard', label: 'Storyboard' },
];

const NewRequestModal: FC<NewRequestModalProps> = ({
  onClose,
  form,
  onChange,
  onSubmit,
}) => {
  const isValid =
    form.email.includes('@') &&
    form.name.trim().length > 0 &&
    form.reason.trim().length > 10;

  return (
    <ModalShell title="Request a new asset" onClose={onClose} width="max-w-md">
      <p className="text-sm text-slate-500 mb-5">
        Can&rsquo;t find what you need? Tell us what to add and our team will
        review your request.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Your Email
          </label>
          <input
            type="email"
            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-slate-300"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => onChange({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Asset Type
          </label>
          <div className="flex gap-1.5 flex-wrap">
            {ASSET_TYPE_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => onChange({ ...form, assetType: opt.value })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  form.assetType === opt.value
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Asset Name / Topic
          </label>
          <input
            type="text"
            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-slate-300"
            placeholder="e.g. Quarterly Margin Trend"
            value={form.name}
            onChange={(e) => onChange({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            What would this help you do?
          </label>
          <textarea
            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-slate-300"
            rows={4}
            placeholder="Describe the business question this would answer or how you would use it…"
            value={form.reason}
            onChange={(e) => onChange({ ...form, reason: e.target.value })}
          />
          <p className="text-xs text-slate-400 mt-1">Minimum 10 characters</p>
        </div>
      </div>

      <div className="flex gap-2 mt-6">
        <Button
          variant="primary"
          onClick={onSubmit}
          disabled={!isValid}
          className="flex-1 justify-center"
        >
          Submit Request
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </div>

      <p className="text-xs text-slate-400 text-center mt-3">
        Requests are typically reviewed within 1–2 business days.
      </p>
    </ModalShell>
  );
};

export default NewRequestModal;
