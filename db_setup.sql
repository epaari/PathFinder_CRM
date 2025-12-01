-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Parents Table
create table if not exists parents (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text,
  email text,
  stage text check (stage in ('Call Parent', 'Send Report', 'Close Sales', 'Sustain')) not null default 'Call Parent',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tasks Table
create table if not exists tasks (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  due_date date,
  is_completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Notes Table
create table if not exists notes (
  id uuid primary key default uuid_generate_v4(),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Sample Data for Parents
INSERT INTO parents (name, phone, email, stage) VALUES
('John Doe', '555-0101', 'john@example.com', 'Call Parent'),
('Jane Smith', '555-0102', 'jane@example.com', 'Send Report'),
('Alice Johnson', '555-0103', 'alice@example.com', 'Close Sales'),
('Bob Brown', '555-0104', 'bob@example.com', 'Sustain');

-- Sample Data for Tasks
INSERT INTO tasks (title, description, due_date, is_completed) VALUES
('Call John Doe', 'Discuss the initial report', CURRENT_DATE + 1, false),
('Send Invoice to Alice', 'Finalize the sales contract', CURRENT_DATE - 2, false), -- Overdue
('Update CRM', 'Weekly maintenance', CURRENT_DATE, true);

-- Sample Data for Notes
INSERT INTO notes (content) VALUES
('Meeting with team scheduled for next Monday.'),
('Remember to follow up with Jane about the report feedback.');
