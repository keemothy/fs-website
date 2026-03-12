const like_button = document.getElementById("like-button");
let isLiked = false;

like_button.addEventListener("click", () => {
  if (isLiked) {
    isLiked = false;
    console.log("unliked");
    like_button.textContent = "♡";
  } else {
    isLiked = true;
    console.log("liked");
    like_button.textContent = "♥︎";
  }
});
