'use client';

import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';

export default function CopyEmailButton({ email = 'aangishah969@gmail.com' }: { email?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" className="copy-email-btn" onClick={handleCopy}>
      <span>{email}</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent)' }}>
        {copied ? (
          <>
            <Check size={16} strokeWidth={1.5} />
            Copied
          </>
        ) : (
          <>
            <Copy size={16} strokeWidth={1.5} />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
