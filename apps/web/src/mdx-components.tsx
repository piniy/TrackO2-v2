import type { MDXComponents } from "mdx/types";
import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";

function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  const t = useTranslations("Course");
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline underline-offset-4"
    >
      {children}
      <span className="sr-only"> {t("newTab")}</span>
    </a>
  );
}

const components: MDXComponents = {
  p: (props) => <p className="mt-4 max-w-prose leading-relaxed" {...props} />,
  a: ExternalLink,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
