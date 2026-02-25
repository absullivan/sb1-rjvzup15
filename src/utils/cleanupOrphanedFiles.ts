import { supabase } from '../lib/supabase';

export async function cleanupOrphanedFiles() {
  try {
    const { data: storageFiles, error: storageError } = await supabase.storage
      .from('files')
      .list('', { limit: 1000 });

    if (storageError) throw storageError;

    const { data: dbRecords, error: dbError } = await supabase
      .from('files')
      .select('url');

    if (dbError) throw dbError;

    const dbUrls = new Set(dbRecords?.map((record) => record.url) || []);
    const orphanedFiles: string[] = [];

    async function scanFolder(prefix: string = ''): Promise<void> {
      const { data: files, error } = await supabase.storage
        .from('files')
        .list(prefix, { limit: 1000 });

      if (error) {
        console.error(`Error scanning folder ${prefix}:`, error);
        return;
      }

      for (const file of files || []) {
        const fullPath = prefix ? `${prefix}/${file.name}` : file.name;

        if (file.id) {
          const { data: { publicUrl } } = supabase.storage
            .from('files')
            .getPublicUrl(fullPath);

          if (!dbUrls.has(publicUrl)) {
            orphanedFiles.push(fullPath);
          }
        } else {
          await scanFolder(fullPath);
        }
      }
    }

    await scanFolder();

    if (orphanedFiles.length > 0) {
      const { error: deleteError } = await supabase.storage
        .from('files')
        .remove(orphanedFiles);

      if (deleteError) throw deleteError;
    }

    return {
      success: true,
      count: orphanedFiles.length,
      files: orphanedFiles,
    };
  } catch (error) {
    console.error('Cleanup error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
