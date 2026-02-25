/*
  # Create storage bucket for files

  1. Storage
    - Create 'files' bucket for storing images and other user uploads
    - Set bucket to public so uploaded images are accessible
  
  2. Security
    - Enable RLS on storage.objects
    - Add policies for:
      - Anyone can read files (public access)
      - Authenticated users can upload files to their own folder
      - Users can update their own files
      - Users can delete their own files
*/

-- Create the storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('files', 'files', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload files to their own folder
CREATE POLICY "Users can upload files to their own folder"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'files' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Allow public read access to all files
CREATE POLICY "Public can read files"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'files');

-- Allow users to update their own files
CREATE POLICY "Users can update their own files"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'files' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- Allow users to delete their own files
CREATE POLICY "Users can delete their own files"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'files' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );