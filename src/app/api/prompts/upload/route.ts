import { NextRequest, NextResponse } from "next/server";
import { pinata } from "@/utils/config";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Upload JSON data to Pinata
    const result = await pinata.upload.json(data.prompt, {
      metadata: {
        name: data.prompt.title,
        keyValues: {
          author: data.prompt.author,
          model: data.prompt.model,
          tags: data.prompt.tags.join(','),
          timestamp: data.prompt.timestamp,
          promptId: data.prompt.id,
          type: 'ai-prompt'
        }
      }
    });

    return NextResponse.json({ 
      success: true, 
      cid: result.IpfsHash,
      url: `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`
    }, { status: 200 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { 
        success: false,
        error: error instanceof Error ? error.message : "Upload failed" 
      },
      { status: 500 }
    );
  }
}