'use client';

import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useAudio } from '../hooks/useAudio';

interface TutorialOverlayProps {
  isActive: boolean;
  step: number;
  onNext: () => void;
  onSkip: () => void;
}

export function TutorialOverlay({
  isActive,
  step,
  onNext,
  onSkip,
}: TutorialOverlayProps) {
  const { t } = useLocalization();
  const { playClick } = useAudio();

  if (!isActive) return null;

  let text = '';
  let showNextButton = true;

  if (step === 1) {
    text = t('tut_step_1');
    showNextButton = true;
  } else if (step === 2) {
    text = t('tut_step_2');
    showNextButton = false; // requires clicking '+'
  } else if (step === 3) {
    text = t('tut_step_3');
    showNextButton = false; // requires clicking the node
  } else if (step === 4) {
    text = t('tut_step_4');
    showNextButton = true;
  }

  return (
    <div id="tutorial-overlay" className="tutorial-mask active">
      <div className="tutorial-dialog glass-panel">
        <p id="tutorial-text" dangerouslySetInnerHTML={{ __html: text }} />
        <div className="tutorial-actions">
          <button 
            id="tutorial-skip" 
            className="btn btn-secondary btn-sm"
            onClick={() => { playClick(); onSkip(); }}
          >
            {t('skip')}
          </button>
          {showNextButton && (
            <button 
              id="tutorial-next" 
              className="btn btn-primary btn-sm"
              onClick={() => { playClick(); onNext(); }}
            >
              {t('next_step')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
