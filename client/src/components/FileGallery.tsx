import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { File, Download, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface FileGalleryProps {
  onFileDeleted?: () => void;
}

export function FileGallery({ onFileDeleted }: FileGalleryProps) {
  const { data: files, isLoading } = trpc.files.list.useQuery();
  const deleteMutation = trpc.files.delete.useMutation({
    onSuccess: () => {
      toast.success("File deleted successfully");
      onFileDeleted?.();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete file");
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!files || files.length === 0) {
    return (
      <div className="text-center py-12">
        <File className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground">No files uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">
        Your Files ({files.length})
      </h3>
      <div className="grid gap-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="flex items-center justify-between p-4 bg-white border border-border rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <File className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {file.filename}
                </p>
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <span>{(file.size ? file.size / 1024 : 0).toFixed(2)} KB</span>
                  {file.category && <span>• {file.category}</span>}
                  <span>
                    • {new Date(file.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 ml-2">
              <a
                href={file.url}
                download
                className="p-2 hover:bg-secondary rounded transition-colors"
                title="Download"
              >
                <Download className="w-4 h-4 text-muted-foreground" />
              </a>
              <button
                onClick={() => deleteMutation.mutate({ fileId: file.id })}
                disabled={deleteMutation.isPending}
                className="p-2 hover:bg-secondary rounded transition-colors disabled:opacity-50"
                title="Delete"
              >
                <Trash2 className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
