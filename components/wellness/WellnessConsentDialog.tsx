'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import GlassCard from '@/components/shared/GlassCard';

interface WellnessConsentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConsent: (consent: boolean) => void;
}

export default function WellnessConsentDialog({
  isOpen,
  onClose,
  onConsent,
}: WellnessConsentDialogProps) {
  const [hasConsented, setHasConsented] = useState(false);
  const t = useTranslations('common');

  if (!isOpen) return null;

  const handleConsent = () => {
    onConsent(hasConsented);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <GlassCard className="w-full max-w-md p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Data Usage Consent
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your privacy is our priority
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 mb-6">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-foreground">
                <p className="font-medium mb-2">
                  How we use your wellness data
                </p>
                <p className="text-muted-foreground">
                  Your mood entries, journal notes, and wellness activity help us provide
                  better therapy support. This data is completely private and only visible
                  to you and Miss Pooja.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground text-sm">We will:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <CheckCircle className="text-primary flex-shrink-0" size={16} />
                Analyze your mood trends to identify patterns
              </li>
              <li className="flex gap-2">
                <CheckCircle className="text-primary flex-shrink-0" size={16} />
                Extract themes from your journal entries
              </li>
              <li className="flex gap-2">
                <CheckCircle className="text-primary flex-shrink-0" size={16} />
                Generate wellness summaries for therapy sessions
              </li>
              <li className="flex gap-2">
                <CheckCircle className="text-primary flex-shrink-0" size={16} />
                Suggest discussion topics based on your entries
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground text-sm">We will NOT:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Share your data with third parties</li>
              <li>Use your data for any purpose other than therapy support</li>
              <li>Share full conversation histories without your permission</li>
              <li>Make automated decisions about your mental health</li>
            </ul>
          </div>
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-3 mb-6 cursor-pointer">
          <input
            type="checkbox"
            checked={hasConsented}
            onChange={(e) => setHasConsented(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-border bg-input cursor-pointer"
          />
          <span className="text-sm text-foreground">
            I consent to my wellness data being used to improve my therapy experience
          </span>
        </label>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary/50 transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            onClick={handleConsent}
            disabled={!hasConsented}
            className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
          >
            {t('confirm')}
          </button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          You can change this setting anytime in your privacy settings
        </p>
      </GlassCard>
    </div>
  );
}
