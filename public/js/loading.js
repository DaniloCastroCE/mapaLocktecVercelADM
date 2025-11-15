class Loading {
  constructor() {
    this.loading = document.querySelector(".loading");
    this.setTime = null;
  }

  show() {
    console.log("Show Loading . . .");
    this.loading.classList.remove("loading-none");
    if (this.setTime) clearTimeout(this.setTime);
    this.setTime = setTimeout(() => {
      this.loading.style.opacity = "1";
    }, 100);
  }

  hidden() {
    this.loading.style.opacity = "0";
    if (this.setTime) clearTimeout(this.setTime);
    this.setTime = setTimeout(() => {
      this.loading.classList.add("loading-none");
    }, 1000);
    console.log("Hidden Loading.");
  }
}
