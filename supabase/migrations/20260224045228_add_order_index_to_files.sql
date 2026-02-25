/*
  # Add order_index column for drag-and-drop reordering

  1. Changes
    - Add `order_index` column to `files` table (integer, default 0)
    - Add index on `order_index` for efficient ordering queries
  
  2. Notes
    - The order_index will be used to maintain custom sort order for files
    - Lower numbers appear first in the gallery
    - Default value of 0 allows existing records to be ordered by created_at initially
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'files' AND column_name = 'order_index'
  ) THEN
    ALTER TABLE files ADD COLUMN order_index integer DEFAULT 0;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_files_order_index ON files(order_index);
