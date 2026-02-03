"use client";

export default function AnimatedBird() {
  return (
    <video
      src="/parcel.webm"
      autoPlay
      muted
      loop
      className="w-44 h-44 object-cover rounded-md "
    />
  );
}
