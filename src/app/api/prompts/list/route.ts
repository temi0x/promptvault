import { NextRequest, NextResponse } from "next/server";
import { pinata } from "@/utils/config";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '100');

    // List files with ai-prompt type
    const files = await pinata.listFiles()
      .metadata({
        keyValues: {
          type: 'ai-prompt'
        }
      })
      .limit(limit);

    const prompts = files.files.map(file => ({
      cid: file.cid,
      name: file.name,
      size: file.size,
      timestamp: file.date_pinned,
      metadata: file.metadata,
      ipfsUrl: `https://gateway.pinata.cloud/ipfs/${file.cid}`
    }));

    return NextResponse.json({ 
      success: true, 
      prompts 
    }, { status: 200 });
  } catch (error) {
    console.error("List error:", error);
    return NextResponse.json(
      { 
        success: false,
        error: error instanceof Error ? error.message : "Failed to list prompts" 
      },
      { status: 500 }
    );
  }
}