/*
  # Create files table and security policies

  1. New Tables
    - `files`
      - `id` (uuid, primary key)
      - `created_at` (timestamp with timezone)
      - `user_id` (uuid, references auth.users)
      - `name` (text)
      - `type` (text)
      - `url` (text)
      - `caption` (text)

  2. Security
    - Enable RLS on `files` table
    - Add policies for:
      - Users can read all files
      - Users can insert their own files
      - Only admin can delete files
*/

CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users NOT NULL,
  name text NOT NULL,
  type text NOT NULL,
  url text NOT NULL,
  caption text
);

ALTER TABLE files ENABLE ROW LEVEL SECURITY;

-- Allow all authenticated users to read files
CREATE POLICY "Users can read all files"
  ON files
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow users to insert their own files
CREATE POLICY "Users can insert their own files"
  ON files
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow only admin to delete files
CREATE POLICY "Only admin can delete files"
  ON files
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.email = 'admin@calligram.com'
    )
  );