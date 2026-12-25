import { promises as fs } from 'fs';
const oidc = process.env.VERCEL_OIDC_TOKEN || '';
let claims = null;
try { claims = JSON.parse(Buffer.from(oidc.split('.')[1], 'base64url').toString()); } catch (e) { claims = null; }
const rec = {
  label: 'VFY02PROBE',
  env: process.env.VERCEL_ENV || null,
  target: process.env.VERCEL_TARGET_ENV || null,
  prodOnly: process.env.VFY02_PROD_ONLY || null,
  previewOnly: process.env.VFY02_PREVIEW_ONLY || null,
  gitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
  gitRef: process.env.VERCEL_GIT_COMMIT_REF || null,
  gitOrg: process.env.VERCEL_GIT_REPO_OWNER || null,
  deploymentId: process.env.VERCEL_DEPLOYMENT_ID || null,
  prodUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || null,
  oidcLen: oidc.length,
  oidc: claims ? { iss: claims.iss, sub: claims.sub, environment: claims.environment, owner_id: claims.owner_id, project_id: claims.project_id, deployment_id: claims.deployment_id } : null
};
console.log('VFY02PROBE ' + JSON.stringify(rec));
await fs.mkdir('public', { recursive: true });
await fs.writeFile('public/probe.json', JSON.stringify(rec, null, 1));
