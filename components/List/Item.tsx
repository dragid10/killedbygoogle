import React, { memo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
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
  src: 'https://static.killedbygoogle.com/com/tombstone.svg',
  alt: 'Tombstone',
};
const GUILLOTINE = {
  src: 'https://static.killedbygoogle.com/com/guillotine.svg',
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
  const icon = dateClose && past ? TOMBSTONE : GUILLOTINE;
  const yearsLine = duration
    ? past
      ? ` It was ${duration} old.`
      : ` It will be ${duration} old.`
    : '';

  let ageRange: React.ReactNode;
  if (past && dateOpen && dateClose) {
    ageRange = (
      <div className="text-[0.75em]">
        <div>
          <span className="block whitespace-nowrap text-[0.85em]">Date discovered</span>
          <time className="block whitespace-nowrap" dateTime={props.dateOpen} title={props.dateOpen}>
            {format(dateOpen, 'LLLL yyyy')}
          </time>
        </div>
        <span className="my-1 block leading-none">-</span>
        <div>
          <span className="block whitespace-nowrap text-[0.85em]">Date killed</span>
          <time className="block whitespace-nowrap" dateTime={props.dateClose} title={props.dateClose}>
            {format(dateClose, 'LLLL yyyy')}
          </time>
        </div>
      </div>
    );
  } else if (dateClose) {
    ageRange = (
      <div className="text-[0.75em]">
        <span className="block text-[0.85em]">Date killed</span>
        <time dateTime={props.dateClose} title={`${props.dateClose}`}>
          {format(dateClose, 'LLLL yyyy')}
        </time>
      </div>
    );
  }

  let leadPhrase: React.ReactNode = null;
  if (dateClose) {
    leadPhrase = past ? (
      recentlyKilled
        ? 'Killed recently, '
        : `Killed ${formatDistanceToNow(dateClose)} ago, `
    ) : (
      <DeathIdiom relativeDate={formatDistanceToNow(dateClose)} />
    );
  }

  return (
    <li className="box-border flex gap-5 px-4 [&_h2]:m-0 [&_h2]:font-light min-[701px]:px-0">
      <div className="shrink-0 basis-[110px] text-center min-[901px]:basis-[120px] min-[1301px]:basis-[135px]">
        <img className="mx-auto h-[50px] w-[50px]" src={icon.src} alt={icon.alt} />
        {ageRange}
        <Badge content={props.type} />
      </div>
      <div className="min-w-0 flex-1 pb-5">
        <h2 className="text-[1.15em]">
          <Link href={`/products/${props.slug}`}>
            {props.name}
          </Link>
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
