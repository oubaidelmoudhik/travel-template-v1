#!/usr/bin/env node

/**
 * Travel Template - Cleanup Script
 * 
 * This script removes developer-specific and Morocco-specific content
 * before distributing the template.
 * 
 * Run with: npm run cleanup
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${msg}${colors.reset}`),
};

// Files to search and modify
const filesToCheck = [
  'lib/config.ts',
  'docs/CONFIGURATION.md',
  'components/premium-footer.tsx',
  'components/common/footer.tsx',
  'app/layout.tsx',
];

// Search patterns to find and replace
const replacements = [
  // Morocco-specific
  {
    pattern: /morocco|marakkech|fes|marrakech|merzouga|zagora/i,
    replacement: '[Country/Region]',
    description: 'Morocco-specific locations'
  },
  
  // Developer agency references
  {
    pattern: /DEV Agency|devagency/i,
    replacement: '[Your Agency]',
    description: 'Developer agency references'
  },
  
  // Personal email
  {
    pattern: /otouh1209@gmail\.com/i,
    replacement: 'contact@example.com',
    description: 'Personal email addresses'
  },
  
  // Specific phone numbers (Moroccan format)
  {
    pattern: /(\+?212\s?)?6[0-9]{8}/g,
    replacement: '1234567890',
    description: 'Moroccan phone numbers'
  },
  
  // Specific URLs
  {
    pattern: /https?:\/\/(www\.)?devagency\.ma/g,
    replacement: 'https://yourwebsite.com',
    description: 'Developer URLs'
  },
  
  {
    pattern: /https?:\/\/(www\.)?moroccotravelup\.com/g,
    replacement: 'https://yourdomain.com',
    description: 'Specific website URLs'
  },
];

// Files to delete (development artifacts)
const filesToDelete = [
  '.env.local',
  '.env.production',
  '.env.staging',
];

// Directories to delete
const dirsToDelete = [
  '.next',
  'coverage',
];

function findFiles(dir, extensions = ['.ts', '.tsx', '.js', '.jsx', '.md']) {
  const files = [];
  
  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        // Skip node_modules, .next, etc.
        if (!['node_modules', '.git', '.next'].includes(entry.name)) {
          walk(fullPath);
        }
      } else {
        const ext = path.extname(entry.name);
        if (extensions.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }
  
  walk(dir);
  return files;
}

function processFile(filePath, changes) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  for (const { pattern, replacement, description } of replacements) {
    if (pattern.test(content)) {
      const newContent = content.replace(pattern, replacement);
      if (newContent !== content) {
        changes.push({
          file: filePath,
          description,
          pattern: pattern.toString(),
          replacement,
        });
        content = newContent;
        modified = true;
      }
    }
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
  
  return modified;
}

function deleteFiles(files) {
  const deleted = [];
  
  for (const file of files) {
    const fullPath = path.join(process.cwd(), file);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      deleted.push(file);
    }
  }
  
  return deleted;
}

function deleteDirs(dirs) {
  const deleted = [];
  
  for (const dir of dirs) {
    const fullPath = path.join(process.cwd(), dir);
    if (fs.existsSync(fullPath)) {
      fs.rmSync(fullPath, { recursive: true, force: true });
      deleted.push(dir);
    }
  }
  
  return deleted;
}

function updateGitignore() {
  const gitignorePath = path.join(process.cwd(), '.gitignore');
  const gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
  
  const additions = [
    '# macOS',
    '.DS_Store',
    '',
    '# Environment files',
    '.env.local',
    '.env.production',
    '.env.staging',
    '',
    '# Coverage',
    'coverage/',
    '',
    '# Logs',
    '*.log',
    '',
    '# IDE',
    '.idea/',
    '.vscode/',
    '*.swp',
    '*.swo',
    '',
    '# Security',
    '*.pem',
    '',
  ];
  
  // Check if any additions are missing
  const missing = additions.filter(line => {
    const pattern = line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return !gitignoreContent.includes(line) && !new RegExp(pattern).test(gitignoreContent);
  });
  
  if (missing.length > 0) {
    fs.appendFileSync(gitignorePath, '\n' + missing.join('\n') + '\n');
    return missing;
  }
  
  return [];
}

async function main() {
  console.log(`
${colors.bright}${colors.cyan}
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║         🧹 Travel Template - Cleanup Script                ║
║                                                            ║
║         Removing developer-specific content                 ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
${colors.reset}
`);

  const changes = [];

  // Process source files
  log.title('Scanning Files...');
  const allFiles = findFiles(process.cwd());
  log.info(`Found ${allFiles.length} source files\n`);

  // Find and replace patterns
  log.title('Replacing Developer-Specific Content...');
  
  for (const file of allFiles) {
    const relativePath = path.relative(process.cwd(), file);
    if (processFile(file, changes)) {
      log.success(`Updated: ${relativePath}`);
    }
  }

  if (changes.length === 0) {
    log.info('No changes needed in source files');
  }

  // Delete development artifacts
  log.title('Removing Development Files...');
  
  const deletedFiles = deleteFiles(filesToDelete);
  if (deletedFiles.length > 0) {
    deletedFiles.forEach(f => log.success(`Deleted: ${f}`));
  } else {
    log.info('No development files to delete');
  }

  const deletedDirs = deleteDirs(dirsToDelete);
  if (deletedDirs.length > 0) {
    deletedDirs.forEach(d => log.success(`Deleted: ${d}/`));
  } else {
    log.info('No development directories to delete');
  }

  // Update .gitignore
  log.title('Updating .gitignore...');
  const gitignoreAdditions = updateGitignore();
  if (gitignoreAdditions.length > 0) {
    log.success('Added missing entries to .gitignore');
  } else {
    log.info('.gitignore already up to date');
  }

  // Summary
  log.title('Cleanup Summary');
  
  console.log(`
${colors.green}Changes Made:${colors.reset}
  - Files scanned: ${allFiles.length}
  - Files modified: ${changes.length}
  - Files deleted: ${deletedFiles.length}
  - Directories deleted: ${deletedDirs.length}
  - .gitignore updated: ${gitignoreAdditions.length > 0 ? 'Yes' : 'No'}

${colors.yellow}Next Steps:${colors.reset}
  1. Review the changes made
  2. Update remaining placeholders manually:
     - Replace "[Your Agency]" with your agency name
     - Replace "[Country/Region]" with appropriate generic terms
     - Update contact information in .env.example
  3. Add your own images to public/images/
  4. Customize tour and camping data
  5. Update translations
  6. Run: npm install && npm run build
  7. Test thoroughly before distribution

${colors.cyan}Remember:${colors.reset}
  - This script replaces text but doesn't understand context
  - Review all changes carefully
  - Some placeholders may need manual adjustment
  `);

  // Show change details
  if (changes.length > 0) {
    log.title('Change Details');
    changes.forEach((change, i) => {
      console.log(`\n${i + 1}. ${change.file}`);
      console.log(`   Pattern: ${change.pattern}`);
      console.log(`   Replaced with: ${change.replacement}`);
    });
  }
}

main().catch((err) => {
  console.error(`${colors.red}Cleanup failed:${colors.reset}`, err);
  process.exit(1);
});
