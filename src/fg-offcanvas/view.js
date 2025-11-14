class OffCanvas {
	constructor() {
		this.hamburgerIcon = document.querySelector(".hamburger");
		this.offCanvas = document.querySelector(
			".wp-block-create-block-fg-offcanvas",
		);
		this.links = this.offCanvas.querySelectorAll("a");

		if (this.hamburgerIcon && this.offCanvas) {
			this.events();
		}
	}

	events() {
		this.hamburgerIcon.addEventListener("click", this.toggle.bind(this));

		// hide offcanvas if clicked link is local anchor on home
		this.links?.forEach((link) => {
			link.addEventListener("click", (e) => {
				const isLandingpage =
					document.body.classList.contains("home") ||
					document.body.classList.contains("page-id-10");
				const hash = e.target.parentElement.hash;

				if (isLandingpage && hash) {
					this.hamburgerIcon.classList.remove("open");
					this.offCanvas.classList.add("hidden");
				}
			});
		});
	}

	toggle() {
		this.hamburgerIcon.classList.toggle("open");
		this.offCanvas.classList.toggle("hidden");
		document.body.classList.toggle("no-scroll");
	}
}

const offCanvas = new OffCanvas();
