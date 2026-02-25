/*
  # Fix Admin Email in Delete Policy

  1. Changes
    - Update admin delete policy to use correct admin email: absullivan@proton.me
    - This will allow the actual admin user to delete files

  2. Security
    - Only the admin (absullivan@proton.me) can delete files
    - Users can still insert their own files
    - All authenticated users can read files
*/

-- Drop existing delete policy
DROP POLICY IF EXISTS "Only admin can delete files" ON files;

-- Recreate delete policy with correct admin email
CREATE POLICY "Only admin can delete files"
  ON files FOR DELETE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'absullivan@proton.me');