import type { SVGProps } from "react";

/** Arrow used inside every CTA badge — traced from the Figma icon. */
export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.16667}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M3.334 8h9.333M8.667 4l4 4-4 4" />
    </svg>
  );
}

/** Paper-plane in the hero profile card. */
export function SendIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 33.7287 30.1144" fill="none" aria-hidden {...props}>
      <path
        d="M33.2596 0.329479C33.073 0.168318 32.8459 0.0611348 32.6029 0.0194776C32.3598 -0.0221795 32.11 0.00326819 31.8804 0.0930791L1.36516 12.0351C0.932694 12.2032 0.566558 12.5073 0.321877 12.9016C0.0771969 13.2958 -0.032785 13.7589 0.00848981 14.2211C0.0497646 14.6833 0.240062 15.1195 0.550733 15.4642C0.861403 15.8089 1.27563 16.0433 1.73106 16.1322L9.63767 17.6846V26.5006C9.63611 26.9808 9.77881 27.4504 10.0473 27.8486C10.3158 28.2467 10.6976 28.5551 11.1434 28.7336C11.5885 28.9154 12.078 28.959 12.5482 28.8589C13.0184 28.7587 13.4476 28.5194 13.7799 28.172L17.5925 24.2179L23.641 29.5121C24.0774 29.8992 24.6402 30.1134 25.2235 30.1144C25.4791 30.1142 25.7332 30.0741 25.9764 29.9954C26.3738 29.8693 26.7313 29.6413 27.0132 29.3341C27.295 29.0268 27.4915 28.6511 27.583 28.2443L33.6948 1.65603C33.7494 1.41624 33.7378 1.1661 33.6612 0.932406C33.5845 0.698716 33.4457 0.490294 33.2596 0.329479ZM24.0536 5.75012L10.5637 15.4109L3.09525 13.9458L24.0536 5.75012ZM12.0468 26.5006V19.3514L15.7796 22.6249L12.0468 26.5006ZM25.2265 27.7052L12.7771 16.7887L30.6954 3.94625L25.2265 27.7052Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      aria-hidden
      {...props}
    >
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      aria-hidden
      {...props}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
