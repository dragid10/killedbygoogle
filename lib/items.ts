import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { isValid, parseISO } from 'date-fns';
import { parse } from 'yaml';

import { ProductWithSlug } from '../types/Product';

const ITEMS_DIR = join(process.cwd(), 'items');
const PICTURES_DIR = join(process.cwd(), 'public', 'items');
const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/;
const DATE = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;
const FIELDS = ['name', 'link', 'introduced', 'killed', 'born', 'died', 'type', 'image'];

/** Reads one item file. Throws a message a person can act on when something is off. */
export function parseItem(fileName: string, source: string): ProductWithSlug {
    const fail = (problem: string): never => {
        throw new Error(`items/${fileName}: ${problem}`);
    };

    const match = source.replace(/^\uFEFF/, '').match(FRONT_MATTER);
    if (!match) return fail('needs a block between two --- lines at the top');

    let fields: unknown;
    try {
        // "failsafe" keeps every value as text, so 2010 and 2025-05-30 stay as written.
        fields = parse(match[1], { schema: 'failsafe' });
    } catch (error) {
        return fail(`the block at the top can't be read: ${(error as Error).message}`);
    }
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
        return fail('the block at the top should be lines like "name: Yogos"');
    }

    const values: Record<string, string> = {};
    for (const [key, value] of Object.entries(fields)) {
        if (!FIELDS.includes(key)) fail(`"${key}" isn't a known field. Use ${FIELDS.join(', ')}`);
        if (typeof value !== 'string') fail(`"${key}" should be a single line of text`);
        if (value.trim()) values[key] = value.trim();
    }

    const { name, link, type = '', image } = values;
    if (!name) fail('"name" is missing');
    if (!link) fail('"link" is missing');
    if (!URL.canParse(link) || !/^https?:/.test(link)) fail('"link" should start with https://');

    const dateOpen = values.introduced ?? values.born;
    const dateClose = values.killed ?? values.died;
    for (const date of [dateOpen, dateClose]) {
        if (date && !(DATE.test(date) && isValid(parseISO(date)))) {
            fail(`"${date}" isn't a date. Use 2024, 2024-04 or 2024-04-30`);
        }
    }
    if (dateOpen && dateClose && parseISO(dateClose) <= parseISO(dateOpen)) {
        fail(`the end date (${dateClose}) should be after the start date (${dateOpen})`);
    }

    if (image && !existsSync(join(PICTURES_DIR, image))) {
        fail(`there is no picture at public/items/${image}`);
    }

    const description = match[2].trim();
    if (!description) fail('the description under the second --- is missing');

    return {
        name,
        slug: fileName.replace(/\.md$/, ''),
        description,
        link,
        type,
        ...(dateOpen ? { dateOpen } : {}),
        ...(dateClose ? { dateClose } : {}),
        ...(image ? { image: `/items/${encodeURIComponent(image)}` } : {}),
    };
}

export function readItems(): ProductWithSlug[] {
    return readdirSync(ITEMS_DIR)
        .filter((fileName) => fileName.endsWith('.md'))
        .sort()
        .map((fileName) => parseItem(fileName, readFileSync(join(ITEMS_DIR, fileName), 'utf8')));
}
