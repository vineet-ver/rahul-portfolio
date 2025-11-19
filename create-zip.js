
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const outputPath = path.join(__dirname, 'portfolio-project.zip');
const output = fs.createWriteStream(outputPath);
const archive = archiver('zip', {
  zlib: { level: 9 } // Maximum compression
});

output.on('close', function() {
  console.log('✅ Project zipped successfully!');
  console.log(`📦 Total size: ${(archive.pointer() / 1024 / 1024).toFixed(2)} MB`);
  console.log(`📁 Location: ${outputPath}`);
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);

// Add all files except node_modules, dist, and other build artifacts
archive.glob('**/*', {
  cwd: __dirname,
  ignore: [
    'node_modules/**',
    'dist/**',
    '.git/**',
    '.replit',
    'replit.nix',
    '*.zip',
    '.cache/**',
    'portfolio-project.zip',
    'create-zip.js'
  ]
});

archive.finalize();
