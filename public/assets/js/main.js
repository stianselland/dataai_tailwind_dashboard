// SideBar Handler
document.addEventListener("DOMContentLoaded", function () {
	// SideBar Handler
	var sideBar = document.getElementById("sidebar");
	var openSidebar = document.getElementById("openSideBar");
	var closeSidebar = document.getElementById("closeSideBar");

	if (sideBar && openSidebar && closeSidebar) {
		// Function to open the sidebar
		function openSideBar() {
			sideBar.classList.remove("-translate-x-full");
			sideBar.classList.add("translate-x-0");
		}

		// Function to close the sidebar
		function closeSideBar() {
			sideBar.classList.add("-translate-x-full");
			sideBar.classList.remove("translate-x-0");
		}

		openSidebar.addEventListener("click", function () {
			openSideBar();
		});

		closeSidebar.addEventListener("click", function () {
			closeSideBar();
		});
	}

	// Dropdown Handler
	function dropdownHandler(element) {
		let single = element.getElementsByTagName("ul")[0];
		single.classList.toggle("hidden");
	}

	// Get all menu items and submenus
	const menuItems = document.querySelectorAll("[data-d2c-dropdown]");
	const subMenus = document.querySelectorAll("[data-d2c-dropdownItem]");
	menuItems.forEach((menuItem, index) => {
		menuItem.addEventListener("click", () => {
			const submenu = subMenus[index];
			submenu.classList.toggle("hidden");
			submenu.classList.toggle("active");
			menuItem.classList.toggle("active");
			menuItem.href = "javascript:void(0);";
			menuItems.forEach((otherMenuItem, otherIndex) => {
				if (otherIndex !== index) {
					const otherSubmenu = subMenus[otherIndex];
					otherSubmenu.classList.add("hidden");
					otherMenuItem.classList.remove("active");
					otherSubmenu.classList.remove("active");
				}
			});
		});
	});

	// Dropdown
	const dropdownBtns = document.querySelectorAll(
		'.dropdown > [data-dropdown-label="btn"]'
	);
	const showMenus = document.querySelectorAll(
		'.dropdown [data-dropdown-item="item"]'
	);

	dropdownBtns.forEach((dropdownBtn, index) => {
		dropdownBtn.addEventListener("click", () => {
			const dropdownMenu = showMenus[index];
			dropdownMenu.classList.toggle("hidden");
		});
	});

	// Form Validation
	const forms = document.querySelectorAll(".validation");

	forms.forEach((form) => {
		const inputFuild = form.querySelectorAll(
			"input[required], select[required], textarea[required]"
		);

		inputFuild.forEach((input) => {
			input.addEventListener("focus", () => {
				removeError(input);
			});
			input.addEventListener("blur", () => {
				validateInput(input);
			});
		});

		form.addEventListener("submit", function (event) {
			event.preventDefault();

			let isValid = true;

			inputFuild.forEach((input) => {
				if (!validateInput(input)) {
					isValid = false;
					input.classList.add("invalid");
				} else {
					input.classList.remove("invalid");
				}
			});

			if (isValid) {
				form.submit();
			}
		});
	});

	// Validation function
	function validateInput(input) {
		const value = input.value.trim();
		const type = input.getAttribute("type");

		if (value === "") {
			setError(input, "Please enter a value");
			return false;
		}

		if (type === "") {
			setError(input, "Please set input");
			return false;
		}

		if (type === "text") {
			if (value.length < 0) {
				setError(input, "Please enter a value");
				return false;
			}
		}

		if (type === "email") {
			const emailPattern =
				/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
			if (!emailPattern.test(value)) {
				setError(input, "Please enter a valid email address.");
				return false;
			}
		}

		if (type === "password") {
			if (value.length < 6) {
				setError(input, "Password must be at least 6 characters.");
				return false;
			}
		}

		removeError(input);
		return true;
	}

	function setError(input, errorMessage) {
		input.classList.add("invalid-input");
		const errorElement = document.getElementById(`${input.id}-error`);
	}

	function removeError(input) {
		input.classList.remove("invalid-input");
		const errorElement = document.getElementById(`${input.id}-error`);
		if (errorElement) {
			errorElement.textContent = "";
		}
	}

	// Tab
	var buttons = document.querySelectorAll(".tab-button");
	buttons.forEach(function (button) {
		button.onclick = function () {
			var tabId = button.getAttribute("data-d2c-tab");
			openTab(tabId);
		};
	});

	function openTab(tabId) {
		var tabContents = document.querySelectorAll(".tab-content");
		tabContents.forEach(function (tabContent) {
			tabContent.classList.add("hidden");
		});

		var tabButtons = document.querySelectorAll(".tab-button");
		tabButtons.forEach(function (button) {
			button.classList.remove("active");
		});

		var tabElement = document.getElementById(tabId);
		if (tabElement) {
			tabElement.classList.remove("hidden");
		}

		var tabButton = document.querySelector(`[data-d2c-tab="${tabId}"]`);
		if (tabButton) {
			tabButton.classList.add("active");
		}
	}

	openTab("tab1");

	// ProgressBar
	("use strict");

	var circlePercentElements = document.querySelectorAll(".circle_percent");

	circlePercentElements.forEach(function (circlePercentElement) {
		var dataV = circlePercentElement.dataset.percent;
		var dataDeg = dataV * 3.6;
		var round = circlePercentElement.querySelector(".round_per");

		round.style.transform = "rotate(" + parseInt(dataDeg + 180) + "deg)";

		var circleInbox = document.createElement("div");
		circleInbox.className = "circle_inbox";
		circleInbox.innerHTML = '<span class="percent_text"></span>';
		circlePercentElement.appendChild(circleInbox);

		var percentText = circlePercentElement.querySelector(".percent_text");

		var counter = 0;
		var animationDuration = 2000;
		var startTime = null;

		function animatePercent(timestamp) {
			if (!startTime) startTime = timestamp;
			var progress = timestamp - startTime;
			var percent = Math.min(progress / animationDuration, 1);
			percentText.textContent = Math.ceil(percent * dataV) + "%";

			if (percent < 1) {
				requestAnimationFrame(animatePercent);
			}
		}

		requestAnimationFrame(animatePercent);

		if (dataV >= 51) {
			round.style.transform = "rotate(" + 360 + "deg)";
			setTimeout(function () {
				circlePercentElement.classList.add("percent_more");
			}, 1000);
			setTimeout(function () {
				round.style.transform =
					"rotate(" + parseInt(dataDeg + 180) + "deg)";
			}, 1000);
		}
	});

	// Navbar toggler click event
	var Navbar = document.getElementById("mobile_view_nav");
	var openButton = document.getElementById("navToggoler");
	var closeButton = document.getElementById("navCloser");

	if (Navbar && openButton && closeButton) {
		// Function to open the Navbar
		function openNav() {
			Navbar.classList.remove("translate-x-full");
			Navbar.classList.add("translate-x-0");
		}

		// Function to close the Navbar
		function closeNav() {
			Navbar.classList.remove("translate-x-0");
			Navbar.classList.add("translate-x-full");
		}

		openButton.addEventListener("click", function () {
			openNav();
		});

		closeButton.addEventListener("click", function () {
			closeNav();
		});
	}

	// Clone navigation elements and append to mobile view
	document.querySelectorAll("#js-clone-nav").forEach(function (element) {
		const clonedNav = element.cloneNode(true);
		document.querySelector("#mobile_view_nav").appendChild(clonedNav);
	});
});


// // Preloader Js
// // Set initial opacity
$(".preloader").css("opacity", 1);

// Delay execution for 2 seconds
setTimeout(function() {
    // Set opacity to 0
    $(".preloader").css("opacity", 0);
    // After a short delay (for the fade-out effect to complete), set display to none
    setTimeout(function() {
        $(".preloader").css("display", "none");
    }, 400); // Adjust the delay to match the fade-out duration
}, 400);