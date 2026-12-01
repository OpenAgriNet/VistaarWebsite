'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/Icon';
import { SliderArrows } from '@/components/ui/SliderArrows';
import type { CapabilitiesContent } from '@/types/content';
import * as S from './CapabilityTabs.styles';
import { DbimChevronRight } from '@/components/ui/Icon/dbim';

const tabId = (id: string) => `capability-tab-${id}`;
const panelId = (id: string) => `capability-panel-${id}`;

/**
 * ARIA tabs: a tab list (vertical on desktop, a scrolling row on mobile) and the panels.
 * All panels are rendered in one grid cell (only the selected one visible), so the box keeps
 * the height of the longest capability instead of resizing on every tab change.
 * Arrow keys / Home / End move between tabs (automatic activation); the ‹ › buttons in the
 * panel step to the previous / next capability, wrapping around.
 */
export function CapabilityTabs({ content }: { content: CapabilitiesContent }) {
  const t = useTranslations('slider');
  const { items } = content;
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState({ start: false, end: false });

  const updateFade = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const start = list.scrollLeft > 1;
    const end = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
    setFade((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    updateFade();
    const observer = new ResizeObserver(updateFade);
    observer.observe(list);
    return () => observer.disconnect();
  }, [updateFade]);

  const select = (index: number, moveFocus = false) => {
    const next = (index + items.length) % items.length;
    setSelected(next);
    const tab = tabRefs.current[next];
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (moveFocus) tab?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowDown: selected + 1,
      ArrowRight: selected + 1,
      ArrowUp: selected - 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: items.length - 1,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  if (items.length === 0) return null;

  return (
    <S.Card>
      <S.TabList
        ref={listRef}
        role="tablist"
        aria-label={content.title}
        fadeStart={fade.start}
        fadeEnd={fade.end}
        onKeyDown={onKeyDown}
        onScroll={updateFade}
      >
        {items.map((item, index) => {
          const isSelected = index === selected;
          return (
            <S.Tab
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={tabId(item.id)}
              aria-selected={isSelected}
              aria-controls={panelId(item.id)}
              tabIndex={isSelected ? 0 : -1}
              selected={isSelected}
              onClick={() => select(index)}
            >
              {item.label}
              <Icon icon={DbimChevronRight} size="xs" tone="inherit" />
            </S.Tab>
          );
        })}
      </S.TabList>

      <S.Panels>
        {items.map((item, index) => {
          const active = index === selected;
          return (
            <S.Content
              key={item.id}
              role="tabpanel"
              id={panelId(item.id)}
              aria-labelledby={tabId(item.id)}
              tabIndex={active ? 0 : -1}
              active={active}
              inert={!active}
            >
              <S.ContentHeader>
                <S.Intro>
                  <S.Title>{item.title}</S.Title>
                  {item.description && <S.Body>{item.description}</S.Body>}
                </S.Intro>
                <SliderArrows
                  previousLabel={t('previousCapability')}
                  nextLabel={t('nextCapability')}
                  onPrevious={() => select(selected - 1)}
                  onNext={() => select(selected + 1)}
                />
              </S.ContentHeader>

              {item.features && item.features.length > 0 && (
                <>
                  <S.Divider />
                  <S.ExploreHeading>{content.exploreHeading}</S.ExploreHeading>
                  <S.Features>
                    {item.features.map((feature) => (
                      <S.Feature key={feature.title}>
                        <S.FeatureTitle>{feature.title}</S.FeatureTitle>
                        <S.FeatureBody>{feature.description}</S.FeatureBody>
                      </S.Feature>
                    ))}
                  </S.Features>
                </>
              )}
            </S.Content>
          );
        })}
      </S.Panels>
    </S.Card>
  );
}
