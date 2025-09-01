import { data } from "./data";
import pauseIcon from "./assets/icons/pause.svg";

import "./index.css";

const buttonsContainer = document.querySelector(".controls__buttons");
const volumeInput = document.getElementById("volume");

const audio = new Audio();
audio.preload = "auto";
audio.loop = true;
audio.volume = Number(volumeInput?.value ?? 0.5);

let currentId = null;

data.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sound-btn";
    btn.dataset.id = item.id;
    btn.dataset.icon = item.icon;
    btn.style.backgroundImage = `url(${item.background})`;

    const img = document.createElement("img");
    img.src = item.icon;
    img.alt = item.label;
    img.style.pointerEvents = "none";

    btn.appendChild(img);
    buttonsContainer.appendChild(btn);
});

const btnById = (id) =>
    buttonsContainer.querySelector(`.sound-btn[data-id="${id}"]`);

function setBackground(url) {
    document.body.style.backgroundImage = `url(${url})`;
}

function setActive(id, playing) {
    const btn = btnById(id);
    if (!btn) return;
    btn.classList.toggle("is-active", playing);
    const img = btn.querySelector("img");
    if (img) img.src = playing ? pauseIcon : btn.dataset.icon;
}

function getItem(id) {
    return data.find((item) => item.id === id);
}

function handleSelect(id) {
    const item = getItem(id);
    if (!item) return;

    if (currentId === id) {
        if (audio.paused) {
            audio.play();
            setActive(id, true);
        } else {
            audio.pause();
            setActive(id, false);
        }
        return;
    }

    if (currentId) setActive(currentId, false);

    audio.src = item.audio;
    audio.play();

    setActive(id, true);
    setBackground(item.background);
    currentId = id;
}

buttonsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".sound-btn");
    if (!btn || !buttonsContainer.contains(btn)) return;
    handleSelect(btn.dataset.id);
});

volumeInput.addEventListener("input", () => {
    audio.volume = Number(volumeInput.value);
});

if (data.length) setBackground(data[0].background);
