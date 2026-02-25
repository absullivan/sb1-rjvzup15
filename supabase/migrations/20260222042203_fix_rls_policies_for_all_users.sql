/*
  # Fix RLS Policies for All Users

  1. Changes
    - Update admin delete policy to check against correct admin email
    - Ensure all authenticated users can properly insert files
    - Maintain read access for all authenticated users

  2. Security
    - Only admin can delete files
    - Users can only insert files with their own user_id
    - All authenticated users can read files
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Only admin can delete files" ON files;
DROP POLICY IF EXISTS "Users can insert their own files" ON files;
DROP POLICY IF EXISTS "Users can read all files" ON files;

-- Recreate policies with correct admin email
CREATE POLICY "Users can read all files"
  ON files FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own files"
  ON files FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Only admin can delete files"
  ON files FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email'::text) = 'admin@calligram.com');
