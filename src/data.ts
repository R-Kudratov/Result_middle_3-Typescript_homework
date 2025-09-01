import rainAudio from "./assets/sounds/rain.mp3";
import rainBg from "./assets/rainy-bg.jpg";
import rainIcon from "./assets/icons/cloud-rain.svg";

import summerAudio from "./assets/sounds/summer.mp3";
import summerBg from "./assets/summer-bg.jpg";
import summerIcon from "./assets/icons/sun.svg";

import winterAudio from "./assets/sounds/winter.mp3";
import winterBg from "./assets/winter-bg.jpg";
import winterIcon from "./assets/icons/cloud-snow.svg";

export type DataItem = {
    id: string;
    label: string;
    audio: string;
    background: string;
    icon: string;
};

export const data: DataItem[] = [
    {
        id: "rain",
        label: "Дождь",
        audio: rainAudio,
        background: rainBg,
        icon: rainIcon,
    },
    {
        id: "summer",
        label: "Лето",
        audio: summerAudio,
        background: summerBg,
        icon: summerIcon,
    },
    {
        id: "winter",
        label: "Зима",
        audio: winterAudio,
        background: winterBg,
        icon: winterIcon,
    },
];
