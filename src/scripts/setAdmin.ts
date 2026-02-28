import { admin } from "c:/Users/jason/Documents/Work/Portfolio Website/v2/portfolio-v2/src/lib/firebaseAdmin";

const ADMIN_UID = "OpYdbGOMfpQkoLpNYR0V01FADvm1";

async function setAdmin() {
  await admin.auth().setCustomUserClaims(ADMIN_UID, {
    admin: true,
  });

  console.log("Admin claim set");
  process.exit(0);
}

setAdmin().catch(console.error);
