import React, { memo } from 'react';
import dynamic from 'next/dynamic';
import { format, parseISO } from 'date-fns';

import { ProductWithHtml } from '@/types/Product';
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

function Item(props: ProductWithHtml) {
  const dateOpen = props.dateOpen ? parseISO(props.dateOpen) : undefined;
  const dateClose = props.dateClose ? parseISO(props.dateClose) : undefined;
  const now = Date.now();
  const past = dateClose ? now > dateClose.getTime() : false;
  // Shown when there is no picture. The guillotine means "not dead yet"; items
  // with no known date are already dead.
  const icon = dateClose && !past ? GUILLOTINE : TOMBSTONE;
  // People are born and die; only things are introduced and killed.
  const isPerson = props.type === 'person';
  const endVerb = isPerson ? 'Died' : 'Killed';

  const dates = [
    { label: isPerson ? 'Born' : 'Introduced', value: props.dateOpen, date: dateOpen },
    { label: endVerb, value: props.dateClose, date: dateClose },
  ];

  // Dates are written out, never "2 years ago": the page is built once and read
  // much later. Past dates are already shown beside the text.
  const leadPhrase =
    dateClose && !past ? <DeathIdiom date={format(dateClose, 'LLLL yyyy')} /> : null;

  return (
    <li className="box-border flex gap-5 px-4 [&_h2]:m-0 [&_h2]:font-light min-[701px]:px-0">
      <div className="shrink-0 basis-[110px] text-center min-[901px]:basis-[120px] min-[1301px]:basis-[135px]">
        {props.image ? (
          // The name is right beside it, so screen readers can skip the picture.
          <img
            className="mx-auto mb-2 h-[96px] w-[96px] object-contain"
            src={props.image}
            alt=""
            loading="lazy"
          />
        ) : (
          <img className="mx-auto h-[50px] w-[50px]" src={icon.src} alt={icon.alt} />
        )}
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
        <div className="mt-2 text-[0.9em] leading-[1.5] [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-2">
          {leadPhrase}
          {/* Our own item files, rendered from Markdown when the site is built. */}
          <div dangerouslySetInnerHTML={{ __html: props.html }} />
        </div>
      </div>
    </li>
  );
}

export default memo(Item);
