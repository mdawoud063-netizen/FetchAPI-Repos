//! Main Variables
let theInput = document.querySelector(".get-repos input");
let getBtn = document.querySelector(".get-btn");
let reposData = document.querySelector(".show-data");

//? When The Button clicked
getBtn.onclick = function () {
  getRepos();
};

//? Function Get Repos
function getRepos() {
  //* When The Input is Empty
  if (theInput.value === "") {
    //* If Input Value is Empty
    reposData.innerHTML = "<span>Please, Write The Github username</span>";
  } else {
    //* Browse The Repos of The User
    fetch(`https://api.github.com/users/${theInput.value}/repos`)
      .then((rs) => {
        return rs.json();
      })
      .then((d) => {
        //* Empty The Container
        reposData.innerHTML = "";

        //* Loop on Repos
        d.forEach((e) => {
          //* Create Main Div Element
          let mainDiv = document.createElement("div");

          //* Create Repo Name Text Node
          let repoName = document.createTextNode(e.name);

          //* Append The Text To The Main Div
          mainDiv.appendChild(repoName);

          //* Get The Repo URL
          let theUrl = document.createElement("a");

          //* Create The Rpo URL Text
          let theUrlText = document.createTextNode("Visit");

          //* Append The URL Text To The URL
          theUrl.appendChild(theUrlText);

          //* Add The HREF
          theUrl.href = `https://github.com/${theInput.value}/${e.name}`;

          //* Open Link is a New Tab
          theUrl.setAttribute("target", "_blank");

          //* Append The URL To The Main Div
          mainDiv.appendChild(theUrl);

          //* Create Stars Span
          let starsSpan = document.createElement("span");

          //* Create The Stars Count Text
          let starsText = document.createTextNode(
            `Stars ${e.stargazers_count}`,
          );

          //* Add Stars Count Text To The Stars Span
          starsSpan.appendChild(starsText);

          //* Append Stars Count Span To The Main Div
          mainDiv.appendChild(starsSpan);

          //* Add Class On Main Div
          mainDiv.className = "repo-box";

          //* Append The Main Div To The Container
          reposData.appendChild(mainDiv);
        });
      });
  }
}
