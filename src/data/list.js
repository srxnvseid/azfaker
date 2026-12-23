// Splits "a | b" text, with line breaks, into a list of values.
export const list = (text) => text.trim().split(/\s*[|\n]\s*/)

// Splits a table: one row per line, cells separated by "|".
export const rows = (text) => text.trim().split('\n').map((line) => line.trim().split(/\s*\|\s*/))
