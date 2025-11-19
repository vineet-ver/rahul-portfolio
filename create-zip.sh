
#!/bin/bash

# Output filename
OUTPUT="portfolio-project.zip"

# Remove old zip if it exists
if [ -f "$OUTPUT" ]; then
    rm "$OUTPUT"
    echo "🗑️  Removed old zip file"
fi

# Create zip file excluding unnecessary directories
zip -r "$OUTPUT" . \
    -x "node_modules/*" \
    -x "dist/*" \
    -x ".git/*" \
    -x ".cache/*" \
    -x "*.zip" \
    -x "create-zip.js" \
    -x "create-zip.sh"

# Check if zip was created successfully
if [ -f "$OUTPUT" ]; then
    SIZE=$(du -h "$OUTPUT" | cut -f1)
    echo "✅ Project zipped successfully!"
    echo "📦 File size: $SIZE"
    echo "📁 Location: $(pwd)/$OUTPUT"
    echo ""
    echo "You can now download the file from the file explorer"
else
    echo "❌ Failed to create zip file"
    exit 1
fi
