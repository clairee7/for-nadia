const card = document.getElementById("card");
const music = document.getElementById("music");
const clickSound = document.getElementById("clickSound");

/* fade music */
function fadeIn(audio) {
	audio.volume = 0;
	let vol = 0;
	const interval = setInterval(() => {
		if (vol < 1) {
			vol += 0.05;
			audio.volume = vol;
		} else {
			clearInterval(interval);
		}
	}, 100);
}

/* popup */
function showPopup() {
	document.getElementById("popup").classList.add("show");
	createSparkles();
}

function closePopup() {
	document.getElementById("popup").classList.remove("show");
}

function createSparkles() {
	const container = document.querySelector(".sparkle-container");
	container.innerHTML = "";

	for (let i = 0; i < 15; i++) {
		const s = document.createElement("span");
		s.style.top = Math.random() * 100 + "%";
		s.style.left = Math.random() * 100 + "%";
		container.appendChild(s);
	}
}

/* click */
card.addEventListener("click", () => {
	card.classList.toggle("open");

	clickSound.currentTime = 0;
	clickSound.play().catch(() => {});

	music.currentTime = 0;
	music.play().then(() => fadeIn(music)).catch(() => {});

	startHearts();

	setTimeout(() => {
		showPopup();
	}, 5000);
});

/* confetti */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function startHearts() {
	hearts = [];
	for (let i = 0; i < 80; i++) {
		hearts.push({
			x: Math.random() * canvas.width,
			y: Math.random() * -canvas.height,
			size: Math.random() * 20 + 10,
			speed: Math.random() * 1.5 + 0.5
		});
	}
}

function drawHeart(x, y, size) {
	ctx.beginPath();
	ctx.moveTo(x, y);
	ctx.bezierCurveTo(x - size/2, y - size/2, x - size, y + size/3, x, y + size);
	ctx.bezierCurveTo(x + size, y + size/3, x + size/2, y - size/2, x, y);
	ctx.fillStyle = "#ffafcc";
	ctx.fill();
}

function update() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);

	hearts.forEach(h => {
		h.y += h.speed;
		h.x += Math.sin(h.y * 0.03) * 1;
		if (h.y > canvas.height) h.y = -20;
		drawHeart(h.x, h.y, h.size);
	});

	requestAnimationFrame(update);
}
update();

/* cursor hearts */
document.addEventListener("mousemove", (e) => {
	const heart = document.createElement("div");
	heart.className = "cursor-heart";

	const heartsArr = ["💖","🤍","💗"];
	heart.innerHTML = heartsArr[Math.floor(Math.random() * heartsArr.length)];

	heart.style.left = e.clientX + "px";
	heart.style.top = e.clientY + "px";
	heart.style.fontSize = (Math.random() * 10 + 10) + "px";

	document.body.appendChild(heart);

	setTimeout(() => {
		heart.remove();
	}, 1000);
});