const firstQ = document.querySelector('.firstquestion');
const secondQ = document.querySelector('.secondquestion');
const thirdQ = document.querySelector('.thirdquestion');
const fourthQ = document.querySelector('.fourthquestion');

function toggleText(element) {
	let text = element.toggleAttribute('hidden');
	let icon = element.parentElement.querySelector('.icon');

	if (text) {
		icon.setAttribute('src', './Assets/ph_plus-circle-fill.svg');
	} else {
		icon.setAttribute('src', './Assets/ph_minus-circle-fill.svg');
	}
}
