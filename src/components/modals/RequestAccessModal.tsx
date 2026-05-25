import { FC } from 'react';
import { Asset } from '../../types';
import { ModalShell, Button } from '../ui/index';

interface RequestAccessModalProps {
  asset: Asset;
  onClose: () => void;
  onBack: (asset: Asset) => void;
  form: { reason: string; email: string };
  onChange: (form: { reason: string; email: string }) => void;
  onSubmit: () => void;
}

const RequestAccessModal: FC<RequestAccessModalProps> = ({
  asset,
  onClose,
  onBack,
  form,
  onChange,
  onSubmit,
}) => {
  const isValid = form.reason.trim().length > 10 && form.email.includes('@');

  return (
    <ModalShell
      title="Request Access"
      onClose={onClose}
      onBack={() => onBack(asset)}
      width="max-w-md"
    >
      {/* Asset info */}
      <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3 mb-6">
        <span className="text-2xl">🔒</span>
        <div>
          <p className="text-sm font-semibold text-slate-800">{asset.name}</p>
          <p className="text-xs text-slate-400">{asset.shortDescription}</p>
        </div>
      </div>

      {/* Form */}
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
            Reason for Access
          </label>
          <textarea
            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-slate-300"
            rows={4}
            placeholder="Describe why you need access to this asset and how you plan to use it…"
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
        <Button variant="secondary" onClick={() => onBack(asset)}>
          Cancel
        </Button>
      </div>

      <p className="text-xs text-slate-400 text-center mt-3">
        Requests are typically reviewed within 1–2 business days.
      </p>
    </ModalShell>
  );
};

export default RequestAccessModal;
