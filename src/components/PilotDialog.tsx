import { FormEvent, useEffect, useRef, useState } from 'react';

interface PilotDialogProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
}

interface FieldErrors {
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  organisationName?: string;
}

function savePilotRequest(form: HTMLFormElement): void {
  const data = new FormData(form);
  const readField = (name: string) => String(data.get(name) ?? '').trim();

  const record = {
    fullName: readField('fullName'),
    phoneNumber: readField('phoneNumber'),
    emailAddress: readField('emailAddress'),
    organisationName: readField('organisationName'),
    submissionDateTime: new Date().toISOString(),
  };

  const key = 'schemesure.pilotRequests.' + crypto.randomUUID();
  localStorage.setItem(key, JSON.stringify(record));
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PilotDialog({ isOpen, onClose, returnFocusTo }: PilotDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const organisationRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setErrors({});
    setStatusMessage(null);

    const focusTimer = window.setTimeout(() => {
      fullNameRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    };
  }, [isOpen, onClose, returnFocusTo]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const readField = (name: string) => String(data.get(name) ?? '').trim();

    const fullName = readField('fullName');
    const phoneNumber = readField('phoneNumber');
    const emailAddress = readField('emailAddress');
    const organisationName = readField('organisationName');

    const nextErrors: FieldErrors = {};

    if (!fullName) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitCount = (phoneNumber.match(/\d/g) ?? []).length;
    if (!phoneNumber || digitCount === 0) {
      nextErrors.phoneNumber = 'Please enter a phone number containing at least one digit.';
    }

    if (!emailAddress || !EMAIL_PATTERN.test(emailAddress)) {
      nextErrors.emailAddress = 'Please enter a valid email address.';
    }

    if (!organisationName) {
      nextErrors.organisationName = 'Please enter your organisation name.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(null);
      if (nextErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (nextErrors.phoneNumber) {
        phoneRef.current?.focus();
      } else if (nextErrors.emailAddress) {
        emailRef.current?.focus();
      } else if (nextErrors.organisationName) {
        organisationRef.current?.focus();
      }
      return;
    }

    try {
      savePilotRequest(form);
      form.reset();
      setErrors({});
      setStatusMessage({
        type: 'success',
        text: 'Pilot request sent.',
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Could not save your request. Please check your browser storage settings and try again.',
      });
    }
  };

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pilot-dialog-title"
      >
        <div className="dialog-header">
          <div>
            <p className="dialog-kicker">SchemeSure Pilot</p>
            <h2 id="pilot-dialog-title" className="dialog-title">
              Request a Pilot
            </h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Close Request a Pilot dialog"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="pilot-full-name" className="form-label">
              Full Name
            </label>
            <input
              ref={fullNameRef}
              id="pilot-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              className="form-input"
              aria-invalid={errors.fullName ? 'true' : undefined}
              aria-describedby={errors.fullName ? 'pilot-full-name-error' : undefined}
            />
            {errors.fullName && (
              <div id="pilot-full-name-error" className="field-error">
                {errors.fullName}
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-phone-number" className="form-label">
              Phone Number
            </label>
            <input
              ref={phoneRef}
              id="pilot-phone-number"
              name="phoneNumber"
              type="tel"
              autoComplete="tel"
              required
              className="form-input"
              aria-invalid={errors.phoneNumber ? 'true' : undefined}
              aria-describedby={errors.phoneNumber ? 'pilot-phone-number-error' : undefined}
            />
            {errors.phoneNumber && (
              <div id="pilot-phone-number-error" className="field-error">
                {errors.phoneNumber}
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-email-address" className="form-label">
              Email Address
            </label>
            <input
              ref={emailRef}
              id="pilot-email-address"
              name="emailAddress"
              type="email"
              autoComplete="email"
              required
              className="form-input"
              aria-invalid={errors.emailAddress ? 'true' : undefined}
              aria-describedby={errors.emailAddress ? 'pilot-email-address-error' : undefined}
            />
            {errors.emailAddress && (
              <div id="pilot-email-address-error" className="field-error">
                {errors.emailAddress}
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-organisation-name" className="form-label">
              Organisation Name
            </label>
            <input
              ref={organisationRef}
              id="pilot-organisation-name"
              name="organisationName"
              type="text"
              autoComplete="organization"
              required
              className="form-input"
              aria-invalid={errors.organisationName ? 'true' : undefined}
              aria-describedby={
                errors.organisationName ? 'pilot-organisation-name-error' : undefined
              }
            />
            {errors.organisationName && (
              <div id="pilot-organisation-name-error" className="field-error">
                {errors.organisationName}
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Send a pilot request
          </button>

          {statusMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`form-status ${
                statusMessage.type === 'success' ? 'form-status-success' : 'form-status-error'
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
