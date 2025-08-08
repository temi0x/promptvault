"use client";

import { useState, useEffect } from "react";
import {
  Eye,
  Share2,
  Copy,
  ExternalLink,
  Calendar,
  User,
  Tag,
} from "lucide-react";
import { StoredPrompt } from "@/types/prompt";
import { db } from "@/lib/storage";
import { storageService } from "@/lib/pinata";

export default function PromptViewer() {
  const [prompts, setPrompts] = useState<StoredPrompt[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<StoredPrompt | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    try {
      const allPrompts = await db.prompts
        .orderBy("timestamp")
        .reverse()
        .toArray();
      setPrompts(allPrompts);
    } catch (error) {
      console.error("Failed to load prompts:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    } catch (error) {
      console.error("Failed to copy:", error);
      alert("Failed to copy to clipboard");
    }
  };

  const sharePrompt = async (prompt: StoredPrompt) => {
    const shareData = {
      title: `PromptVault: ${prompt.title}`,
      text: `Check out this AI prompt: ${prompt.title}`,
      url: storageService.getIPFSUrl(prompt.cid),
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await copyToClipboard(shareData.url);
      }
    } catch (error) {
      console.error("Failed to share:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading prompts...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <Eye className="w-6 h-6" />
        Your Prompts ({prompts.length})
      </h2>

      {prompts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No prompts uploaded yet. Start by uploading your first prompt!</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {prompts.map((prompt) => (
            <div
              key={prompt.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border"
            >
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {prompt.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                  {prompt.prompt}
                </p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <User className="w-4 h-4" />
                  {prompt.author}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {new Date(prompt.timestamp).toLocaleDateString()}
                </div>
                <div className="text-sm">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                    {prompt.model}
                  </span>
                </div>
                {prompt.tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-gray-400" />
                    {prompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPrompt(prompt)}
                  className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 flex items-center justify-center gap-1"
                >
                  <Eye className="w-4 h-4" />
                  View
                </button>
                <button
                  onClick={() => sharePrompt(prompt)}
                  className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 flex items-center justify-center"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => copyToClipboard(prompt.prompt)}
                  className="bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 flex items-center justify-center"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  {selectedPrompt.title}
                </h3>
                <button
                  onClick={() => setSelectedPrompt(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prompt:
                  </label>
                  <div className="bg-gray-50 p-4 rounded border">
                    <pre className="whitespace-pre-wrap text-sm text-gray-800">
                      {selectedPrompt.prompt}
                    </pre>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Author:
                    </label>
                    <p className="text-gray-800">{selectedPrompt.author}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Model:
                    </label>
                    <p className="text-gray-800">{selectedPrompt.model}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tags:
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {selectedPrompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    IPFS Link:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={storageService.getIPFSUrl(selectedPrompt.cid)}
                      readOnly
                      className="flex-1 px-3 py-2 bg-gray-50 border rounded text-sm"
                    />
                    <button
                      onClick={() =>
                        copyToClipboard(
                          storageService.getIPFSUrl(selectedPrompt.cid)
                        )
                      }
                      className="bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <a
                      href={storageService.getIPFSUrl(selectedPrompt.cid)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => copyToClipboard(selectedPrompt.prompt)}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                  >
                    Copy Prompt
                  </button>
                  <button
                    onClick={() => sharePrompt(selectedPrompt)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                  >
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
