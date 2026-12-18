
import {
  createWallet,
  saveWallet,
  unlockWallet
} from "/js/wallet-engine.js";

const passwordInput = document.getElementById("walletPassword");
const runButton = document.getElementById("runTest");
const results = document.getElementById("results");

function showResult(message) {
  results.textContent = message;
}

async function deleteTestWallet(walletId) {
  const request = indexedDB.open("perifi-wallet", 1);

  const database = await new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(
        "wallets",
        "readwrite"
      );

      transaction.objectStore("wallets").delete(walletId);

      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

runButton.addEventListener("click", async () => {
  const password = passwordInput.value;

  if (password.length < 12) {
    showResult("Password must contain at least 12 characters.");
    return;
  }

  runButton.disabled = true;
  showResult("Running wallet tests...");

  let savedWalletId = null;

  try {
    // Generate a temporary wallet
    const wallet = createWallet();

    // Encrypt and save it locally
    const savedWallet = await saveWallet(
      wallet.mnemonic,
      password
    );

    savedWalletId = savedWallet.id;

    // Unlock using the correct password
    const restoredWallet = await unlockWallet(
      savedWallet.id,
      password
    );

    const bitcoinWorks =
      wallet.addresses.bitcoin.address ===
      restoredWallet.addresses.bitcoin.address;

    const ethereumWorks =
      wallet.addresses.ethereum.address ===
      restoredWallet.addresses.ethereum.address;

    const tronWorks =
      wallet.addresses.tron.address ===
      restoredWallet.addresses.tron.address;

    // Check that a wrong password is rejected
    let wrongPasswordRejected = false;

    try {
      await unlockWallet(savedWallet.id, password + "wrong");
    } catch {
      wrongPasswordRejected = true;
    }

    const allPassed =
      bitcoinWorks &&
      ethereumWorks &&
      tronWorks &&
      wrongPasswordRejected;

    showResult(
      `WALLET SECURITY TEST

Bitcoin recovery: ${bitcoinWorks ? "PASS" : "FAIL"}
Ethereum recovery: ${ethereumWorks ? "PASS" : "FAIL"}
TRON recovery: ${tronWorks ? "PASS" : "FAIL"}
Wrong password rejected: ${wrongPasswordRejected ? "PASS" : "FAIL"}

Overall: ${allPassed ? "ALL TESTS PASSED" : "SOME TESTS FAILED"}

Temporary test wallet will now be deleted.`
    );

  } catch (error) {
    showResult(`TEST FAILED

${error.message}`);

  } finally {
    if (savedWalletId) {
      try {
        await deleteTestWallet(savedWalletId);
      } catch (error) {
        showResult(
          `Test finished, but temporary wallet cleanup failed: ${error.message}`
        );
      }
    }

    passwordInput.value = "";
    runButton.disabled = false;
  }
});
