import { useTranslations } from 'next-intl';
import posthog from 'posthog-js';

interface ClaimButtonProps {
  disabled: boolean;
  loading: boolean;
  amount: string;
  onClick: () => void;
}

export const ClaimBtn = ({ disabled, loading, amount, onClick }: ClaimButtonProps) => {
  const t = useTranslations();
  const [claimStart, claimEnd] = (t.raw('claim') as string).split('{amount}');

  return (
    <button
      type="button"
      disabled={disabled}
      aria-busy={loading}
      onClick={() => {
        posthog.capture('claim_sol_clicked', { amount: Number(amount) });
        onClick();
      }}
      className="btn btn-lg btn-primary"
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="spinner-muted" aria-hidden="true" />
          {t('claimPending')}
        </span>
      ) : (
        <>
          {claimStart}
          <span className="font-mono">~{amount}</span>
          {claimEnd}
        </>
      )}
    </button>
  );
};
