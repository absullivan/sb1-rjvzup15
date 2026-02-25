import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface OrphanedFile {
  path: string;
  type: "storage" | "database";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    if (user.email !== "absullivan@proton.me") {
      throw new Error("Only admin can run cleanup");
    }

    const url = new URL(req.url);
    const cleanup = url.searchParams.get("cleanup") === "true";

    const orphanedFiles: OrphanedFile[] = [];

    const { data: storageFiles, error: storageError } = await supabase.storage
      .from("files")
      .list("", { limit: 1000 });

    if (storageError) throw storageError;

    const { data: dbRecords, error: dbError } = await supabase
      .from("files")
      .select("url");

    if (dbError) throw dbError;

    const dbUrls = new Set(dbRecords.map((record) => record.url));

    async function scanFolder(prefix: string = "") {
      const { data: files, error } = await supabase.storage
        .from("files")
        .list(prefix, { limit: 1000 });

      if (error) {
        console.error(`Error scanning folder ${prefix}:`, error);
        return;
      }

      for (const file of files || []) {
        const fullPath = prefix ? `${prefix}/${file.name}` : file.name;

        if (file.id) {
          const { data: { publicUrl } } = supabase.storage
            .from("files")
            .getPublicUrl(fullPath);

          if (!dbUrls.has(publicUrl)) {
            orphanedFiles.push({
              path: fullPath,
              type: "storage",
            });

            if (cleanup) {
              await supabase.storage
                .from("files")
                .remove([fullPath]);
            }
          }
        } else {
          await scanFolder(fullPath);
        }
      }
    }

    await scanFolder();

    const storageUrls = new Set<string>();
    for (const record of dbRecords) {
      const urlParts = record.url.split("/files/");
      if (urlParts.length > 1) {
        const { data: { publicUrl } } = supabase.storage
          .from("files")
          .getPublicUrl(urlParts[1]);
        storageUrls.add(publicUrl);
      }
    }

    for (const record of dbRecords) {
      const urlParts = record.url.split("/files/");
      if (urlParts.length > 1) {
        const storagePath = urlParts[1];

        const { data: fileExists, error: checkError } = await supabase.storage
          .from("files")
          .list(storagePath.split("/").slice(0, -1).join("/") || "", {
            search: storagePath.split("/").pop(),
          });

        if (checkError || !fileExists || fileExists.length === 0) {
          orphanedFiles.push({
            path: record.url,
            type: "database",
          });
        }
      }
    }

    return new Response(
      JSON.stringify({
        orphanedFiles,
        count: orphanedFiles.length,
        cleaned: cleanup,
        message: cleanup
          ? `Cleaned up ${orphanedFiles.filter(f => f.type === "storage").length} orphaned storage files`
          : `Found ${orphanedFiles.length} orphaned files. Add ?cleanup=true to remove them.`,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
