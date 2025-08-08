import { Prompt } from '@/types/prompt';

export class PinataService {
  /**
   * Upload JSON data (prompt) to IPFS via Pinata API route
   * @param prompt - The prompt data to upload
   * @returns Promise<string> - IPFS CID
   */
  async uploadPrompt(prompt: Prompt): Promise<string> {
    try {
      // Create JSON file from prompt data
      const jsonContent = JSON.stringify(prompt, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const file = new File([blob], `${prompt.title}.json`, { type: 'application/json' });

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);
      formData.append('pinataMetadata', JSON.stringify({
        name: `${prompt.title} - ${prompt.id}`,
        keyvalues: {
          type: 'prompt',
          author: prompt.author,
          model: prompt.model
        }
      }));

      // Upload to Pinata directly
      const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT || ''}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Pinata API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      console.log(`📤 Prompt uploaded to IPFS via Pinata: ${result.IpfsHash}`);
      return result.IpfsHash;
    } catch (error) {
      console.error('❌ Failed to upload prompt to IPFS via Pinata:', error);
      throw new Error(`Failed to upload prompt to Pinata: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieve prompt from IPFS
   * @param cid - IPFS CID
   * @returns Promise<Prompt>
   */
  async retrievePrompt(cid: string): Promise<Prompt> {
    try {
      const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || 'gateway.pinata.cloud';
      const response = await fetch(`https://${gatewayUrl}/ipfs/${cid}`);

      if (!response.ok) {
        throw new Error(`Failed to retrieve prompt from IPFS: ${response.status} ${response.statusText}`);
      }

      const promptData = await response.json();
      return promptData as Prompt;
    } catch (error) {
      console.error('❌ Failed to retrieve prompt from IPFS:', error);
      throw new Error(`Failed to retrieve prompt from Pinata: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get IPFS URL for a CID
   * @param cid - IPFS CID
   * @returns string
   */
  getIPFSUrl(cid: string): string {
    const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || 'gateway.pinata.cloud';
    return `https://${gatewayUrl}/ipfs/${cid}`;
  }

  /**
   * List all pinned prompts from Pinata via API route
   * @param limit - Number of results to return
   * @returns Promise<Array>
   */
  async listPrompts(limit = 100) {
    try {
      const response = await fetch(`/api/prompts/list?limit=${limit}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to list prompts');
      }

      return result.prompts;
    } catch (error) {
      console.error('❌ Failed to list prompts from Pinata:', error);
      throw new Error(`Failed to list prompts: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }


  /**
   * Get file info from IPFS via gateway
   * @param cid - IPFS CID
   * @returns Promise<object>
   */
  async getFileInfo(cid: string) {
    return {
      cid,
      ipfsUrl: this.getIPFSUrl(cid)
    };
  }

}

export const storageService = new PinataService();