/* oxlint-disable next/no-img-element -- The screenshot gallery uses directly linked original image files. */

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
}

export function ScreenshotGallery({ screenshots, idPrefix = 'screenshot' }: { screenshots: ProjectScreenshot[]; idPrefix?: string }) {
  return (
    <>
      <ul className="case-screenshots">
        {screenshots.map((screenshot, index) => (
          <li key={screenshot.src}>
            <button type="button" {...{ command: 'show-modal', commandfor: `${idPrefix}-${index}` }} aria-haspopup="dialog" aria-label={`Enlarge screenshot: ${screenshot.label}`}>
              <img src={screenshot.src} alt="" loading="lazy" decoding="async" />
              <span>{screenshot.label}<span aria-hidden="true">↗</span></span>
            </button>
            <a className="case-text-link case-screenshot-original" href={screenshot.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${screenshot.label}`}>Open full-size image <span aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ul>
      {screenshots.map((screenshot, index) => (
        <dialog key={screenshot.src} id={`${idPrefix}-${index}`} className="case-lightbox" aria-labelledby={`${idPrefix}-title-${index}`}>
          <div className="case-lightbox-body">
            <div className="case-lightbox-toolbar">
              <h3 id={`${idPrefix}-title-${index}`}>{screenshot.label}</h3>
              <form method="dialog"><button className="button secondary" type="submit">Close</button></form>
            </div>
            <img className="case-lightbox-image" src={screenshot.src} alt={screenshot.alt} loading="lazy" />
            <a className="case-text-link" href={screenshot.src} target="_blank" rel="noreferrer">Open full-size image <span aria-hidden="true">↗</span></a>
          </div>
        </dialog>
      ))}
    </>
  );
}
