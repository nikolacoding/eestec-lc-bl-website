interface MemberPhotoProps {
  name: string;
  image?: string;
  altLabel: string;
}

export function MemberPhoto({ name, image, altLabel }: MemberPhotoProps) {
  if (image) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${altLabel}: ${name}`}
      className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#E4E4E7] dark:bg-[#18181B] flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 bg-member-grid"
      />
      <svg
        width="68"
        height="68"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative text-[#71717A] dark:text-[#52525B]"
      >
        <circle cx="32" cy="22" r="11" stroke="currentColor" strokeWidth="2" />
        <path
          d="M14 54C14 44.0589 22.0589 36 32 36C41.9411 36 50 44.0589 50 54"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
}
