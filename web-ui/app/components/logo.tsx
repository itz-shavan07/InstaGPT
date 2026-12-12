import type { ComponentPropsWithRef } from "react";

export default function Logo(props: ComponentPropsWithRef<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 108 108"
      width="256"
      height="256"
      {...props}
    >
      <path
        fill="currentColor"
        d="M54 18C34.1 18 18 31.4 18 48s16.1 30 36 30c6.2 0 12-1.3 17.1-3.7L88 84l-3.9-17.2C88 61.5 90 55 90 48c0-16.6-16.1-30-36-30Z"
      />
      <circle cx="42" cy="44" r="4" fill="#3157D5" />
      <circle cx="54" cy="44" r="4" fill="#3157D5" />
      <circle cx="66" cy="44" r="4" fill="#3157D5" />
    </svg>
  );
}
