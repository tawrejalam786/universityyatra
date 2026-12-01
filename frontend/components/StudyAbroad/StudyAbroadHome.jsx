import Image from "next/image";

export default function StudyAbroadHero() {
  return (
    <section
      aria-label="Explore study abroad destinations"
      className="relative isolate w-full overflow-hidden bg-[#B8DBFF]"
    >
      {/* =====================================
          HERO IMAGE
      ===================================== */}

      <div
        className="
          relative w-full
          h-[280px]
          min-[390px]:h-[310px]
          sm:h-[380px]
          md:h-[450px]
          lg:h-[520px]
          xl:h-[580px]
        "
      >
        <Image
          src="/images/hero/study-abroads.webp"
          alt="3D clay world globe with iconic international landmarks and an airplane representing global study destinations"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="
            object-cover
            object-[center_bottom]
            sm:object-[center_65%]
            lg:object-[center_60%]
          "
        />
      </div>

      {/* =====================================
          BOTTOM SMOOTH WHITE BLEND
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-x-0 bottom-0
          h-[24px]
          bg-gradient-to-b
          from-transparent to-white
          sm:h-[35px]
          lg:h-[50px]
        "
      />
    </section>
  );
}