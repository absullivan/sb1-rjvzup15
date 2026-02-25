/*
  # Remove order_index column from files table

  1. Changes
    - Drop index on `order_index` column
    - Remove `order_index` column from `files` table
  
  2. Notes
    - This removes the custom ordering functionality
    - Files will now be ordered by created_at timestamp only
    - This is a destructive operation that removes custom ordering data
*/

-- Drop the index first
DROP INDEX IF EXISTS idx_files_order_index;

-- Remove the order_index column
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'files' AND column_name = 'order_index'
  ) THEN
    ALTER TABLE files DROP COLUMN order_index;
  END IF;
END $$;
