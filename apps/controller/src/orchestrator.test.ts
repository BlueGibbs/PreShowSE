import { Orchestrator } from './orchestrator';
import * as handshake from './handshake';

jest.mock('./handshake');

describe('Orchestrator', () => {
  let orchestrator: Orchestrator;

  beforeEach(() => {
    orchestrator = new Orchestrator();
    jest.clearAllMocks();
  });

  it('adds and lists instances', () => {
    orchestrator.addInstance('Main', 'http://localhost:8080');
    const instances = orchestrator.getInstances();
    expect(instances).toHaveLength(1);
    expect(instances[0].name).toBe('Main');
  });

  it('refreshes instance status independently', async () => {
    const idA = orchestrator.addInstance('A', 'http://a:8080');
    const idB = orchestrator.addInstance('B', 'http://b:8080');

    (handshake.checkRendererHealth as jest.Mock).mockImplementation(async (url: string) => {
      return url === 'http://a:8080';
    });

    await orchestrator.refreshStatus(idA);
    await orchestrator.refreshStatus(idB);

    const instances = orchestrator.getInstances();
    expect(instances.find(i => i.id === idA)?.status).toBe('Connected');
    expect(instances.find(i => i.id === idB)?.status).toBe('Disconnected');
  });
});
