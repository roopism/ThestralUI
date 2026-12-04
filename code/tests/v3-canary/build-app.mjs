import { createBuilder } from 'vite'

const builder = await createBuilder({
  builder: { sharedConfigBuild: true },
  environments: { ssr: { build: { ssr: 'src/ssr.tsx', outDir: 'dist-ssr' } } },
})

await builder.build(builder.environments.client)
await builder.build(builder.environments.ssr)
