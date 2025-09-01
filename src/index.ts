import type { DataItem } from "./data";
import { data } from "./data";
import pauseIcon from "./assets/icons/pause.svg";

import "./index.css";

const buttonsContainer = document.querySelector(
    ".controls__buttons"
) as HTMLElement;
const volumeInput = document.getElementById("volume") as HTMLInputElement;

const audio: HTMLAudioElement = new Audio();
audio.preload = "auto";
audio.loop = true;
audio.volume = Number(volumeInput?.value ?? 0.5);

let currentId: DataItem["id"] | null = null;

data.forEach((item: DataItem): void => {
    const btn: HTMLButtonElement = document.createElement("button");
    btn.type = "button";
    btn.className = "sound-btn";
    btn.dataset.id = item.id;
    btn.dataset.icon = item.icon;
    btn.style.backgroundImage = `url(${item.background})`;

    const img: HTMLImageElement = document.createElement("img");
    img.src = item.icon;
    img.alt = item.label;
    img.style.pointerEvents = "none";

    btn.appendChild(img);
    buttonsContainer.appendChild(btn);
});

const btnById = (id: DataItem["id"]): HTMLButtonElement | null =>
    buttonsContainer.querySelector(`.sound-btn[data-id="${id}"]`);

function setBackground(url: DataItem["background"]): void {
    document.body.style.backgroundImage = `url(${url})`;
}

function setActive(id: DataItem["id"], playing: boolean): void {
    const btn = btnById(id);
    if (!btn) return;

    btn.classList.toggle("is-active", playing);

    const img = btn.querySelector("img") as HTMLImageElement | null;
    if (!img) return;

    const icon = btn.dataset.icon;
    if (!icon) return;

    img.src = playing ? pauseIcon : icon;
}

function getItem(id: DataItem["id"]): DataItem | undefined {
    return data.find((item: DataItem) => item.id === id);
}

function handleSelect(id: DataItem["id"]): void {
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

buttonsContainer.addEventListener("click", (e: MouseEvent): void => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const btn = target.closest(".sound-btn") as HTMLButtonElement | null;
    if (!btn || !buttonsContainer.contains(btn)) return;

    const id = btn.dataset.id as DataItem["id"];
    if (!id) return;

    handleSelect(id);
});

volumeInput.addEventListener("input", () => {
    audio.volume = Number(volumeInput.value);
});

if (data.length) setBackground(data[0]!.background);
