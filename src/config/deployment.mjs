const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER;
const pagesBuild = process.env.GITHUB_ACTIONS === 'true';
const configuredBase = process.env.PUBLIC_BASE_PATH?.trim();
const configuredSite = process.env.PUBLIC_SITE_URL?.trim();
const organizationSite =
  repository &&
  repositoryOwner &&
  repository.toLowerCase() === `${repositoryOwner}.github.io`.toLowerCase();
export const base =
  configuredBase || (pagesBuild && repository && !organizationSite ? `/${repository}` : '/');
export const site =
  configuredSite || (pagesBuild ? `https://${repositoryOwner}.github.io` : 'http://localhost:4321');
