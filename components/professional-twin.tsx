"use client";

import { useState } from "react";
import { twinAssistantLinks, twinPrompt } from "@/lib/twin-links";

export function ProfessionalTwin() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyText(value: string, success: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(success);
    } catch {
      setCopyStatus("Copy failed. Open the source profile below and copy it manually.");
    }
  }

  async function copyPromptAndProfile() {
    try {
      const response = await fetch("/twin.md");
      if (!response.ok) throw new Error("Profile unavailable");
      const profile = await response.text();
      await copyText(`${twinPrompt}\n\n--- BEGIN SOURCE PROFILE ---\n\n${profile}\n--- END SOURCE PROFILE ---`, "Prompt and profile copied. Open an assistant, paste, and send.");
    } catch {
      setCopyStatus("The full profile could not be copied. Open the source profile below and copy it manually.");
    }
  }

  return (
    <section className="page-section twin-section" id="professional-twin" aria-labelledby="twin-heading">
      <p className="eyebrow">Professional profile · Beta</p>
      <h2 id="twin-heading">How does my experience fit your role?</h2>
      <p className="lede">Bring a job description to your AI assistant. Ask which requirements my work supports, where the gaps are and what to explore in an interview.</p>
      <p>Copy the prompt and profile, then paste them into an assistant. The prompt-only option requires web access.</p>
      <div className="twin-copy-actions" aria-label="Copy options">
        <button className="button button-primary" type="button" onClick={copyPromptAndProfile}>Copy prompt + profile</button>
        <button className="button button-secondary" type="button" onClick={() => copyText(twinPrompt, "Prompt copied. Web access is required for the assistant to read the profile.")}>Copy prompt only</button>
      </div>
      <div className="button-row" aria-label="Open an AI assistant">
        {twinAssistantLinks.map(({ label, href }) => (
          <a className="button button-secondary" key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <span className="outbound" aria-hidden="true">→</span></a>
        ))}
      </div>
      <p className="twin-copy-status" role="status" aria-live="polite">{copyStatus}</p>
      <p className="twin-note">The assistant is an AI representation of my professional profile, not me.</p>
      <details className="twin-prompt">
        <summary>Read the prompt and source profile</summary>
        <p>{twinPrompt}</p>
        <a className="text-link" href="/twin.md">Read the source profile →</a>
      </details>
    </section>
  );
}
