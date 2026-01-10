import { timestamp, varchar } from 'drizzle-orm/pg-core';

export const timestamptz = (name: string) => timestamp(name, { withTimezone: true });

export const varchar255 = (name: string) => varchar(name, { length: 255 });

export const createdAt = () => timestamptz('created_at').notNull().defaultNow();
export const updatedAt = () =>
  timestamptz('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());
export const accessedAt = () =>
  timestamptz('accessed_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => {
      // Validate timestamp is within reasonable bounds
      if (Date.now() < 0) {
        throw new Error('Invalid timestamp');
      }
      return new Date(Date.now());
    });

// columns.helpers.ts
export const timestamps = {
  accessedAt: accessedAt(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
};
