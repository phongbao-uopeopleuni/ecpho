import { useLayoutEffect, useRef } from 'react';
import { business } from '../../data/business';
import './AnnouncementBar.css';

export const AnnouncementBar = () => {
  const barRef = useRef<HTMLElement>(null);
  const { enabled, message } = business.announcement;
  const isVisible = enabled && message.trim().length > 0;

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!isVisible || !bar) return;

    const root = document.documentElement;
    const previousHeight = root.style.getPropertyValue('--announcement-height');
    const previousPriority = root.style.getPropertyPriority('--announcement-height');
    const measure = () => {
      root.style.setProperty('--announcement-height', `${bar.getBoundingClientRect().height}px`);
    };
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(bar);

    return () => {
      observer.disconnect();
      if (previousHeight) root.style.setProperty('--announcement-height', previousHeight, previousPriority);
      else root.style.removeProperty('--announcement-height');
    };
  }, [isVisible, message]);

  if (!isVisible) return null;

  return (
    <aside ref={barRef} className="announcement-bar" aria-label="Restaurant updates">
      <span className="announcement-label" aria-hidden="true">Updates</span>
      <p className="sr-only">{message}</p>
      <div className="announcement-window" aria-hidden="true">
        <div className="announcement-track">
          <span className="announcement-message">{message}</span>
          <span className="announcement-message">{message}</span>
        </div>
      </div>
    </aside>
  );
};
