"use client";

import { useState } from "react";
import { Download, Loader2, Plus } from "lucide-react";
import { storageService } from "@/lib/pinata";
import { db } from "@/lib/storage";

export default function PromptImporter() {
  const [cid, setCid] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cid.trim()) {
      alert("Please enter a CID or IPFS URL");
      return;
    }

    setIsImporting(true);
    setImportSuccess(false);

    try {
      let cleanCid = cid.trim();

      if (cleanCid.includes("ipfs.w3s.link")) {
        const match = cleanCid.match(/https?:\/\/([^\.]+)\.ipfs\.w3s\.link/);
        if (match) {
          cleanCid = match[1];
        }
      }

      if (cleanCid.startsWith("ipfs://")) {
        cleanCid = cleanCid.replace("ipfs://", "");
      }

      const prompt = await storageService.retrievePrompt(cleanCid);

      const existingPrompt = await db.prompts
        .where("cid")
        .equals(cleanCid)
        .first();
      if (existingPrompt) {
        alert("This prompt is already in your vault!");
        return;
      }

      await db.prompts.add({
        ...prompt,
        cid: cleanCid,
        id: crypto.randomUUID(),
      });

      setImportSuccess(true);
      setCid("");
      setTimeout(() => setImportSuccess(false), 3000);
    } catch (error) {
      console.error("Import failed:", error);
      alert("Failed to import prompt. Please check the CID and try again.");
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <Download className="w-6 h-6" />
        Import Prompt
      </h2>

      <form onSubmit={handleImport} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            CID or IPFS URL
          </label>
          <input
            type="text"
            value={cid}
            onChange={(e) => setCid(e.target.value)}
            className="w-full text-gray-600 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter CID (e.g., bafybeih...) or IPFS URL"
          />
          <p className="text-sm text-gray-500 mt-1">
            Enter a CID or full IPFS URL to import a prompt from the network
          </p>
        </div>

        <button
          type="submit"
          disabled={isImporting || !cid.trim()}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
        >
          {isImporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Importing from IPFS...
            </>
          ) : importSuccess ? (
            <>
              <Plus className="w-4 h-4" />
              Imported Successfully!
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Import Prompt
            </>
          )}
        </button>
      </form>
    </div>
  );
}
