document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("popup");
  const popupTitle = document.getElementById("popup-title");
  const closeBtn = document.getElementById("popup-close");
  const regions = document.querySelectorAll(".hint");

  regions.forEach((region) => {
    region.addEventListener("click", function (event) {
      let name = region.textContent.trim();
      if (!name) {
        name = region.id;
      }

      popupTitle.textContent = name;
      popup.style.left = event.pageX + "px";
      popup.style.top = event.pageY - 50 + "px";
      popup.style.display = "block";
    });
  });
  closeBtn.addEventListener("click", function () {
    popup.style.display = "none";
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const colors = [
    "#e74c3c",
    "#27ae60",
    "#2980b9",
    "#f1c40f",
    "#9b59b6",
    "#e67e22",
    "#16a085",
    "#34495e",
    "#1abc9c",
    "#2ecc71",
    "#d35400",
    "#7f8c8d",
    "#c0392b",
    "#8e44ad",
    "#f39c12",
  ];
  function adjustColor(color, amount) {
    let usePound = false;
    if (color[0] == "#") {
      color = color.slice(1);
      usePound = true;
    }
    let num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00ff) + amount;
    let b = (num & 0x0000ff) + amount;
    r = Math.min(255, Math.max(0, r));
    g = Math.min(255, Math.max(0, g));
    b = Math.min(255, Math.max(0, b));
    return (
      (usePound ? "#" : "") +
      ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
    );
  }

  const regions = document.querySelectorAll("a.hint path");

  regions.forEach((path, index) => {
    let colorIndex = index % colors.length;
    if (index > 0 && colorIndex === (index - 1) % colors.length) {
      colorIndex = (colorIndex + 1) % colors.length;
    }

    const baseColor = colors[colorIndex];
    const hoverColor = adjustColor(baseColor, -40);

    path.setAttribute("fill", baseColor);

    path.addEventListener("mouseenter", () =>
      path.setAttribute("fill", hoverColor)
    );
    path.addEventListener("mouseleave", () =>
      path.setAttribute("fill", baseColor)
    );
  });
});
