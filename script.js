document.addEventListener('DOMContentLoaded', () => {
  const CORRECT_PASSWORD = '3005';
  let currentPassword = '';

  // --- Get Screen Elements ---
  const screen1 = document.getElementById('screen1');
  const screen2 = document.getElementById('screen2');

  // --- Get Password Screen Elements ---
  const passwordDisplay = document.getElementById('password-display');
  const keypad = document.getElementById('keypad');
  const errorMessage = document.getElementById('error-message');

  // --- Get Screen 2 Buttons ---
  const btnAboutYou = document.getElementById('btn-about-you');
  const btnToYou = document.getElementById('btn-to-you');
  const btnWouldYou = document.getElementById('btn-would-you');

  // --- Get Popup Elements ---
  const popupOverlay = document.getElementById('popup-overlay');
  const popupContent = document.getElementById('popup-content');
  const closePopupBtn = document.getElementById('close-popup-btn');
  const popupBox = document.getElementById('popup-box'); // Get the popup window itself

  // --- Function to show a screen ---
  function showScreen(screenToShow, screenToHide = null) {
    if (screenToHide) {
      screenToHide.classList.remove('fade-in');
      screenToHide.classList.add('fade-out');
      setTimeout(() => {
        screenToHide.classList.add('hidden-screen');
        screenToShow.classList.remove('hidden-screen');
        screenToShow.classList.remove('fade-out');
        screenToShow.classList.add('fade-in');
      }, 500); // Match CSS transition duration
    } else {
      screenToShow.classList.remove('hidden-screen');
      screenToShow.classList.remove('fade-out');
      screenToShow.classList.add('fade-in');
    }
  }

  // --- Keypad Logic ---
  keypad.addEventListener('click', (event) => {
    const button = event.target.closest('.keypad-button');
    if (!button) return;

    const key = button.dataset.key;
    if (!key) return;

    errorMessage.textContent = '';

    if (key === 'clear') {
      currentPassword = '';
    } else if (key === 'enter') {
      if (currentPassword === CORRECT_PASSWORD) {
        showScreen(screen2, screen1);
      } else {
        // --- START: Wrong Password Logic ---

        // 1. Clear the error message paragraph
        errorMessage.textContent = '';

        // 2. Show error message in the input bar
        passwordDisplay.value = 'WRONG! How dare you?';

        // 3. Add error styling (make the text red AND smaller)
        passwordDisplay.classList.remove(
          'text-pink-800',
          'font-mono',
          'text-3xl'
        ); // REMOVE text-3xl
        passwordDisplay.classList.add('text-red-500', 'font-bold', 'text-xl'); // ADD text-xl

        // 4. Clear the internal password
        currentPassword = '';

        // 5. Set a timeout to revert
        setTimeout(() => {
          // Revert styling
          passwordDisplay.classList.add(
            'text-pink-800',
            'font-mono',
            'text-3xl'
          ); // ADD text-3xl back
          passwordDisplay.classList.remove(
            'text-red-500',
            'font-bold',
            'text-xl'
          ); // REMOVE text-xl

          // Revert text using the updatePasswordDisplay function
          updatePasswordDisplay(); // This will set it to '----'
        }, 1000); // 1000ms = 1 second

        // Stop the function here so updatePasswordDisplay() isn't called immediately
        return;
        // --- END: Wrong Password Logic ---
      }
    } else if (currentPassword.length < 4) {
      currentPassword += key;
    }
    updatePasswordDisplay();
  });

  function updatePasswordDisplay() {
    let display = currentPassword.padEnd(4, '-');
    passwordDisplay.value = display;
  }

  // --- Popup Functions ---
  function openPopup(contentHtml) {
    popupContent.innerHTML = contentHtml;
    popupOverlay.classList.remove('hidden');
    setTimeout(() => {
      popupBox.classList.remove('scale-95', 'opacity-0');
      popupBox.classList.add('scale-100', 'opacity-100');
    }, 10);
  }

  function closePopup() {
    popupBox.classList.remove('scale-100', 'opacity-100');
    popupBox.classList.add('scale-95', 'opacity-0');

    setTimeout(() => {
      popupOverlay.classList.add('hidden');
      popupContent.innerHTML = '';
    }, 300);
  }

  closePopupBtn.addEventListener('click', closePopup);
  popupOverlay.addEventListener('click', (event) => {
    if (event.target === popupOverlay) {
      closePopup();
    }
  });

  // --- Content for Popups ---

  // About You Content
  btnAboutYou.addEventListener('click', () => {
    const aboutYouHtml = `
            <h2 id="popup-title" class="text-3xl font-bold text-pink-700 mb-6 text-center">My sweetie pie!</h2>
            <div class="flex flex-col md:flex-row items-center md:items-stretch gap-6"> 
                <div class="w-full md:w-1/2 flex justify-center items-center"> 
                    <img src="./assets/IMG_3726.JPG" alt="Her picture" class="about-you-image shadow-lg rounded-lg w-full h-auto object-cover max-h-[400px]">
                </div>
                <div class="w-full md:w-1/2 text-base leading-relaxed text-pink-800 text-center md:text-left flex flex-col justify-center"> 
                    <p class="mb-3">
                        You are the most strong headed, stubborn, short-tempered person i have ever seen in my entire life!
                    </p>
                    <p class="mb-3">
                        But at the same time, you are the sweetest, kindest person, with more empathy for others than anyone I know, especially for those who are less fortunate. I have never seen someone pay such close attention, let alone take action, when they see an animal get hurt or simply in distress.
                    </p>
                    <p class="mb-3">
                        You're also the most realistic person, despite having been raised like a princess. In spite of that, you still took a leap of faith in me, someone who is definitely have a lot of problems and for that, I am forever grateful.
                    </S>
                    <p>
                        And even though you don't always show me your feelings, you still make me feel completely confident that you love me more than anyone else.
                    </p>
                </div>
            </div>
        `;
    openPopup(aboutYouHtml);
  });

  // To You Content
  btnToYou.addEventListener('click', () => {
    const letterPreviewHtml = `
            <h2 id="popup-title" class="text-3xl font-bold text-pink-700 mb-6 text-center">A Special Letter for You!</h2>
            <div class="flex flex-col items-center gap-6">
                <img src="./assets/envelope.jpg" alt="Letter preview" class="rounded-xl shadow-lg object-cover w-[300px] h-[225px]">
                <p class="text-pink-800 text-lg text-center">This letter holds my heartfelt birthday wishes for you. Click 'Open' to read it!</p>
                <button id="open-letter-btn" class="bg-pink-600 text-white py-3 px-8 rounded-xl text-xl font-semibold hover:bg-pink-700 transition shadow-lg">
                    Open
                </button>
            </div>
        `;

    const birthdayMessageHtml = `
            <h2 id="popup-title" class="font-handwritten text-3xl font-bold text-pink-700 mb-6 text-center">Happy birthday, My Sweet Daisy Heart!</h2>
            <!-- 
              FIX: Added .font-handwritten and increased font size for readability 
            -->
            <div class="font-handwritten text-xl md:text-2xl leading-relaxed text-pink-800 space-y-6">
                <p>
                    Yes I know today is not officially your birthday yet, but why wait right? In case we couldn't spend time together on November 10th. But I hope we can though. Even if we can't, there's next year and the years after anw 😉
                </p>
                <p>
                    I want to tell you that everyday with you is a blessing filled with laughter, joy, and a love that grows stronger with each passing second. You light up my whole world, giving it meaning.
                </p>
                <p>
                    I hope this day brings you as much happiness as you bring into my life. May it be filled with everything you want, surrounded by love and warmth and me 😉 You deserve all the best things this world has to offer, today and always.
                </p>
                <p>
                    Thank you for being you, and thank you for coming into my life. I love you with all my heart and everything I am.
                </p>
                <p class="text-right font-semibold">
                    With all my love,<br>
                    Your Noah
                </p>
            </div>
        `;

    openPopup(letterPreviewHtml);

    setTimeout(() => {
      const openLetterBtn = document.getElementById('open-letter-btn');
      if (openLetterBtn) {
        openLetterBtn.addEventListener('click', () => {
          popupContent.innerHTML = birthdayMessageHtml;
        });
      }
    }, 100);
  });

  // Would You Content
  btnWouldYou.addEventListener('click', () => {
    const wouldYouHtml = `
            <h2 id="popup-title" class="text-3xl font-bold text-pink-700 mb-6 text-center">Would You...</h2>
            <div class="space-y-4">
                
                <!-- Card 1 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/eat.jpg" alt="Date step 1" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">First fill your little tummy</h3>
                        <p class="text-pink-800 text-sm md:text-base">Let's go grab something together, since It's going to rain maybe something indoor perhaps?</p>
                    </div>
                </div>
                
                <!-- Card 2 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/groceries.jpg" alt="Date step 2" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">Then go get some groceries</h3>
                        <p class="text-pink-800 text-sm md:text-base">After your tummy is full, let's take a walk and get groceries together.</p>
                    </div>
                </div>
                
                <!-- Card 3 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/lagom.jpg" alt="Date step 3" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">Little rest</h3>
                        <p class="text-pink-800 text-sm md:text-base">Time for some of our private moments hehe 😉 and, ofc, rest too 🤷🏻‍♂️.</p>
                    </div>
                </div>
                
                <!-- Card 4 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/pezzi.png" alt="Date step 4" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">Dinner time!</h3>
                        <p class="text-pink-800 text-sm md:text-base">PEZZI! Honestly, I've been planning to go here since the first time you mentioned it. Even if you want to go anywhere else instead, I'm down!</p>
                    </div>
                </div>
                
                <!-- Card 5 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/concert.jpg" alt="Date step 5" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">Concert of Childhood Memories</h3>
                        <p class="text-pink-800 text-sm md:text-base">YES! The time we've been waiting for so long! We'll be throwing on our matching fits and enjoying our time together!</p>
                    </div>
                </div>

                <!-- Card 6 -->
                <div class="flex items-center gap-4 bg-pink-50 p-4 rounded-xl shadow-md">
                    <img src="./assets/netflix.jpg" alt="Date step 5" class="card-image w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg md:text-xl text-pink-700 mb-1">Night time!</h3>
                        <p class->"text-pink-800 text-sm md:text-base">We can either go driving around together and enjoy the fall breeze, or have a movie night! Your choice, honey!</p>
                    </div>
                </div>
            </div>
        `;
    openPopup(wouldYouHtml);
  });

  // Initialize display
  updatePasswordDisplay();
});
