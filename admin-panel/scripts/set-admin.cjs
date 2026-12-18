
const { initializeApp, applicationDefault, deleteApp } =
  require('firebase-admin/app');

const { getAuth } = require('firebase-admin/auth');

async function assignAdmin() {
  let app;

  try {
    app = initializeApp({
      credential: applicationDefault(),
    });

    const auth = getAuth(app);

    const email = process.argv[2];

    if (!email) {
      throw new Error('Please provide the admin email.');
    }

    const user = await auth.getUserByEmail(email);

    const existingClaims = user.customClaims || {};

    await auth.setCustomUserClaims(user.uid, {
      ...existingClaims,
      admin: true,
    });

    console.log('Admin permission assigned successfully!');
    console.log('Admin email:', user.email);
    console.log('Admin UID:', user.uid);

  } catch (error) {
    console.error('Error assigning admin permission:', error);
    process.exitCode = 1;

  } finally {
    if (app) {
      await deleteApp(app);
    }
  }
}

assignAdmin();
