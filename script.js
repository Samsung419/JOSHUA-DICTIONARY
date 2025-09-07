function enterApp() {
    document.querySelector(".landing").classList.add("hidden");
    document.querySelector("#appSection").classList.remove("hidden");
  }
  
  async function searchWord() {
    const word = document.getElementById("wordInput").value.trim();
    const resultDiv = document.getElementById("result");
  
    if (!word) {
      resultDiv.innerHTML = "<p>Please enter a word.</p>";
      return;
    }
  
    resultDiv.innerHTML = "<p>Loading...</p>";
  
    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      if (!response.ok) throw new Error("Word not found");
  
      const data = await response.json();
      const wordData = data[0];
  
      const phonetic = wordData.phonetic ||
                       (wordData.phonetics.find(p => p.text)?.text) ||
                       "No phonetic available";
  
      const audioSrc = wordData.phonetics.find(p => p.audio)?.audio || "";
  
      let definitionsHTML = "";
      wordData.meanings.forEach(meaning => {
        meaning.definitions.forEach(def => {
          definitionsHTML += `
            <div class="definition">
              <p><strong>${meaning.partOfSpeech}:</strong> ${def.definition}</p>
              <p class="example">${def.example ? "💡 " + def.example : ""}</p>
            </div>
          `;
        });
      });
  
      resultDiv.innerHTML = `
        <p class="word">${wordData.word}</p>
        <p class="phonetic">/${phonetic}/</p>
        ${audioSrc ? `<button onclick="playAudio('${audioSrc}')">🔊 Play Pronunciation</button>` : "<p>No audio available</p>"}
        <h3>Definitions:</h3>
        ${definitionsHTML}
      `;
    } catch (error) {
      resultDiv.innerHTML = `<p>❌ ${error.message}</p>`;
    }
  }
  
  function playAudio(src) {
    const audio = new Audio(src);
    audio.play();
  }
  
  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
  }
  