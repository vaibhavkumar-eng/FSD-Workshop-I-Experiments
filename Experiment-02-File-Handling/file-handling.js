const fs = require('fs').promises;

const file = 'notes.txt';

async function fileOperations() {
    try {
        // Create file
        await fs.writeFile(file, 'FSD Workshop-I\n');
        console.log('File created.');

        // Read file
        let data = await fs.readFile(file, 'utf8');
        console.log('Original content:');
        console.log(data);

        // Update file
        await fs.appendFile(
            file,
            'Learning Node.js file system module.\n'
        );

        data = await fs.readFile(file, 'utf8');
        console.log('Updated content:');
        console.log(data);

        // Delete file
        await fs.unlink(file);
        console.log('File deleted.');

    } catch (error) {
        console.error('File error:', error.message);
    }
}

fileOperations();