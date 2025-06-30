// Mapping of letter IDs to their corresponding sound file paths
const soundFiles = {
    'singing-a': 'sound-a.mp3',
    'singing-b': 'sound-b.mp3',
    'singing-c': 'sound-c.mp3',
    'singing-d': 'sound-d.mp3',
    'singing-e': 'sound-e.mp3',
    'singing-f': 'sound-f.mp3',
    'singing-g': 'sound-g.mp3',
    'singing-h': 'sound-h.mp3',
    'singing-i': 'sound-i.mp3',
    'singing-j': 'sound-j.mp3',
    'singing-k': 'sound-k.mp3',
    'singing-l': 'sound-l.mp3',
    'singing-m': 'sound-m.mp3',
    'singing-n': 'sound-n.mp3',
    'singing-o': 'sound-o.mp3',
    'singing-p': 'sound-p.mp3',
    'singing-q': 'sound-q.mp3',
    'singing-r': 'sound-r.mp3',
    'singing-s': 'sound-s.mp3',
    'singing-t': 'sound-t.mp3', // T will explode
    'singing-u': 'sound-u.mp3',
    'singing-v': 'sound-v.mp3',
    'singing-w': 'sound-w.mp3',
    'singing-x': 'sound-x.mp3',
    'singing-y': 'sound-y.mp3',
    'singing-z': 'sound-z.mp3', // Z is a trigger
    // Hebrew character sounds (for letters mode)
    'singing-hebrew-aleph': 'sound-hebrew-aleph.mp3',
    'singing-hebrew-bet': 'sound-hebrew-bet.mp3',
    'singing-hebrew-gimel': 'sound-hebrew-gimel.mp3',
    'singing-hebrew-dalet': 'sound-hebrew-dalet.mp3',
    'singing-hebrew-he': 'sound-hebrew-he.mp3',
    'singing-hebrew-vav': 'sound-hebrew-vav.mp3',
    'singing-hebrew-zayin': 'sound-hebrew-zayin.mp3',
    'singing-hebrew-het': 'sound-hebrew-het.mp3',
    'singing-hebrew-tet': 'sound-hebrew-tet.mp3',
    'singing-hebrew-yod': 'sound-hebrew-yod.mp3',
    'singing-hebrew-kaf': 'sound-hebrew-kaf.mp3',
    'singing-hebrew-lamed': 'sound-hebrew-lamed.mp3',
    'singing-hebrew-mem': 'sound-hebrew-mem.mp3',
    'singing-hebrew-nun': 'sound-hebrew-nun.mp3',
    'singing-hebrew-samekh': 'sound-hebrew-samekh.mp3',
    'singing-hebrew-ayin': 'sound-hebrew-ayin.mp3',
    'singing-hebrew-pe': 'sound-hebrew-pe.mp3',
    'singing-hebrew-tsadi': 'sound-hebrew-tsadi.mp3',
    'singing-hebrew-qof': 'sound-hebrew-qof.mp3',
    'singing-hebrew-resh': 'sound-hebrew-resh.mp3',
    'singing-hebrew-shin': 'sound-hebrew-shin.mp3',
    'singing-hebrew-tav': 'sound-hebrew-tav.mp3',
    // Arabic character sounds (for letters mode)
    'singing-arabic-alif': 'sound-arabic-alif.mp3',
    'singing-arabic-ba': 'sound-arabic-ba.mp3',
    'singing-arabic-ta': 'sound-arabic-ta.mp3',
    'singing-arabic-tha': 'sound-arabic-tha.mp3',
    'singing-arabic-jeem': 'sound-arabic-jeem.mp3',
    'singing-arabic-hha': 'sound-arabic-hha.mp3',
    'singing-arabic-kha': 'sound-arabic-kha.mp3',
    'singing-arabic-dal': 'sound-arabic-dal.mp3',
    'singing-arabic-dhal': 'sound-arabic-dhal.mp3',
    'singing-arabic-ra': 'sound-arabic-ra.mp3',
    'singing-arabic-zay': 'sound-arabic-zay.mp3',
    'singing-arabic-seen': 'sound-arabic-seen.mp3',
    'singing-arabic-sheen': 'sound-arabic-sheen.mp3',
    'singing-arabic-sad': 'sound-arabic-sad.mp3',
    'singing-arabic-dad': 'sound-arabic-dad.mp3',
    'singing-arabic-taa': 'sound-arabic-taa.mp3',
    'singing-arabic-zha': 'sound-arabic-zha.mp3',
    'singing-arabic-ain': 'sound-arabic-ain.mp3',
    'singing-arabic-ghain': 'sound-arabic-ghain.mp3',
    'singing-arabic-fa': 'sound-arabic-fa.mp3',
    'singing-arabic-qaf': 'sound-arabic-qaf.mp3',
    'singing-arabic-kaf': 'sound-arabic-kaf.mp3',
    'singing-arabic-lam': 'sound-arabic-lam.mp3',
    'singing-arabic-meem': 'sound-arabic-meem.mp3',
    'singing-arabic-noon': 'sound-arabic-noon.mp3',
    'singing-arabic-ha': 'sound-arabic-ha.mp3',
    'singing-arabic-waw': 'sound-arabic-waw.mp3',
    'singing-arabic-ya': 'sound-arabic-ya.mp3',
    'singing-0': 'sound-0.mp3',
    'singing-1': 'sound-1.mp3',
    'singing-2': 'sound-2.mp3',
    'singing-3': 'sound-3.mp3',
    'singing-4': 'sound-4.mp3',
    'singing-5': 'sound-5.mp3',
    'singing-6': 'sound-6.mp3',
    'singing-7': 'sound-7.mp3',
    'singing-8': 'sound-8.mp3',
    'singing-9': 'sound-9.mp3', // 9 is a trigger
    // Symbol sounds
    'singing-symbol-exclamation': 'sound-symbol-exclamation.mp3', // Scary sound for '!'
    'singing-symbol-at': 'sound-symbol-at.mp3', // @ plays sound, no longer triggers GeoGlitch mode
    'singing-symbol-hash': 'sound-symbol-hash.mp3', // # will explode
    'singing-symbol-dollar': 'sound-symbol-dollar.mp3',
    'singing-symbol-percent': 'sound-symbol-percent.mp3',
    'singing-symbol-caret': 'sound-symbol-caret.mp3',
    'singing-symbol-ampersand': 'sound-symbol-ampersand.mp3', // & is a trigger AND should play sound - No longer a trigger
    'singing-symbol-star': 'sound-symbol-star.mp3', // Disorienting sound for '*'
    // Additional symbol sounds
    'singing-symbol-open-paren': 'sound-symbol-open-paren.mp3',
    'singing-symbol-close-paren': 'sound-symbol-close-paren.mp3',
    'singing-symbol-minus': 'sound-symbol-minus.mp3',
    'singing-symbol-underscore': 'sound-symbol-underscore.mp3',
    'singing-symbol-equals': 'sound-symbol-equals.mp3',
    'singing-symbol-plus': 'sound-symbol-plus.mp3',
    'singing-symbol-open-bracket': 'sound-symbol-open-bracket.mp3',
    'singing-symbol-close-bracket': 'sound-symbol-close-bracket.mp3',
    'singing-symbol-open-brace': 'sound-symbol-open-brace.mp3',
    'singing-symbol-close-brace': 'sound-symbol-close-brace.mp3',
    'singing-symbol-backslash': 'sound-symbol-backslash.mp3',
    'singing-symbol-pipe': 'sound-symbol-pipe.mp3', // Scary sound for '|'
    'singing-symbol-semicolon': 'sound-symbol-semicolon.mp3',
    'singing-symbol-colon': 'sound-symbol-colon.mp3',
    'singing-symbol-apostrophe': 'sound-symbol-apostrophe.mp3',
    'singing-symbol-quote': 'sound-symbol-quote.mp3',
    'singing-symbol-comma': 'sound-symbol-comma.mp3',
    'singing-symbol-less-than': 'sound-symbol-less-than.mp3',
    'singing-symbol-period': 'sound-symbol-period.mp3',
    'singing-symbol-greater-than': 'sound-symbol-greater-than.mp3',
    'singing-symbol-slash': 'sound-symbol-slash.mp3',
    'singing-symbol-question': 'sound-symbol-question.mp3', // ? is no longer the trigger for Greek mode transition back
    // Unused character sounds (for 'unused' mode) - Note: Wynn sound file doesn't exist yet, but mapping is here
    'singing-wynn': 'sound-wynn.mp3', // Need to add sound-wynn.mp3
    'singing-thorn': 'sound-thorn.mp3', // Need to add sound-thorn.mp3
    'singing-eth': 'sound-eth.mp3', // Need to add sound-eth.mp3
    'singing-ae': 'sound-ae.mp3', // Need to add sound-ae.mp3
    // Greek character sounds (for 'greek' mode)
    'singing-greek-alpha': 'asset_sound-greek-alpha.mp3',
    'singing-greek-beta': 'asset_sound-greek-beta.mp3',
    'singing-greek-gamma': 'asset_sound-greek-gamma.mp3',
    'singing-greek-delta': 'asset_sound-greek-delta.mp3',
    'singing-greek-epsilon': 'asset_sound-greek-epsilon.mp3',
    'singing-greek-zeta': 'asset_sound-greek-zeta.mp3',
    'singing-greek-eta': 'asset_sound-greek-eta.mp3',
    'singing-greek-theta': 'asset_sound-greek-theta.mp3',
    'singing-greek-iota': 'asset_sound-greek-iota.mp3',
    'singing-greek-kappa': 'asset_sound-greek-kappa.mp3',
    'singing-greek-lambda': 'asset_sound-greek-lambda.mp3',
    'singing-greek-mu': 'asset_sound-greek-mu.mp3',
    'singing-greek-nu': 'asset_sound-greek-nu.mp3',
    'singing-greek-xi': 'asset_sound-greek-xi.mp3',
    'singing-greek-omicron': 'asset_sound-greek-omicron.mp3',
    'singing-greek-pi': 'asset_sound-greek-pi.mp3',
    'singing-greek-rho': 'asset_sound-greek-rho.mp3',
    'singing-greek-sigma': 'asset_sound-greek-sigma.mp3',
    'singing-greek-tau': 'asset_sound-greek-tau.mp3',
    'singing-greek-upsilon': 'asset_sound-greek-upsilon.mp3',
    'singing-greek-phi': 'asset_sound-greek-phi.mp3',
    'singing-greek-chi': 'asset_sound-greek-chi.mp3',
    'singing-greek-psi': 'asset_sound-greek-psi.mp3',
    'singing-greek-omega': 'asset_sound-greek-omega.mp3', // Omega is the new trigger for Phase 1
};

let audioContext = null;
const audioBuffers = {}; // Cache for decoded audio buffers

// Easter Egg word trigger for Unused mode ("wynn")
const easterEggWord = "wynn";
let typedLetters = "";

// Function to ensure AudioContext is created and running
async function getAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        // Attempt to resume context on first user interaction for mobile/auto-play policies
        if (audioContext.state === 'suspended') {
            const resumeAudio = () => {
                audioContext.resume().then(() => {
                    console.log('AudioContext resumed!');
                    // Remove listeners after successful resume
                    document.body.removeEventListener('touchstart', resumeAudio);
                    document.body.removeEventListener('click', resumeAudio);
                }).catch(e => console.error('Error resuming AudioContext:', e));
            };
            // Add event listeners to body for user interaction to resume audio
            // Use { once: true } to remove the listener after it fires once
            document.body.addEventListener('touchstart', resumeAudio, { once: true });
            document.body.addEventListener('click', resumeAudio, { once: true });
        }
    }
    return audioContext;
}

// Function to load and decode an audio file
async function loadAudio(url) {
    if (audioBuffers[url]) {
        return audioBuffers[url]; // Return cached buffer if available
    }

    // Check if the URL exists in the soundFiles mapping
    if (!Object.values(soundFiles).includes(url)) {
         console.warn(`Attempted to load unmapped sound file: ${url}`);
         return null; // Don't attempt to fetch if not mapped
    }

    try {
        const context = await getAudioContext();
        const response = await fetch(url);
        if (!response.ok) {
             console.error(`Failed to fetch audio file: ${url}`, response.statusText);
             return null;
        }
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await context.decodeAudioData(arrayBuffer);
        audioBuffers[url] = audioBuffer; // Cache the decoded buffer
        return audioBuffer;
    } catch (error) {
        console.error(`Error loading audio file ${url}:`, error);
        return null;
    }
}

// Function to play an audio buffer and trigger mouth animation
async function playSound(buffer, letterElement) {
    if (!buffer) {
        console.warn("No audio buffer provided to playSound.");
        return;
    }
    try {
        const context = await getAudioContext();
        if (context.state === 'suspended') {
             console.log("AudioContext is suspended, attempting resume before playing...");
             await context.resume();
             console.log("AudioContext resumed just in time!");
        }

        const source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(context.destination);
        source.start(0); // Play immediately

        // Trigger mouth animation unless it's one of the exploding letters
        const letterId = letterElement.id;
        const isExplodingChar = (letterId === 'singing-t' || letterId === 'singing-symbol-hash');

        if (!isExplodingChar) {
            const mouthElement = letterElement.querySelector('.mouth');
            if (mouthElement) {
                mouthElement.classList.add('mouth-open');
                // Remove class after animation or a reasonable duration (e.g., sound duration if known)
                // For simplicity, let's remove after a fixed short time or when the source ends
                 source.onended = () => {
                     mouthElement.classList.remove('mouth-open');
                 };
                 // Add a fallback timeout in case onended doesn't fire reliably or for very short sounds
                 setTimeout(() => {
                      mouthElement.classList.remove('mouth-open');
                 }, buffer.duration * 1000 + 50); // Slightly longer than sound duration
            }
        }


    } catch (error) {
        console.error("Error playing sound:", error);
    }
}

// Function to create and animate particles
function createParticles(x, y, mode, count = 20, distance = 100, size = 12, duration = 2.5) {
    const particleCount = count + Math.floor(Math.random() * count / 2); // Vary count
    const body = document.body;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        // Add mode class for coloring via CSS
        // If transitioning, use the new mode for particle style
        particle.classList.add(`particle-${mode}`);


        // Position the particle at the click location (centered on the cursor/touch)
        // Using CSS variables for animation origin
        particle.style.setProperty('--start-x', `${x}px`);
        particle.style.setProperty('--start-y', `${y}px`);

        // Random movement direction and distance
        const angle = Math.random() * Math.PI * 2; // Random angle in radians
        const moveDistance = distance * (0.7 + Math.random() * 0.6); // Vary distance
        const endX = moveDistance * Math.cos(angle);
        const endY = moveDistance * Math.sin(angle);

        particle.style.setProperty('--move-x', `${endX}px`);
        particle.style.setProperty('--move-y', `${endY}px`);

        // Random size variation
        const particleSize = size * (0.5 + Math.random()); // Vary size
        particle.style.setProperty('--size', `${particleSize}px`); // Use CSS variable for size

        // Random animation duration and delay
        const animationDuration = duration * (0.8 + Math.random() * 0.4); // Vary duration
        const animationDelay = Math.random() * 0.2; // Delay up to 0.2s for staggered effect

        particle.style.animation = `particle-fade-move ${animationDuration}s ${animationDelay}s ease-out forwards`;

        // Random rotation (only apply if the particle type rotates, e.g., symbols)
         const rotation = Math.random() * 360;
         particle.style.setProperty('--rotate', `${rotation}deg`);


        body.appendChild(particle);

        // Remove particle after animation
        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    }
}

// Add event listeners to all elements with the class 'letter'
document.querySelectorAll('.letter').forEach(letterElement => {
    letterElement.addEventListener('click', async (e) => {
        const letterId = letterElement.id;
        const character = letterElement.textContent.trim(); // Get the actual character

        // Get current mode before potential change
        let currentMode = 'letters'; // Default mode
        if (document.body.classList.contains('mode-numbers')) {
            currentMode = 'numbers';
        } else if (document.body.classList.contains('mode-symbols')) {
            currentMode = 'symbols';
        } else if (document.body.classList.contains('mode-geoglitch')) {
            currentMode = 'geoglitch';
        } else if (document.body.classList.contains('mode-unused')) {
            currentMode = 'unused';
        } else if (document.body.classList.contains('mode-greek')) { // Check for Greek mode
             currentMode = 'greek';
        }


        // Ensure audio context is ready or attempt to resume on click
        await getAudioContext();

        // Get click position for particles (use event.clientX/Y for click, event.touches[0].clientX/Y for touch)
        const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
        const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

        let modeChanged = false;
        let nextMode = currentMode;
        let playStandardSound = true; // Flag to decide if standard sound should play

        // Determine if this is an exploding character (T or #)
        const isExplodingChar = (letterId === 'singing-t' || letterId === 'singing-symbol-hash');


        // --- Mode Transition Logic (Sequenced Phases) ---
        // Sequence: Letters -> Numbers -> Symbols -> Greek -> Letters (reset via Ω)
        if (currentMode === 'letters' && letterId === 'singing-z') { // Letters -(Z)-> Numbers
             nextMode = 'numbers';
             modeChanged = true;
        } else if (currentMode === 'numbers' && letterId === 'singing-9') { // Numbers -(9)-> Symbols
             nextMode = 'symbols';
             modeChanged = true;
        } else if (currentMode === 'symbols' && letterId === 'singing-symbol-question') { // Symbols -(?)-> Greek (Phase 4)
             nextMode = 'greek';
             modeChanged = true;
        } else if (currentMode === 'greek' && letterId === 'singing-greek-omega') { // Greek -(Ω)-> Letters (Reset to Phase 1)
            nextMode = 'letters';
            modeChanged = true;
        }
        // --- Easter Egg 'wynn' logic (only from Letters mode by spelling) ---
        else if (currentMode === 'letters' && easterEggWord.includes(character.toLowerCase())) {
             typedLetters += character.toLowerCase();
             if (typedLetters.endsWith(easterEggWord)) {
                 nextMode = 'unused';
                 modeChanged = true;
                 typedLetters = ""; // Reset after triggering
                 playStandardSound = false; // Don't play the last letter's sound when triggering
             }
             // If it's a letter from 'wynn' but doesn't complete the word, play its standard sound
             // This is handled by the 'else' branch below because modeChanged is false
        } else {
            // If clicked character is not a specific trigger in the correct mode for sequence, reset sequences
            typedLetters = ""; // Reset word sequence if wrong character or mode
            // If it's the '?' symbol in a mode *other* than Symbols (where it triggers Greek)
            // or if it's clicked in Greek mode but isn't Omega (the new Greek -> Letters trigger),
            // it should just play its sound and NOT reset to Letters.
            // The previous logic that made '?' reset in other modes is removed.
        }

        // Load and play sound (unless suppressed by playStandardSound flag, which currently only happens for 'wynn')
        let audioBuffer = null;
        const soundFile = soundFiles[letterId];

        if (playStandardSound && soundFile) {
             audioBuffer = await loadAudio(soundFile);
             if (audioBuffer) {
                 await playSound(audioBuffer, letterElement);
             }
        }
         // Note: We don't need an 'else if (modeChanged)' block here unless a *specific* transition sound is desired

        // Add the 'clicked' class for visual feedback immediately
        letterElement.classList.add('clicked');

        // Remove the 'clicked' class after a short duration,
        // EXCEPT for exploding characters (T, #) which are handled by their CSS animation
        if (!isExplodingChar) {
            // A generic timeout that's long enough for most click animations (approx 400ms)
            setTimeout(() => {
                 letterElement.classList.remove('clicked');
            }, 400);
        }


        // Create particles based on the current mode (or the next mode if changing)
        createParticles(clientX, clientY, modeChanged ? nextMode : currentMode, 20, 100, 12, 2.5);


        if (modeChanged) {
            // Start transition effect
            document.body.classList.add('transitioning-mode'); // For overlay/body effect
            const singingLettersDiv = document.getElementById('singing-letters');
            singingLettersDiv.classList.add('transitioning'); // For the grid effect

            // Delay the actual mode change and display update until the transition effect is underway
            setTimeout(() => {
                // Remove old mode classes
                document.body.classList.remove('mode-letters', 'mode-numbers', 'mode-symbols', 'mode-geoglitch', 'mode-unused', 'mode-greek'); // Ensure all are removed

                // Add the new mode class
                if (nextMode === 'numbers') {
                    document.body.classList.add('mode-numbers');
                } else if (nextMode === 'symbols') {
                    document.body.classList.add('mode-symbols');
                } else if (nextMode === 'greek') { // Add Greek mode
                     document.body.classList.add('mode-greek');
                }
                 else if (nextMode === 'geoglitch') {
                     // GeoGlitch mode is not currently triggered by the sequence.
                     // It remains a distinct possibility if a trigger is added later.
                    document.body.classList.add('mode-geoglitch');
                } else if (nextMode === 'unused') {
                    document.body.classList.add('mode-unused');
                } else {
                    // Default letters mode
                     document.body.classList.add('mode-letters'); // Add letters class explicitly if needed for clarity/styling
                }

                // Update element display for the new mode
                updateElementDisplay();

                 // Allow the grid to fade/scale back in AFTER updating content
                 setTimeout(() => {
                     singingLettersDiv.classList.remove('transitioning');
                 }, 50); // A small delay before revealing the new layout

            }, 300); // Match this delay to the start of the transition animation duration

             // Remove transition effect classes after the animation finishes
            setTimeout(() => {
                document.body.classList.remove('transitioning-mode');
            }, 600); // Match this duration to the total transition animation duration

        } else {
            // If not a mode change, the 'clicked' class and particle effects have already been applied.
            // The timeout for removing 'clicked' is handled above.
        }
    });

    // Add touchstart listener as well for mobile responsiveness
    letterElement.addEventListener('touchstart', async (e) => {
        e.preventDefault(); // Prevent default touch behavior (like scrolling, potential double-tap zoom)
        // Simulate a click event to reuse the click logic
        letterElement.click();
    });

     // Add animationend listener specifically for exploding characters
     // We are removing the element removal here so they just fade out/scale down
     letterElement.addEventListener('animationend', function() {
         if (letterElement.classList.contains('clicked') &&
             (letterElement.id === 'singing-t' || letterElement.id === 'singing-symbol-hash')) {
              // Do nothing here. The CSS animation will handle the final state (opacity 0, scale 0).
              // The element remains in the DOM but is invisible and zero size.
              // If they need to be permanently removed for performance or other reasons,
              // a timeout after the explode animation duration could be added in the click handler.
              // For now, letting CSS handle the final display state.
              letterElement.classList.remove('clicked'); // Ensure clicked class is removed after explode animation
         }
     });
});

// Function to update element display based on body class
function updateElementDisplay() {
    const bodyClassList = document.body.classList;
    const isNumbersMode = bodyClassList.contains('mode-numbers');
    const isSymbolsMode = bodyClassList.contains('mode-symbols');
    const isGeoGlitchMode = bodyClassList.contains('mode-geoglitch'); // Keep this check, though mode might not be triggered yet
    const isUnusedMode = bodyClassList.contains('mode-unused');
    const isGreekMode = bodyClassList.contains('mode-greek'); // Check for Greek mode


    document.querySelectorAll('.letter').forEach(letterElement => {
        const letterId = letterElement.id;
        // Refined check for letters, numbers, and symbols based on ID pattern
        // A letter ID starts with 'singing-' but not 'singing-symbol-' and does not have the 'unused-char' class and not singing-greek-
        const isLetter = letterId.startsWith('singing-') && !letterId.startsWith('singing-symbol-') && !letterId.startsWith('singing-greek-') && !letterId.startsWith('singing-hebrew-') && !letterId.startsWith('singing-arabic-') && isNaN(letterId.slice(-1)); // Exclude numbers

        // A Hebrew character starts with 'singing-hebrew-'
        const isHebrewChar = letterId.startsWith('singing-hebrew-');
        // A Arabic character starts with 'singing-arabic-'
        const isArabicChar = letterId.startsWith('singing-arabic-');
        // A number ID starts with 'singing-' but not 'singing-symbol-' and ends with a digit
        const isNumber = letterId.startsWith('singing-') && !letterId.startsWith('singing-symbol-') && !letterId.startsWith('singing-greek-') && !isNaN(letterId.slice(-1));
        // A symbol ID starts with 'singing-symbol-'
        const isSymbol = letterId.startsWith('singing-symbol-');
        // An Unused character has the 'unused-char' class
        const isUnusedChar = letterElement.classList.contains('unused-char');
        // A Greek character starts with 'singing-greek-'
        const isGreekChar = letterId.startsWith('singing-greek-');


        // Display logic based on mode
        if (isUnusedMode) {
             // Unused mode: Displays only the specific unused characters.
             letterElement.style.display = isUnusedChar ? 'flex' : 'none';
        } else if (isNumbersMode) {
            // Numbers mode
            letterElement.style.display = isNumber ? 'flex' : 'none';
        } else if (isSymbolsMode) {
            // Symbols mode
            letterElement.style.display = isSymbol ? 'flex' : 'none';
        } else if (isGreekMode) {
            // Greek mode
             letterElement.style.display = isGreekChar ? 'flex' : 'none';
        }
         else if (isGeoGlitchMode) {
             // GeoGlitch mode displays ALL characters
             letterElement.style.display = 'flex';
        } else {
            // Default (Letters) mode - also the state after 'Ω' reset
            // In Letters mode, display only letters, Hebrew characters, and Arabic characters
            letterElement.style.display = (isLetter || isHebrewChar || isArabicChar) ? 'flex' : 'none';
        }


        // Adjust grid gap and letter size slightly based on mode
        const singingLettersDiv = document.getElementById('singing-letters');
        if (isUnusedMode) {
            singingLettersDiv.style.gap = '8px'; // Smaller gap
            singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '8vw'); // Reduced font size
        } else if (isNumbersMode) {
            singingLettersDiv.style.gap = '10px'; // Smaller gap
            singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '9vw'); // Reduced font size
             document.body.style.setProperty('--mode-transition-color', 'rgba(255, 0, 0, 0.8)'); // Red tint
        } else if (isSymbolsMode) {
            singingLettersDiv.style.gap = '6px'; // Smaller gap
            singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '5.5vw'); // Reduced font size
             document.body.style.setProperty('--mode-transition-color', 'rgba(0, 255, 0, 0.8)'); // Green tint
        } else if (isGreekMode) { // Greek mode adjustments
             singingLettersDiv.style.gap = '9px'; // Smaller gap
             singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '6.5vw'); // Reduced font size
             document.body.style.setProperty('--mode-transition-color', 'rgba(147, 112, 219, 0.8)'); // Purple tint
        }
         else if (isGeoGlitchMode) {
             singingLettersDiv.style.gap = '8px'; // Smaller gap
             singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '5.5vw'); // Reduced font size
             document.body.style.setProperty('--mode-transition-color', 'rgba(0, 191, 255, 0.8)'); // Cyan tint
        } else {
            // Default letters mode (includes English, Hebrew, Arabic)
            singingLettersDiv.style.gap = '8px'; // Smaller gap for many letters
            singingLettersDiv.querySelectorAll('.letter').forEach(el => el.style.fontSize = '6.5vw'); // Reduced font size
            document.body.style.setProperty('--mode-transition-color', 'rgba(255, 255, 0, 0.8)'); // Yellow tint
        }
    });
}

// Attempt to preload sounds and set up random transforms when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Function to add subtle random position/rotation to letters
    function addRandomTransforms() {
        document.querySelectorAll('.letter').forEach(letterElement => {
            const randomX = (Math.random() - 0.5) * 10; // -5px to +5px
            const randomY = (Math.random() - 0.5) * 10; // -5px to +5px
            const randomRotate = (Math.random() - 0.5) * 6; // -3deg to +3deg
            letterElement.style.setProperty('--random-x', `${randomX}px`);
            letterElement.style.setProperty('--random-y', `${randomY}px`);
            letterElement.style.setProperty('--random-rotate', `${randomRotate}deg`);
        });
    }
    addRandomTransforms(); // Set initial random positions

    // Preload sounds (optional but improves responsiveness after first click)
    async function preloadSounds() {
        // Ensure AudioContext is created, though it might be suspended initially.
        // User interaction will handle resume.
        getAudioContext().catch(e => console.error("Failed initial AudioContext setup:", e));

        console.log("Attempting to preload sounds...");
        // Preload sounds for all *currently mapped* characters
        // Filter out potential missing sounds if assets haven't been created yet
        const soundsToPreload = Object.values(soundFiles).filter(url => url && url !== 'sound-wynn.mp3' && url !== 'sound-thorn.mp3' && url !== 'sound-eth.mp3' && url !== 'sound-ae.mp3'); // Exclude sounds that might not exist yet


        const loadPromises = soundsToPreload.map(url =>
             loadAudio(url).catch(e => console.error(`Failed to preload ${url}:`, e))
        );
        await Promise.all(loadPromises);
        console.log("Preload attempt finished.");
    }
    preloadSounds();

    // Set initial mode class and display (default to letters)
    // Ensure mode-letters is added initially if no other mode is present
     if (!document.body.classList.contains('mode-numbers') &&
         !document.body.classList.contains('mode-symbols') &&
         !document.body.classList.contains('mode-geoglitch') &&
         !document.body.classList.contains('mode-unused') &&
         !document.body.classList.contains('mode-greek')) { // Check for greek mode too
        document.body.classList.add('mode-letters');
    }
    updateElementDisplay();
});