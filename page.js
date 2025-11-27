function myFunction() {
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
      x.className += " responsive";
    } else {
      x.className = "topnav";
    }
  }
// Connect MetaMask Wallet
async function connectWallet() {
    if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        document.getElementById("walletAddress").innerText = "Wallet Connected: " + accounts[0];
    } else {
        alert("Please install MetaMask!");
    }
}
// Using Web Crypto API for Secure Encryption

// Generate a random 32-byte key (should be stored securely)
const key = crypto.getRandomValues(new Uint8Array(32));

// Function to encrypt a file
async function encryptFile() {
    const fileInput = document.getElementById("fileInput").files[0];
    if (!fileInput) return alert("Select a file to encrypt!");

    const nonce = crypto.getRandomValues(new Uint8Array(24)); // 24-byte nonce
    const fileData = await fileInput.arrayBuffer();
    
    const algorithm = { name: "AES-GCM", iv: nonce };
    const cryptoKey = await crypto.subtle.importKey("raw", key, algorithm, false, ["encrypt"]);

    const encryptedData = await crypto.subtle.encrypt(algorithm, cryptoKey, fileData);

    // Combine nonce + encrypted data
    const combined = new Uint8Array(nonce.length + encryptedData.byteLength);
    combined.set(nonce);
    combined.set(new Uint8Array(encryptedData), nonce.length);

    // Download encrypted file
    downloadFile(combined, "encrypted_file.enc");
}

// Function to decrypt a file
async function decryptFile() {
    const fileInput = document.getElementById("encryptedFileInput").files[0];
    if (!fileInput) return alert("Select an encrypted file to decrypt!");

    const fileData = await fileInput.arrayBuffer();
    const nonce = fileData.slice(0, 24); // Extract nonce
    const encryptedContent = fileData.slice(24);

    const algorithm = { name: "AES-GCM", iv: new Uint8Array(nonce) };
    const cryptoKey = await crypto.subtle.importKey("raw", key, algorithm, false, ["decrypt"]);

    try {
        const decryptedData = await crypto.subtle.decrypt(algorithm, cryptoKey, encryptedContent);
        downloadFile(decryptedData, "decrypted_file.txt");
    } catch (error) {
        alert("Decryption failed! Invalid file or key.");
    }
}

// Function to trigger file download
function downloadFile(data, filename) {
    const blob = new Blob([data]);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

