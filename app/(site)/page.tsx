import { getHomepageImages } from "@/sanity/sanity-utils";
import Image from "next/image";

export default async function Home() {
  const images = await getHomepageImages();

  if (images.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        <p>No homepage images yet — add some in Sanity Studio.</p>
      </div>
    );
  }

  const randomImage = images[Math.floor(Math.random() * images.length)];

  return (
    <div className="h-screen w-screen relative">
      <Image
        src={randomImage.asset.url}
        alt="Homepage image"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}