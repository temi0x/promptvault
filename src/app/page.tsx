'use client';

import { useState } from 'react';
import { Database, Upload, Eye, Download } from 'lucide-react';
import PromptUploader from '@/components/PromptUploader';
import PromptViewer from '@/components/PromptViewer';
import PromptImporter from '@/components/PromptImporter';

type ActiveTab = 'upload' | 'view' | 'import';

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('upload');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">PromptVault</h1>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                Decentralized AI Prompt Storage
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Powered by</span>
              <span className="font-semibold text-blue-600">IPFS + Pinata</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('upload')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'upload'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Upload className="w-4 h-4" />
              Upload Prompt
            </button>
            <button
              onClick={() => setActiveTab('view')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'view'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              View Prompts
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'import'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Download className="w-4 h-4" />
              Import Prompt
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {activeTab === 'upload' && (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-lg text-gray-600 mb-2">
                Save your AI prompts to IPFS storage forever
              </h2>
              <p className="text-sm text-gray-500">
                Upload prompts to IPFS via Pinata and get a permanent, shareable link
              </p>
            </div>
            <PromptUploader />
          </div>
        )}

        {activeTab === 'view' && <PromptViewer />}

        {activeTab === 'import' && (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-lg text-gray-600 mb-2">
                Import prompts from the decentralized web
              </h2>
              <p className="text-sm text-gray-500">
                Enter a CID or IPFS URL to add existing prompts to your vault
              </p>
            </div>
            <PromptImporter />
          </div>
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-500">
            <p className="mb-2">
              PromptVault - Decentralized AI Prompt Storage built with Next.js, IPFS & Pinata
            </p>
            <p>
              Your prompts are stored permanently on IPFS and accessible via decentralized gateways
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
