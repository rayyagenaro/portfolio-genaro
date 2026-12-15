'use client';

/* oxlint-disable next/no-img-element -- Vinext's next/image runtime currently breaks client hydration. */
import { useRef, useState } from 'react';

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
}

export function ScreenshotGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
  const [active, setActive] = useState<ProjectScreenshot | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function openScreenshot(screenshot: ProjectScreenshot, button: HTMLButtonElement) {
    if (!dialog.current) return;

    trigger.current = button;
    setActive(screenshot);
    dialog.current.showModal();
  }

  return (
    <>
      <ul className="case-screenshots">
        {screenshots.map((screenshot) => (
          <li key={screenshot.src}>
            <button type="button" aria-haspopup="dialog" aria-label={`Enlarge screenshot: ${screenshot.label}`} onClick={(event) => openScreenshot(screenshot, event.currentTarget)}>
              <img src={screenshot.src} alt="" loading="lazy" decoding="async" />
              <span>{screenshot.label}<span aria-hidden="true">↗</span></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="case-lightbox"
        aria-labelledby="case-lightbox-title"
        onClose={() => {
          setActive(null);
          trigger.current?.focus();
        }}
      >
        <div className="case-lightbox-body">
          <div className="case-lightbox-toolbar">
            <h3 id="case-lightbox-title">{active?.label ?? 'Project screenshot'}</h3>
            <button className="button secondary" type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          {active && (
            <>
              <img className="case-lightbox-image" src={active.src} alt={active.alt} />
              <a className="case-text-link" href={active.src} target="_blank" rel="noreferrer">Open full-size image <span aria-hidden="true">↗</span></a>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
