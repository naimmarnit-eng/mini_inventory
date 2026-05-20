import {
  mysqlTable,
  int,
  varchar,
  text,
  decimal,
  timestamp,
} from "drizzle-orm/mysql-core";

// ======================
// USERS
// ======================

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),

  name: varchar("name", {
    length: 100,
  }).notNull(),

  email: varchar("email", {
    length: 255,
  }).notNull().unique(),

  role: varchar("role", {
    length: 50,
  }).default("user"),

  createdAt: timestamp("created_at")
    .defaultNow(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .onUpdateNow(),
});
// ======================
// CATEGORIES
// ======================

export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),

  name: varchar("name", {
    length: 100,
  }).notNull(),

  createdAt: timestamp("created_at")
    .defaultNow(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .onUpdateNow(),
});

// ======================
// PRODUCTS
// ======================

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),

  name: varchar("name", {
    length: 255,
  }).notNull(),

  description: text("description"),

  price: decimal("price", {
    precision: 10,
    scale: 2,
  }).notNull(),

  stock: int("stock")
    .notNull()
    .default(0),

  categoryId: int("category_id")
    .notNull()
    .references(() => categories.id),

  userId: int("user_id")
    .notNull()
    .references(() => users.id),

  createdAt: timestamp("created_at")
    .defaultNow(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .onUpdateNow(),
});