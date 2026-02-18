/*
  # AI Experiment Lab Schema

  ## Overview
  Complete database schema for the AI Experiment Lab platform, enabling users to create experiments,
  view predictions, analyze risks, and track history.

  ## New Tables

  ### 1. experiments
  Stores user-defined experiment scenarios with parameters
  - `id` (uuid, primary key) - Unique experiment identifier
  - `user_id` (uuid) - Reference to auth.users (future use)
  - `title` (text) - Experiment title
  - `description` (text) - Detailed experiment description
  - `category` (text) - Experiment category (physics, chemistry, biology, etc.)
  - `parameters` (jsonb) - Dynamic experiment parameters with values
  - `status` (text) - Experiment status (draft, running, completed)
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. predictions
  Stores AI-generated predictions and outcomes for experiments
  - `id` (uuid, primary key) - Unique prediction identifier
  - `experiment_id` (uuid, foreign key) - Reference to experiments table
  - `outcome` (text) - Predicted outcome description
  - `probability` (numeric) - Probability percentage (0-100)
  - `risk_level` (text) - Risk assessment (low, medium, high, critical)
  - `confidence` (numeric) - AI confidence score (0-100)
  - `factors` (jsonb) - Contributing factors analysis
  - `timeline` (text) - Expected timeline for outcome
  - `created_at` (timestamptz) - Prediction timestamp

  ### 3. comparisons
  Stores scenario comparisons for side-by-side analysis
  - `id` (uuid, primary key) - Unique comparison identifier
  - `user_id` (uuid) - Reference to auth.users (future use)
  - `name` (text) - Comparison name
  - `experiment_ids` (jsonb) - Array of experiment IDs being compared
  - `notes` (text) - User notes on comparison
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Public access policies for demo purposes (can be restricted later)
*/

-- Create experiments table
CREATE TABLE IF NOT EXISTS experiments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  title text NOT NULL,
  description text DEFAULT '',
  category text NOT NULL,
  parameters jsonb DEFAULT '{}'::jsonb,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid NOT NULL REFERENCES experiments(id) ON DELETE CASCADE,
  outcome text NOT NULL,
  probability numeric NOT NULL CHECK (probability >= 0 AND probability <= 100),
  risk_level text NOT NULL,
  confidence numeric NOT NULL CHECK (confidence >= 0 AND confidence <= 100),
  factors jsonb DEFAULT '[]'::jsonb,
  timeline text DEFAULT 'immediate',
  created_at timestamptz DEFAULT now()
);

-- Create comparisons table
CREATE TABLE IF NOT EXISTS comparisons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  name text NOT NULL,
  experiment_ids jsonb DEFAULT '[]'::jsonb,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_experiments_category ON experiments(category);
CREATE INDEX IF NOT EXISTS idx_experiments_status ON experiments(status);
CREATE INDEX IF NOT EXISTS idx_experiments_created_at ON experiments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_predictions_experiment_id ON predictions(experiment_id);
CREATE INDEX IF NOT EXISTS idx_predictions_risk_level ON predictions(risk_level);

-- Enable Row Level Security
ALTER TABLE experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comparisons ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo mode)
CREATE POLICY "Allow public read access to experiments"
  ON experiments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to experiments"
  ON experiments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update to experiments"
  ON experiments FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to experiments"
  ON experiments FOR DELETE
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to predictions"
  ON predictions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to predictions"
  ON predictions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public read access to comparisons"
  ON comparisons FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to comparisons"
  ON comparisons FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update to comparisons"
  ON comparisons FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to comparisons"
  ON comparisons FOR DELETE
  TO anon, authenticated
  USING (true);