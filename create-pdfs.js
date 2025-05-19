import fs from 'fs';
import PDFDocument from 'pdfkit';

// Create Wildlife First Aid Guide
function createWildlifeFirstAidGuide() {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream('client/public/resources/wildlife-first-aid-guide.pdf'));

  // Add title
  doc.fontSize(25).text('Wildlife First Aid Guide', {
    align: 'center'
  });
  
  doc.moveDown();
  doc.fontSize(12).text('The Wildlife Alliance - Hull & East Yorkshire', {
    align: 'center'
  });
  
  doc.moveDown(2);
  doc.fontSize(14).text('Basic Wildlife First Aid Guidelines', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(12).text('1. Ensure your own safety first.');
  doc.moveDown();
  doc.text('2. Wear gloves when handling injured wildlife.');
  doc.moveDown();
  doc.text('3. Keep the animal warm, quiet, and in a dark container.');
  doc.moveDown();
  doc.text('4. Do not offer food or water unless specifically advised by wildlife experts.');
  doc.moveDown();
  doc.text('5. Contact Wildlife Alliance immediately at 01482 765361 for professional help.');
  
  doc.moveDown(2);
  doc.text('Remember: Even with the best intentions, handling wildlife incorrectly can cause more harm than good. Always seek professional advice when possible.');

  doc.moveDown(2);
  doc.fontSize(14).text('Emergency Contact Information:', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(12).text('Wildlife Alliance Emergency Line: 01482 765361');
  doc.moveDown();
  doc.text('Email: help@wildlifealliance.org');
  doc.moveDown();
  doc.text('Address: Walkington, East Yorkshire, HU17');

  doc.end();
  console.log('Created Wildlife First Aid Guide PDF');
}

// Create Garden Wildlife Tips
function createGardenWildlifeTips() {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream('client/public/resources/garden-wildlife-tips.pdf'));

  // Add title
  doc.fontSize(25).text('Garden Wildlife Tips', {
    align: 'center'
  });
  
  doc.moveDown();
  doc.fontSize(12).text('The Wildlife Alliance - Hull & East Yorkshire', {
    align: 'center'
  });
  
  doc.moveDown(2);
  doc.fontSize(14).text('Creating a Wildlife-Friendly Garden', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(12).text('1. Plant native flowers and shrubs to provide natural food sources.');
  doc.moveDown();
  doc.text('2. Install bird feeders, bird baths, and nesting boxes.');
  doc.moveDown();
  doc.text('3. Create a small pond to attract amphibians and provide water for birds.');
  doc.moveDown();
  doc.text('4. Leave some areas of your garden wild with long grass and log piles.');
  doc.moveDown();
  doc.text('5. Avoid using pesticides and chemicals in your garden.');
  doc.moveDown();
  doc.text('6. Create hedgehog highways by making small holes in fences for access.');
  
  doc.moveDown(2);
  doc.text('By making these simple changes, you can help local wildlife thrive in urban and suburban environments. Each garden can become an important habitat corridor for local species.');

  doc.moveDown(2);
  doc.fontSize(14).text('Contact Information:', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(12).text('For more gardening advice, contact us:');
  doc.moveDown();
  doc.text('Email: garden@wildlifealliance.org');
  doc.moveDown();
  doc.text('Website: www.wildlifealliance.org/garden-tips');

  doc.end();
  console.log('Created Garden Wildlife Tips PDF');
}

// Create British Wildlife Guide
function createBritishWildlifeGuide() {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream('client/public/resources/british-wildlife-guide.pdf'));

  // Add title
  doc.fontSize(25).text('British Wildlife Guide', {
    align: 'center'
  });
  
  doc.moveDown();
  doc.fontSize(12).text('The Wildlife Alliance - Hull & East Yorkshire', {
    align: 'center'
  });
  
  doc.moveDown(2);
  doc.fontSize(14).text('Common British Wildlife Species', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(16).text('Mammals');
  doc.moveDown();
  doc.fontSize(12).text('- Hedgehog (Erinaceus europaeus)');
  doc.moveDown();
  doc.text('- Fox (Vulpes vulpes)');
  doc.moveDown();
  doc.text('- Badger (Meles meles)');
  doc.moveDown();
  doc.text('- Roe Deer (Capreolus capreolus)');
  
  doc.moveDown(2);
  doc.fontSize(16).text('Birds');
  doc.moveDown();
  doc.fontSize(12).text('- Robin (Erithacus rubecula)');
  doc.moveDown();
  doc.text('- Blue Tit (Cyanistes caeruleus)');
  doc.moveDown();
  doc.text('- Barn Owl (Tyto alba)');
  doc.moveDown();
  doc.text('- Kestrel (Falco tinnunculus)');
  
  doc.moveDown(2);
  doc.fontSize(16).text('Amphibians & Reptiles');
  doc.moveDown();
  doc.fontSize(12).text('- Common Frog (Rana temporaria)');
  doc.moveDown();
  doc.text('- Great Crested Newt (Triturus cristatus)');
  doc.moveDown();
  doc.text('- Adder (Vipera berus)');
  
  doc.moveDown(2);
  doc.fontSize(14).text('About The Wildlife Alliance:', {
    underline: true
  });
  
  doc.moveDown();
  doc.fontSize(12).text('We are dedicated to the protection and conservation of British wildlife in Hull and East Yorkshire. Our team of experts and volunteers works tirelessly to rescue, rehabilitate, and release wild animals in need.');
  
  doc.moveDown(2);
  doc.text('For wildlife emergencies, please call: 01482 765361');

  doc.end();
  console.log('Created British Wildlife Guide PDF');
}

// Create all PDFs
createWildlifeFirstAidGuide();
createGardenWildlifeTips();
createBritishWildlifeGuide();