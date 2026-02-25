/*
  # Fix admin delete policy to use JWT instead of table query

  1. Changes
    - Drop existing "Only admin can delete files" policy
    - Create new policy that uses auth.jwt() to check email
    - This avoids permission denied errors when querying auth.users table

  2. Security
    - Maintains admin-only delete restriction
    - Uses JWT email claim instead of database query
*/

-- Drop the old policy
DROP POLICY IF EXISTS "Only admin can delete files" ON files;

-- Create new policy using JWT
CREATE POLICY "Only admin can delete files"
  ON files
  FOR DELETE
  TO authenticated
  USING (
    (auth.jwt()->>'email') = 'absullivan@proton.me'
  );
