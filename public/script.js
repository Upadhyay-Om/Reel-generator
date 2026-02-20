// ─── DOM References ─────────────────────────────────────────────────────────
const topicInput = document.getElementById("topicInput");
const generateBtn = document.getElementById("generateBtn");
const loader = document.getElementById("loader");
const output = document.getElementById("output");
const resultText = document.getElementById("resultText");
const copyBtn = document.getElementById("copyBtn");
const errorBox = document.getElementById("error");

// ─── Helper: show / hide elements ───────────────────────────────────────────
function show(el) {
  el.classList.remove("hidden");
}
function hide(el) {
  el.classList.add("hidden");
}

// ─── Generate script ────────────────────────────────────────────────────────
generateBtn.addEventListener("click", async () => {
  const topic = topicInput.value.trim();

  // Validate
  if (!topic) {
    showError("Please enter a topic first!");
    return;
  }

  // Reset UI
  hide(output);
  hide(errorBox);
  show(loader);
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating…";

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    // Show result
    resultText.textContent = data.result;
    show(output);
  } catch (err) {
    showError(err.message || "Something went wrong. Please try again.");
  } finally {
    hide(loader);
    generateBtn.disabled = false;
    generateBtn.textContent = "✨ Generate Script";
  }
});

// ─── Copy to clipboard ─────────────────────────────────────────────────────
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(resultText.textContent);
    copyBtn.textContent = "✅ Copied!";
    setTimeout(() => {
      copyBtn.textContent = "📋 Copy";
    }, 2000);
  } catch {
    showError("Could not copy text.");
  }
});

// ─── Allow Enter key to trigger generate ────────────────────────────────────
topicInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    generateBtn.click();
  }
});

// ─── Show error message ─────────────────────────────────────────────────────
function showError(msg) {
  errorBox.textContent = msg;
  show(errorBox);
}
