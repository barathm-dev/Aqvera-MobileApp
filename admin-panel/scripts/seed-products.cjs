
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const {
  initializeApp,
  applicationDefault,
  deleteApp,
} = require('firebase-admin/app');

const {
  getFirestore,
  FieldValue,
} = require('firebase-admin/firestore');

async function seedProducts() {
  let app;

  try {
    // Read the existing mobile app product catalogue
    const productsPath = path.resolve(
      __dirname,
      '../../data/products.js'
    );

    const source = fs.readFileSync(productsPath, 'utf8');

    // Read the exported products array without changing the original file
    const convertedSource = source.replace(
      'export const products =',
      'const products ='
    );

    const products = vm.runInNewContext(
      `${convertedSource}\nproducts`
    );

    console.log(`Found ${products.length} products.`);

    // Connect using Firebase Admin credentials
    app = initializeApp({
      credential: applicationDefault(),
    });

    const db = getFirestore(app);
    const batch = db.batch();

    let addedCount = 0;
    let skippedCount = 0;

    for (const product of products) {
      const productRef = db
        .collection('products')
        .doc(product.id);

      const existingProduct = await productRef.get();

      // Do not overwrite products that already exist
      if (existingProduct.exists) {
        console.log(`Skipped: ${product.id}`);
        skippedCount++;
        continue;
      }

      batch.set(productRef, {
        ...product,
        isActive: true,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });

      addedCount++;
    }

    if (addedCount > 0) {
      await batch.commit();
    }

    console.log('\nProduct migration completed!');
    console.log(`Added: ${addedCount}`);
    console.log(`Skipped: ${skippedCount}`);
    console.log(`Total in source: ${products.length}`);

  } catch (error) {
    console.error('Product migration failed:', error);
  } finally {
    if (app) {
      await deleteApp(app);
    }
  }
}

seedProducts();
