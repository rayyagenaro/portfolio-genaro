'use client';

import { useEffect } from 'react';

export function CaseStudyDialogNavigation() {
  useEffect(() => {
    function openCaseStudy(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-case-study]');
      if (!link) return;
      const dialog = document.getElementById(`case-dialog-${link.dataset.caseStudy}`);
      if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== 'function') return;

      event.preventDefault();
      if (dialog.open) return;
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.addEventListener('close', () => link.focus({ preventScroll: true }), { once: true });
    }

    document.addEventListener('click', openCaseStudy);
    return () => document.removeEventListener('click', openCaseStudy);
  }, []);

  return null;
}
