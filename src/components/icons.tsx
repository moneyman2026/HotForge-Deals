import type { SVGProps } from "react";

export function HotForge(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 4.5a.5.5 0 0 0-1 0V11a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V5a.5.5 0 0 0-.5-.5Z" />
      <path d="M12 11.5v-1a.5.5 0 0 0-1 0V12a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Z" />
      <path d="M14 12.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5Z" />
      <path d="M9.5 15.5a.5.5 0 0 0-1 0v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Z" />
      <path d="M20.8 13.7c.2-.2.2-.5 0-.7l-1.1-1.1c-.2-.2-.5-.2-.7 0l-2.7 2.7c-.2.2-.2.5 0 .7l1.1 1.1c.2.2.5.2.7 0l2.7-2.7Z" />
      <path d="m15.8 13.4-2.5-2.5" />
      <path d="M3.2 13.7c-.2-.2-.2-.5 0-.7l1.1-1.1c.2-.2.5-.2.7 0l2.7 2.7c.2.2.2.5 0 .7l-1.1 1.1c-.2.2-.5.2-.7 0l-2.7-2.7Z" />
      <path d="m8.2 13.4 2.5-2.5" />
      <path d="M12 22a8 8 0 0 0 8-8" />
      <path d="M12 22a8 8 0 0 1-8-8" />
      <path d="M12 2a4 4 0 0 0-4 4v2.4" />
      <path d="M12 2a4 4 0 0 1 4 4v2.4" />
    </svg>
  );
}
