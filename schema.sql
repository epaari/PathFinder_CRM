-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Parents Table
create table parents (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text,
  email text,
  stage text check (stage in ('Call Parent', 'Send Report', 'Close Sales', 'Sustain')) not null default 'Call Parent',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tasks Table
create table tasks (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  due_date date,
  is_completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Notes Table
create table notes (
  id uuid primary key default uuid_generate_v4(),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
