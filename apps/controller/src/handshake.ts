import axios from 'axios';

export async function checkRendererHealth(url: string): Promise<boolean> {
  try {
    const response = await axios.get(`${url}/health`, { timeout: 1000 });
    return response.status === 200 && response.data?.status === 'ok';
  } catch (error) {
    return false;
  }
}
