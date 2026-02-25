/*
  # Add UPDATE policy to files table

  1. Changes
    - Add UPDATE policy for admin to update files (needed for reordering)
  
  2. Security
    - Only admin can update files (for reordering and other modifications)
    - Admin is identified by email: absullivan@proton.me
  
  3. Notes
    - This policy was missing and preventing any updates to the files table
    - Required for drag-and-drop reordering functionality
*/

-- Add UPDATE policy for admin
CREATE POLICY "Only admin can update files"
  ON files FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email'::text) = 'absullivan@proton.me')
  WITH CHECK ((auth.jwt() ->> 'email'::text) = 'absullivan@proton.me');
