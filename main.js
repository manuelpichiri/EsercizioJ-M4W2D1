const inputValue = document.querySelector(".input-text");

const apiKey = "PHDIiBk6z3ERLaZeTYZiRz1vIO7FOUq5srUkkzieWSbYjnNUcwA16qaK";

const getPicture = async () => {
  try {
    const value = inputValue.value;
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${value}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: apiKey,
        },
      }
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Errore nella fetch:", error);
  }
};

const buttonSearch = document.querySelector(".button");

const cardContainer = document.querySelector(".card-container");

const cardElement = (photo) => {
  const card = document.createElement("div");
  card.classList.add("card");

  const titlteCard = document.createElement("h5");
  titlteCard.textContent = "Photographer: " + photo.photographer;
  titlteCard.classList.add("card-title");

  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img-top", "img-height");
  cardImg.src = photo.src.medium;

  card.append(cardImg, titlteCard);
  cardContainer.appendChild(card);
};

const buttonEvent = (buttonSearch) => {
  buttonSearch.addEventListener("click", async () => {
    cardContainer.innerHTML = "";
    event.preventDefault();
    try {
      const pictures = await getPicture();
      pictures.photos.forEach((picture) => {
        cardElement(picture);
      });
    } catch (error) {
      console.log(error.message);
    }
  });
};

//window.innerWith nell'evento"resize"
//un evento classe per ogni evento quindi il bottono dev'essere diverso con un'altra classe

/*window.addEventListener("resize", () => {
  let mediaQuery = window.innerWidth;

  if (mediaQuery <= 518) {
    if (!divMobile.contains(formMobile)) {
      formMobile.append(inputValue, buttonSearch);
      divUnderNav.appendChild(formMobile);
      divMobile.appendChild(divUnderNav);
    }
  } else {
  }
});*/

buttonEvent(buttonSearch);
