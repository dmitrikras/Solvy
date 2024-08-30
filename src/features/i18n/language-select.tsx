'use client';

import { useEffect, useId, useRef, useState, useTransition, type KeyboardEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { IconChevronDown } from '@/shared/icons';
import { setUserLocale } from './actions';
import { LOCALES, LOCALE_FLAGS, LOCALE_LABELS, type Locale } from './config';

interface LanguageSelectProps {
  className?: string;
  placement?: 'down' | 'up';
}

export const LanguageSelect = ({ className = '', placement = 'down' }: LanguageSelectProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const CurrentFlag = LOCALE_FLAGS[locale];

  useEffect(() => {
    if (!isOpen) return;

    setActiveIndex(LOCALES.indexOf(locale));
    listRef.current?.focus();

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);

    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [isOpen, locale]);

  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const choose = (code: Locale) => {
    close();
    if (code === locale) return;
    startTransition(() => setUserLocale(code));
  };

  const handleListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const last = LOCALES.length - 1;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => (index === last ? 0 : index + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => (index === 0 ? last : index - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(LOCALES[activeIndex]);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={`relative inline-flex ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-busy={isPending}
        disabled={isPending}
        aria-controls={listId}
        aria-label={`${t('language')}: ${LOCALE_LABELS[locale]}`}
        onClick={() => setIsOpen((open) => !open)}
        className="btn btn-sm btn-secondary gap-1.5 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <CurrentFlag className="flag" />
        <IconChevronDown
          className={`size-3 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={t('language')}
          aria-activedescendant={`${listId}-${LOCALES[activeIndex]}`}
          onKeyDown={handleListKeyDown}
          className={`absolute end-0 z-30 min-w-40 rounded-xl border border-line bg-panel p-1 focus:outline-none ${
            placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          {LOCALES.map((code, index) => {
            const Flag = LOCALE_FLAGS[code];
            const isSelected = code === locale;

            return (
              <li
                key={code}
                id={`${listId}-${code}`}
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(code)}
                onPointerMove={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                  index === activeIndex ? 'bg-raised text-fg' : 'text-muted'
                } ${isSelected ? 'font-medium text-fg' : ''}`}
              >
                <Flag className="flag" />
                {LOCALE_LABELS[code]}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
