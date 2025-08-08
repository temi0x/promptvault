"use client";

import { useState } from "react";
import { Upload, Loader2, Check } from "lucide-react";
import { Prompt, MODEL_OPTIONS, ModelType } from "@/types/prompt";
import { storageService } from "@/lib/pinata";
import { db } from "@/lib/storage";

export default function PromptUploader() {
  const [formData, setFormData] = useState({
    title: "",
    prompt: "",
    model: "gpt-4" as ModelType,
    tags: "",
    author: "",
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.prompt || !formData.author) {
      alert("Please fill in all required fields");
      return;
    }

    setIsUploading(true);
    setUploadSuccess(false);

    try {
      const prompt: Prompt = {
        id: crypto.randomUUID(),
        title: formData.title,
        prompt: formData.prompt,
        model: formData.model,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        author: formData.author,
        timestamp: new Date().toISOString(),
      };

      const cid = await storageService.uploadPrompt(prompt);

      await db.prompts.add({
        ...prompt,
        cid,
      });

      setUploadSuccess(true);
      setFormData({
        title: "",
        prompt: "",
        model: "gpt-4",
        tags: "",
        author: "",
      });

      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload prompt. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <Upload className="w-6 h-6" />
        Upload Prompt
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter prompt title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Prompt *
          </label>
          <textarea
            value={formData.prompt}
            onChange={(e) =>
              setFormData({ ...formData, prompt: e.target.value })
            }
            rows={6}
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your AI prompt here..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Model Type
          </label>
          <select
            value={formData.model}
            onChange={(e) =>
              setFormData({ ...formData, model: e.target.value as ModelType })
            }
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {MODEL_OPTIONS.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tags
          </label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="comma, separated, tags"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Author *
          </label>
          <input
            type="text"
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your name"
          />
        </div>

        <button
          type="submit"
          disabled={isUploading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Uploading to Filecoin...
            </>
          ) : uploadSuccess ? (
            <>
              <Check className="w-4 h-4" />
              Uploaded Successfully!
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              Upload to IPFS
            </>
          )}
        </button>
      </form>
    </div>
  );
}
