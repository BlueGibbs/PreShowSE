import { updateColor, addOverlay } from './control';

describe('Show Control Logic', () => {
  const mockUrl = 'http://localhost:8080';

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('updates background color', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true });
    const success = await updateColor(mockUrl, '#ff0000');
    expect(success).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith(`${mockUrl}/canvas`, expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ color: '#ff0000' })
    }));
  });

  it('adds text overlay', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true });
    const success = await addOverlay(mockUrl, 'Hello Preshow');
    expect(success).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith(`${mockUrl}/overlays`, expect.objectContaining({
      method: 'POST',
      body: expect.stringContaining('Hello Preshow')
    }));
  });
});
