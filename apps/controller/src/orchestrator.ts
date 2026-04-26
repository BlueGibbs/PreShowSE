import { checkRendererHealth } from './handshake';

export interface Instance {
  id: string;
  name: string;
  url: string;
  status: 'Connected' | 'Disconnected' | 'Unknown';
}

export class Orchestrator {
  private instances: Instance[] = [];

  addInstance(name: string, url: string) {
    const id = Math.random().toString(36).substring(2, 15);
    this.instances.push({ id, name, url, status: 'Unknown' });
    return id;
  }

  getInstances() {
    return this.instances;
  }

  async refreshStatus(id: string) {
    const instance = this.instances.find(i => i.id === id);
    if (!instance) return;

    try {
      const isHealthy = await checkRendererHealth(instance.url);
      instance.status = isHealthy ? 'Connected' : 'Disconnected';
    } catch (e) {
      instance.status = 'Disconnected';
    }
  }

  removeInstance(id: string) {
    this.instances = this.instances.filter(i => i.id !== id);
  }
}
