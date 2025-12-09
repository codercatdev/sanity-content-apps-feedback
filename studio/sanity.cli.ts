import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  server: {
    port: 3334,
  },
  api: {
    projectId: 'plzunycu',
    dataset: 'production'
  },
  deployment: {
    appId: 'q1mrvo79dzaqm2oz5a8sisxm',
    autoUpdates: true,
  }
})
