document.addEventListener("DOMContentLoaded", () => {

  const loadHTML = (filePath, targetId, callback) => {
    fetch(filePath)
      .then(res => res.text())
      .then(html => {
        const container = document.getElementById(targetId);
        container.innerHTML = html;

        // Fix relative paths
        container.querySelectorAll('a[href]').forEach(link => {
          const href = link.getAttribute('href');
          if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('/')) return;
          link.setAttribute('href', '/' + href);
        });

        container.querySelectorAll('img[src]').forEach(img => {
          const src = img.getAttribute('src');
          if (!src || src.startsWith('http') || src.startsWith('/')) return;
          img.setAttribute('src', '/' + src);
        });

        if (callback) callback(); // 🔥 IMPORTANT
      })
      .catch(err => console.error(targetId + " load error:", err));
  };

  // ======================
  // HEADER LOAD + MENU JS
  // ======================
  loadHTML("/header.html", "header", initMenu);

  // FOOTER
  loadHTML("/footer.html", "footer");

  // ======================
  // MENU FUNCTIONS
  // ======================
  function initMenu() {

    const menu = document.querySelector(".menu");
    const trigger = document.querySelector(".mobile-menu-trigger");
    const overlay = document.querySelector(".menu-overlay");

    if (!menu || !trigger || !overlay) return;

    function toggleMenu() {
      menu.classList.toggle("active");
      trigger.classList.toggle("active");
      overlay.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    }

    trigger.addEventListener("click", toggleMenu);
    overlay.addEventListener("click", toggleMenu);

    // SUBMENU (MOBILE)
    document.querySelectorAll(".submenu-toggle").forEach(toggle => {
  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    this.closest(".menu-item-has-children").classList.toggle("active");
  });
});

  }

});

// popup
function opencontactPopup(){
  document.getElementById("contactPopup").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closecontactPopup(){
  document.getElementById("contactPopup").style.display = "none";
  document.body.style.overflow = "";
}
document.getElementById("contactPopup").addEventListener("click",function(e){
  if(e.target === this){
    closecontactPopup();
  }
});

// end popup
// accordin
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".icon");

    question.addEventListener("click", () => {
      faqItems.forEach(i => {
        const ans = i.querySelector(".faq-answer");
        const ic = i.querySelector(".icon");

        if (i !== item) {
          ans.style.height = 0;
          ic.textContent = "+";
          i.classList.remove("active");
        }
      });

      if (item.classList.contains("active")) {
        answer.style.height = 0;
        icon.textContent = "+";
        item.classList.remove("active");
      } else {
        answer.style.height = answer.scrollHeight + "px";
        icon.textContent = "−";
        item.classList.add("active");
      }
    });
  });
  // tabs
  
  // // popup
  document.querySelectorAll('.track').forEach(track => {
  track.innerHTML += track.innerHTML;
  track.innerHTML += track.innerHTML; // double clone = NO GAP
});
  