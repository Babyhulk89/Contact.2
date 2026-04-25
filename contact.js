"use strict";

const getElement = selector => document.querySelector(selector);

const form = getElement("#contactForm");
const nameInput = getElement("#name");
const emailInput = getElement("#email");
const phoneInput = getElement("#phone");
const zipInput = getElement("#zip");
const dobInput = getElement("#dob");

const nameError = getElement("#nameError");
const emailError = getElement("#emailError");
const phoneError = getElement("#phoneError");
const zipError = getElement("#zipError");
const dobError = getElement("#dobError");

function setError(input, errorElement, message) {
	input.setCustomValidity(message);
	errorElement.textContent = message;
}

function clearError(input, errorElement) {
	input.setCustomValidity("");
	errorElement.textContent = "";
}

function validateName() {
	const value = nameInput.value.trim();
	if (value === "") {
		setError(nameInput, nameError, "Name is required.");
		return false;
	}
	clearError(nameInput, nameError);
	return true;
}

function validateEmail() {
	const value = emailInput.value.trim();
	if (value === "") {
		clearError(emailInput, emailError);
		return true;
	}
	if (!emailInput.checkValidity()) {
		setError(emailInput, emailError, "Enter a valid email address.");
		return false;
	}
	clearError(emailInput, emailError);
	return true;
}

function validatePhone() {
	const value = phoneInput.value.trim();
	if (value === "") {
		clearError(phoneInput, phoneError);
		return true;
	}
	const phonePattern = /^\d{3}-\d{3}-\d{4}$/;
	if (!phonePattern.test(value)) {
		setError(phoneInput, phoneError, "Enter phone as nnn-nnn-nnnn.");
		return false;
	}
	clearError(phoneInput, phoneError);
	return true;
}

function validateEmailOrPhone() {
	const emailValue = emailInput.value.trim();
	const phoneValue = phoneInput.value.trim();

	if (emailValue === "" && phoneValue === "") {
		setError(emailInput, emailError, "Enter either an email or a phone number.");
		setError(phoneInput, phoneError, "Enter either an email or a phone number.");
		return false;
	}

	if (emailValue !== "") {
		validateEmail();
	} else {
		clearError(emailInput, emailError);
	}

	if (phoneValue !== "") {
		validatePhone();
	} else {
		clearError(phoneInput, phoneError);
	}

	return true;
}

function validateZip() {
	const value = zipInput.value.trim();
	const zipPattern = /^\d{5}$/;

	if (value === "") {
		setError(zipInput, zipError, "ZIP code is required.");
		return false;
	}
	if (!zipPattern.test(value)) {
		setError(zipInput, zipError, "ZIP code must be 5 digits.");
		return false;
	}
	clearError(zipInput, zipError);
	return true;
}

function validateDob() {
	const value = dobInput.value;
	if (value === "") {
		setError(dobInput, dobError, "Date of birth is required.");
		return false;
	}

	const dob = new Date(value + "T00:00:00");
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	if (dob >= today) {
		setError(dobInput, dobError, "Date of birth must be in the past.");
		return false;
	}

	clearError(dobInput, dobError);
	return true;
}

function validateForm() {
	const validName = validateName();
	const validContact = validateEmailOrPhone();
	const validZip = validateZip();
	const validDob = validateDob();

	return validName && validContact && validZip && validDob;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmailOrPhone);
phoneInput.addEventListener("input", validateEmailOrPhone);
zipInput.addEventListener("input", validateZip);
dobInput.addEventListener("input", validateDob);

form.addEventListener("submit", function (event) {
	event.preventDefault();

	if (validateForm()) {
		window.location.href = "confirm.html";
	}
});

form.addEventListener("reset", function () {
	setTimeout(() => {
		[nameInput, emailInput, phoneInput, zipInput, dobInput].forEach(input => {
			input.setCustomValidity("");
		});

		[nameError, emailError, phoneError, zipError, dobError].forEach(error => {
			error.textContent = "";
		});
	}, 0);
});