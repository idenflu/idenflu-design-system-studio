import { verifyInstalledPackage } from './package-consumer.mjs';

const version = process.argv.find(value => value.startsWith('--react='))?.slice('--react='.length);
await verifyInstalledPackage({
  reactVersions: version === undefined ? undefined : [version],
  build: !process.argv.includes('--skip-build'),
  saveTarball: process.env.RELEASE_TARBALL,
});
