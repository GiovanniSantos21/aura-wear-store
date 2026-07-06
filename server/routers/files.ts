import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { storagePut } from "../storage";
import { createFileRecord, getUserFiles, deleteFileRecord } from "../db";
import { TRPCError } from "@trpc/server";

export const filesRouter = router({
  // Get all files for the current user
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      return await getUserFiles(ctx.user.id);
    } catch (error) {
      console.error("[Files] Failed to list files:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to list files",
      });
    }
  }),

  // Upload a file
  upload: protectedProcedure
    .input(
      z.object({
        filename: z.string().min(1).max(255),
        data: z.instanceof(Buffer),
        mimeType: z.string().optional(),
        category: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Upload file to S3
        const { key, url } = await storagePut(
          `uploads/${ctx.user.id}/${input.filename}`,
          input.data,
          input.mimeType || "application/octet-stream"
        );

        // Store metadata in database
        await createFileRecord({
          userId: ctx.user.id,
          filename: input.filename,
          fileKey: key,
          url,
          mimeType: input.mimeType,
          size: input.data.length,
          category: input.category,
        });

        return {
          success: true,
          filename: input.filename,
          url,
          size: input.data.length,
        };
      } catch (error) {
        console.error("[Files] Upload failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "File upload failed",
        });
      }
    }),

  // Delete a file
  delete: protectedProcedure
    .input(z.object({ fileId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // TODO: Verify file ownership before deleting
        await deleteFileRecord(input.fileId);

        return { success: true };
      } catch (error) {
        console.error("[Files] Delete failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "File deletion failed",
        });
      }
    }),
});
