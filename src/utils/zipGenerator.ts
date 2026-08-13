import JSZip from 'jszip';
import type { GeneratedArchitecture } from '../types/architecture';

export async function downloadProjectZip(
  architecture: GeneratedArchitecture,
  selectedStack: string = 'Spring Boot'
): Promise<void> {
  const zip = new JSZip();
  const folderName = `${architecture.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-project`;
  const root = zip.folder(folderName) || zip;

  // 1. Add Architecture JSON & Markdown Specs
  root.file('architecture-spec.json', JSON.stringify(architecture, null, 2));

  const readmeContent = `# ${architecture.title}

Generated automatically by **AutoArch AI – Automated System Architecture Generator**

## Overview
- **Original Prompt:** ${architecture.prompt}
- **Generated At:** ${new Date(architecture.createdAt).toLocaleString()}
- **Complexity Score:** ${architecture.metrics.complexityScore}/100
- **Security Score:** ${architecture.metrics.securityScore}/100
- **Estimated Monthly Cost:** $${architecture.metrics.estimatedCostUSD} USD

## Microservices & Architecture
${architecture.services.map(s => `- **${s.name}** (${s.technology}): ${s.description}`).join('\n')}

## Getting Started
1. Run local environment:
   \`\`\`bash
   docker-compose up -d
   \`\`\`
2. Access API Gateway at \`http://localhost:8080\`
`;

  root.file('README.md', readmeContent);

  // 2. Add Deployment Configs
  const devopsFolder = root.folder('devops');
  if (devopsFolder) {
    devopsFolder.file('docker-compose.yml', architecture.deployment.dockerCompose);
    devopsFolder.file('k8s-deployment.yaml', architecture.deployment.k8sManifests);
    devopsFolder.file('ci-cd-pipeline.yml', architecture.deployment.cicdPipeline);
  }

  // 3. Add Selected Code Boilerplate files
  const matchingBoilerplate = architecture.boilerplates.find(b => b.stack === selectedStack) || architecture.boilerplates[0];

  if (matchingBoilerplate) {
    matchingBoilerplate.files.forEach(file => {
      root.file(file.path, file.content);
    });
  } else {
    // Standard spring boot files fallback
    root.file('.env.example', 'POSTGRES_DB=autoarch\nPOSTGRES_USER=postgres\nPOSTGRES_PASSWORD=secret\nJWT_SECRET=super-secret-key-32-chars-long!');
  }

  // Generate ZIP blob and trigger download
  const content = await zip.generateAsync({ type: 'blob' });

  const url = URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${folderName}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
