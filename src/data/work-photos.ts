import devicePhoto from "@/assets/work-ai-device-demonstration.webp";
import sessionPhoto from "@/assets/work-ai-hands-on-session.webp";
import speakingPhoto from "@/assets/work-ai-speaking.webp";

interface WorkPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const workPhotos: WorkPhoto[] = [
  {
    id: "device-demonstration",
    src: devicePhoto,
    alt: "AI-generated recreation of Fedelika showing an orange electronic device to two participants.",
    title: "Sharing what I’m building.",
    caption: "I bring my work into conversations through hands-on demonstrations.",
  },
  {
    id: "hands-on-session",
    src: sessionPhoto,
    alt: "AI-generated recreation of Fedelika working with participants beside a laptop while holding an electronic device.",
    title: "Exploring ideas together.",
    caption: "I enjoy working alongside others, connecting hardware, ideas, and practical learning.",
  },
  {
    id: "speaking",
    src: speakingPhoto,
    alt: "AI-generated recreation of Fedelika speaking into a microphone at an event, wearing an orange jacket.",
    title: "Taking the conversation further.",
    caption: "I share my perspective and connect with people through technology conversations.",
  },
];