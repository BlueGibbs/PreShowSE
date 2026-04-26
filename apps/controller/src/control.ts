export async function updateColor(url: string, color: string) {
  try {
    const response = await fetch(`${url}/canvas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ color })
    });
    return response.ok;
  } catch (e) {
    return false;
  }
}

export async function addOverlay(url: string, content: string) {
  try {
    const response = await fetch(`${url}/overlays`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: Date.now().toString(),
        type: 'text',
        content,
        x: 100,
        y: 100,
        fontSize: 48,
        color: '#ffffff'
      })
    });
    return response.ok;
  } catch (e) {
    return false;
  }
}

export async function clearOverlays(url: string) {
  try {
    const response = await fetch(`${url}/overlays`, {
      method: 'DELETE'
    });
    return response.ok;
  } catch (e) {
    return false;
  }
}
