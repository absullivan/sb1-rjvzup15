import { useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { FileRecord } from '../types/auth';

interface UseFileOperationsProps {
  fileType: 'image' | 'audio' | 'video' | 'text';
  userId: string;
  isAdmin: boolean;
}

export function useFileOperations({ fileType, userId, isAdmin }: UseFileOperationsProps) {
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string>('');

  const loadFiles = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const { data, error: loadError } = await supabase
        .from('files')
        .select('*')
        .eq('type', fileType)
        .order('created_at', { ascending: false });

      if (loadError) throw loadError;
      setFiles(data || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error loading files';
      setError(errorMessage);
      console.error('Error loading files:', err);
    } finally {
      setIsLoading(false);
    }
  }, [fileType]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const uploadFile = useCallback(async (file: File): Promise<boolean> => {
    setIsUploading(true);
    setError('');

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('files')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('files')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase
        .from('files')
        .insert({
          user_id: userId,
          name: file.name,
          type: fileType,
          url: publicUrl,
          caption: ''
        });

      if (dbError) throw dbError;

      await loadFiles();
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error uploading file';
      setError(errorMessage);
      console.error('Error uploading file:', err);
      return false;
    } finally {
      setIsUploading(false);
    }
  }, [fileType, userId, loadFiles]);

  const deleteFile = useCallback(async (id: string): Promise<boolean> => {
    if (!isAdmin) {
      setError('Only admins can delete files');
      return false;
    }

    setError('');

    try {
      // First, get the file record to extract the storage path
      const { data: fileRecord, error: fetchError } = await supabase
        .from('files')
        .select('url')
        .eq('id', id)
        .maybeSingle();

      if (fetchError) throw fetchError;

      if (fileRecord?.url) {
        // Extract the storage path from the URL
        // URL format: https://.../storage/v1/object/public/files/{path}
        const urlParts = fileRecord.url.split('/files/');
        if (urlParts.length > 1) {
          const storagePath = urlParts[1];

          // Delete from storage first
          const { error: storageError } = await supabase.storage
            .from('files')
            .remove([storagePath]);

          if (storageError) {
            console.warn('Storage deletion warning:', storageError);
            // Continue with database deletion even if storage fails
          }
        }
      }

      // Then delete the database record
      const { error: deleteError } = await supabase
        .from('files')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      await loadFiles();
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error deleting file';
      setError(errorMessage);
      console.error('Error deleting file:', err);
      return false;
    }
  }, [isAdmin, loadFiles]);

  return {
    files,
    isLoading,
    isUploading,
    error,
    uploadFile,
    deleteFile,
    reloadFiles: loadFiles
  };
}
