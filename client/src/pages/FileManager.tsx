import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { FileGallery } from "@/components/FileGallery";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function FileManager() {
  const { user, isAuthenticated } = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">
            Please log in to manage files
          </h1>
          <Link href="/">
            <a>
              <Button>Back to Home</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl py-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </a>
          </Link>
          <h1 className="text-4xl font-bold text-foreground">File Manager</h1>
          <p className="text-muted-foreground mt-2">
            Upload and manage your files securely
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Upload Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">
              Upload Files
            </h2>
            <div className="bg-white rounded-lg border border-border p-6">
              <FileUpload
                onUploadSuccess={() => setRefreshKey((k) => k + 1)}
              />
            </div>
          </div>

          {/* Gallery Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">
              Your Files
            </h2>
            <div className="bg-white rounded-lg border border-border p-6">
              <FileGallery
                key={refreshKey}
                onFileDeleted={() => setRefreshKey((k) => k + 1)}
              />
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-secondary/30 rounded-lg border border-border p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            About File Storage
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Files are stored securely in cloud storage</li>
            <li>✓ Each file is associated with your account</li>
            <li>✓ You can download or delete files anytime</li>
            <li>✓ File metadata is tracked (size, upload date, category)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
