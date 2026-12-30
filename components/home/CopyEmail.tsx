'use client';

import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState('Copiar correo');

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel('Correo copiado');
    } catch {
      setLabel('Selecciónalo y cópialo');
    }
    setTimeout(() => setLabel('Copiar correo'), 2200);
  }

  return (
    <button className="btn" type="button" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
