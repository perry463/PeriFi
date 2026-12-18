
import {
  createWallet,
  saveWallet
} from "/js/wallet-engine.js";

// Get the logged-in user's account ID from the page
const accountId = document.querySelector(
  'meta[name="perifi-account-id"]'
)?.content;

const introStep = document.getElementById("introStep");
const phraseStep = document.getElementById("phraseStep");
const confirmationStep = document.getElementById("confirmationStep");
const completeStep = document.getElementById("completeStep");

const generateButton = document.getElementById("generateWallet");
const phraseGrid = document.getElementById("phraseGrid");
const confirmationGrid = document.getElementById("confirmationGrid");

const phraseSaved = document.getElementById("phraseSaved");
const continueButton = document.getElementById("continueToConfirmation");

const passwordInput = document.getElementById("walletPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");

const finishButton = document.getElementById("finishWallet");
const message = document.getElementById("walletMessage");

let currentWallet = null;

// Show one setup screen at a time
function showStep(step) {
  introStep.classList.add("hidden");
  phraseStep.classList.add("hidden");
  confirmationStep.classList.add("hidden");
  completeStep.classList.add("hidden");

  step.classList.remove("hidden");
}

// Display recovery phrase
function displayRecoveryPhrase(mnemonic) {
  phraseGrid.replaceChildren();

  mnemonic.split(" ").forEach((word, index) => {
    const wordElement = document.createElement("div");
    wordElement.className = "phrase-word";

    const number = document.createElement("span");
    number.textContent = `${index + 1}.`;

    const wordText = document.createElement("strong");
    wordText.textContent = word;

    wordElement.append(number, wordText);
    phraseGrid.appendChild(wordElement);
  });
}

// Create recovery confirmation inputs
function createConfirmationInputs() {
  confirmationGrid.replaceChildren();

  for (let index = 0; index < 12; index++) {
    const label = document.createElement("label");
    label.textContent = `Word ${index + 1}`;

    const input = document.createElement("input");

    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.dataset.wordIndex = index;
    input.placeholder = `Word ${index + 1}`;

    label.appendChild(input);
    confirmationGrid.appendChild(label);
  }
}

// Generate wallet
generateButton.addEventListener("click", () => {
  try {
    if (!accountId) {
      throw new Error("Unable to identify your account. Please log in again.");
    }

    generateButton.disabled = true;
    generateButton.textContent = "Generating wallet...";

    currentWallet = createWallet();

    displayRecoveryPhrase(currentWallet.mnemonic);

    phraseSaved.checked = false;
    continueButton.disabled = true;

    showStep(phraseStep);

  } catch (error) {
    alert(error.message);

  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "Generate my wallet";
  }
});

// Confirm phrase has been saved
phraseSaved.addEventListener("change", () => {
  continueButton.disabled = !phraseSaved.checked;
});

// Continue to confirmation
continueButton.addEventListener("click", () => {
  if (!currentWallet || !phraseSaved.checked) return;

  createConfirmationInputs();
  message.textContent = "";

  showStep(confirmationStep);
});

// Return to phrase
document.getElementById("backToPhrase").addEventListener("click", () => {
  showStep(phraseStep);
});

// Cancel wallet creation
document.getElementById("cancelWallet").addEventListener("click", () => {
  currentWallet = null;

  phraseGrid.replaceChildren();
  confirmationGrid.replaceChildren();

  phraseSaved.checked = false;

  passwordInput.value = "";
  confirmPasswordInput.value = "";

  message.textContent = "";

  showStep(introStep);
});

// Confirm and save wallet
finishButton.addEventListener("click", async () => {
  if (!currentWallet) {
    message.textContent = "Please generate a wallet first.";
    return;
  }

  if (!accountId) {
    message.textContent = "Your account could not be identified. Log in again.";
    return;
  }

  const enteredWords = Array.from(
    confirmationGrid.querySelectorAll("input")
  ).map(input => input.value.trim().toLowerCase());

  const originalWords = currentWallet.mnemonic.split(" ");

  const phraseMatches = enteredWords.every(
    (word, index) => word === originalWords[index]
  );

  if (!phraseMatches) {
    message.textContent =
      "Your recovery phrase does not match. Check all 12 words.";
    return;
  }

  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (password.length < 12) {
    message.textContent =
      "Your wallet password must contain at least 12 characters.";
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = "Your passwords do not match.";
    return;
  }

  finishButton.disabled = true;
  finishButton.textContent = "Securing wallet...";
  message.textContent = "";

  try {
    await saveWallet(
  currentWallet.mnemonic,
  password,
  accountId
);

// Tell the server wallet setup is complete
const response = await fetch("/api/wallet/complete-setup", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({})
});

const result = await response.json();

if (!response.ok || !result.success) {
  throw new Error(
    result.message || "Unable to complete wallet setup."
  );
}

currentWallet = null;

    phraseGrid.replaceChildren();
    confirmationGrid.replaceChildren();

    passwordInput.value = "";
    confirmPasswordInput.value = "";

    phraseSaved.checked = false;

    showStep(completeStep);

  } catch (error) {
    message.textContent = error.message;

  } finally {
    finishButton.disabled = false;
    finishButton.textContent = "Secure my wallet";
  }
});
