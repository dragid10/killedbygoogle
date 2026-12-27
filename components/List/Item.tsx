import React, { memo } from 'react';
import dynamic from 'next/dynamic';
import {
  format,
  formatDistance,
  formatDistanceToNow,
  parseISO,
} from 'date-fns';

import { ProductWithSlug } from '@/types/Product';
import Badge from '@/components/Badge';

const DeathIdiom = dynamic(() => import('./LeadPhrase'));

const TOMBSTONE = {
  src: '/tombstone.svg',
  alt: 'Tombstone',
};
const GUILLOTINE = {
  src: '/guillotine.svg',
  alt: 'Guillotine',
};

const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

function Item(props: ProductWithSlug) {
  const dateOpen = props.dateOpen ? parseISO(props.dateOpen) : undefined;
  const dateClose = props.dateClose ? parseISO(props.dateClose) : undefined;
  const now = Date.now();
  const past = dateClose ? now > dateClose.getTime() : false;
  // Items killed in the last month would render "X hours ago" at build time
  // and a different "X hours ago" on the client, causing a visible flash.
  // Coarse-grain to "recently" so the SSR and client strings match.
  const recentlyKilled =
    dateClose && past && now - dateClose.getTime() < ONE_MONTH_MS;
  const duration =
    dateOpen && dateClose ? formatDistance(dateClose, dateOpen) : undefined;
  // The guillotine means "not dead yet". Items with no known date are already dead.
  const icon = dateClose && !past ? GUILLOTINE : TOMBSTONE;
  // People are born and die; only things are introduced and killed.
  const isPerson = props.type === 'person';
  const endVerb = isPerson ? 'Died' : 'Killed';
  const yearsLine = duration && !isPerson
    ? past
      ? ` It was ${duration} old.`
      : ` It will be ${duration} old.`
    : '';

  const dates = [
    { label: isPerson ? 'Born' : 'Introduced', value: props.dateOpen, date: dateOpen },
    { label: endVerb, value: props.dateClose, date: dateClose },
  ];

  let leadPhrase: React.ReactNode = null;
  if (dateClose) {
    leadPhrase = past ? (
      recentlyKilled
        ? `${endVerb} recently, `
        : props.dateClose?.length === 4
          ? `${endVerb} in ${props.dateClose}, `
          : `${endVerb} ${formatDistanceToNow(dateClose)} ago, `
    ) : (
      <DeathIdiom relativeDate={formatDistanceToNow(dateClose)} />
    );
  }

  return (
    <li className="box-border flex gap-5 px-4 [&_h2]:m-0 [&_h2]:font-light min-[701px]:px-0">
      <div className="shrink-0 basis-[110px] text-center min-[901px]:basis-[120px] min-[1301px]:basis-[135px]">
        <img className="mx-auto h-[50px] w-[50px]" src={icon.src} alt={icon.alt} />
        <div className="text-[0.75em]">
          {dates.map(({ label, value, date }) =>
            value && date ? (
              <div key={label} className="mb-1">
                <span className="block whitespace-nowrap text-[0.85em]">{label}</span>
                <time className="block whitespace-nowrap" dateTime={value} title={value}>
                  {format(date, value.length === 4 ? 'yyyy' : 'LLLL yyyy')}
                </time>
              </div>
            ) : null,
          )}
        </div>
        <Badge content={props.type} />
      </div>
      <div className="min-w-0 flex-1 pb-5">
        <h2 className="text-[1.15em]">
          <a href={props.link} target="_blank" rel="noopener noreferrer">
            {props.name}
          </a>
        </h2>
        <p className="mx-0 mt-2 mb-0 text-[0.9em] leading-[1.5]">
          {leadPhrase}
          {props.description}
          {yearsLine}
        </p>
      </div>
    </li>
  );
}

export default memo(Item);
