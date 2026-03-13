const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } = require('docx');

const inputPath = path.join(__dirname, '../../Docs/Internal/FMS Trainer prompt.md');
const outputPath = path.join(__dirname, '../../Docs/Internal/FMS Trainer prompt.docx');

async function convert() {
    console.log('Reading Markdown file...');
    const content = fs.readFileSync(inputPath, 'utf8');
    const lines = content.split('\n');

    const sections = [];
    let currentTable = null;

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();

        if (line.startsWith('# ')) {
            sections.push(new Paragraph({
                text: line.replace('# ', ''),
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 200 }
            }));
        } else if (line.startsWith('## ')) {
            sections.push(new Paragraph({
                text: line.replace('## ', ''),
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 }
            }));
        } else if (line.startsWith('### ')) {
            sections.push(new Paragraph({
                text: line.replace('### ', ''),
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 }
            }));
        } else if (line.startsWith('|')) {
            // Table processing
            if (!currentTable) {
                currentTable = [];
            }
            if (line.includes('---')) continue; // Skip separator line

            const cells = line.split('|').filter(c => c.trim() !== '' || line.startsWith('|') && line.endsWith('|')).map(c => c.trim());
            if (cells.length > 0) {
                currentTable.push(cells);
            }
        } else if (line === '---' || line === '***') {
            sections.push(new Paragraph({
                text: "",
                border: {
                    bottom: { color: "auto", space: 1, value: BorderStyle.SINGLE, size: 6 },
                },
            }));
        } else if (line.startsWith('- ')) {
            sections.push(new Paragraph({
                text: line.replace('- ', ''),
                bullet: { level: 0 },
                spacing: { after: 100 }
            }));
        } else if (line !== '') {
            if (currentTable) {
                // Finalize table before adding paragraph
                sections.push(createDocxTable(currentTable));
                currentTable = null;
            }

            // Handle basic bold/italic (simplified)
            const text = line.replace(/\*\*(.*?)\*\*/g, '$1');
            sections.push(new Paragraph({
                children: [new TextRun(text)],
                spacing: { after: 200 }
            }));
        } else {
            if (currentTable) {
                sections.push(createDocxTable(currentTable));
                currentTable = null;
            }
        }
    }

    if (currentTable) {
        sections.push(createDocxTable(currentTable));
    }

    const doc = new Document({
        sections: [{
            properties: {},
            children: sections,
        }],
    });

    console.log('Generating DOCX...');
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(outputPath, buffer);
    console.log(`Success! DOCX saved to ${outputPath}`);
}

function createDocxTable(rows) {
    return new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: rows.map(row => new TableRow({
            children: row.map(cell => new TableCell({
                children: [new Paragraph({ text: cell, spacing: { before: 100, after: 100 } })],
            })),
        })),
    });
}

convert().catch(err => {
    console.error('Error during conversion:', err);
    process.exit(1);
});
