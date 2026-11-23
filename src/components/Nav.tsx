"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

type BaseLinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & {
  to?: string;
  href?: ComponentProps<typeof NextLink>["href"];
};

export function Link({ to, href, ...props }: BaseLinkProps) {
  return <NextLink href={href ?? to ?? "/"} {...props} />;
}

export function Navigate({ to, replace = true }: { to: string; replace?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (replace) router.replace(to);
    else router.push(to);
  }, [router, to, replace]);
  return null;
}
