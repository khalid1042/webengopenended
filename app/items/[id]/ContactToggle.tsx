"use client";

import { useState } from "react";

// The one small Client Component in this app (Lab 7 pattern).
// Contact details stay hidden until the visitor clicks the button,
// so emails/phone numbers are not shown to everyone by default.
export default function ContactToggle({ contact }: { contact: string }) {
  const [visible, setVisible] = useState(false);

  if (!visible) {
    return (
      <button
        type="button"
        className="button button-teal"
        onClick={() => setVisible(true)}
      >
        👁️ Show contact
      </button>
    );
  }

  return (
    <>
      <span className="contact-value">{contact}</span>
      <button
        type="button"
        className="button button-secondary"
        onClick={() => setVisible(false)}
      >
        Hide
      </button>
    </>
  );
}
